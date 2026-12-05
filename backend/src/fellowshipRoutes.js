import express from 'express';
import { pool } from './db.js';

const router = express.Router();

router.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

const ADMIN_PIN = process.env.FELLOWSHIP_ADMIN_PIN || 'React@Admin2026';
const STUDENT_PIN = 'Student@Fellowship';

const SUPER_ADMINS = [
  'brathikan@kct.ac.in',
  'krisnan.k.riact@kct.ac.in',
  'suganya.r.riact@kct.ac.in'
];

const ALLOWED_STAFF_EMAILS = [
  ...SUPER_ADMINS
];

export const FELLOWSHIP_PERIODS = [
  { id: 1, name: 'Period 1 (08:30 - 09:30)', startHour: 8, startMin: 30, endHour: 9, endMin: 30 },
  { id: 2, name: 'Period 2 (09:30 - 10:30)', startHour: 9, startMin: 30, endHour: 10, endMin: 30 },
  { id: 3, name: 'Period 3 (10:30 - 11:30)', startHour: 10, startMin: 30, endHour: 11, endMin: 30 },
  { id: 4, name: 'Period 4 (11:30 - 12:30)', startHour: 11, startMin: 30, endHour: 12, endMin: 30 },
  { id: 5, name: 'Period 5 (13:30 - 14:30)', startHour: 13, startMin: 30, endHour: 14, endMin: 30 },
  { id: 6, name: 'Period 6 (14:30 - 15:30)', startHour: 14, startMin: 30, endHour: 15, endMin: 30 },
  { id: 7, name: 'Period 7 (15:30 - 16:30)', startHour: 15, startMin: 30, endHour: 16, endMin: 30 }
];

export function formatLocalDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getActivePeriod(dateObj = new Date()) {
  const currentMinutes = dateObj.getHours() * 60 + dateObj.getMinutes();
  for (const p of FELLOWSHIP_PERIODS) {
    const start = p.startHour * 60 + p.startMin;
    const end = p.endHour * 60 + p.endMin;
    if (currentMinutes >= start && currentMinutes < end) {
      const elapsed = currentMinutes - start;
      const remainingOnTime = Math.max(0, 15 - elapsed);
      return {
        ...p,
        isActive: true,
        elapsedMinutes: elapsed,
        isOnTime: elapsed <= 15,
        remainingOnTimeMinutes: remainingOnTime
      };
    }
  }
  const upcoming = FELLOWSHIP_PERIODS.find(p => (p.startHour * 60 + p.startMin) > currentMinutes);
  return {
    isActive: false,
    nextPeriod: upcoming || null
  };
}

// In-Memory Fallback Store (used when PostgreSQL is not running locally)
const inMemoryStore = {
  students: [],
  teams: [],
  teamProgress: [],
  logs: []
};

// Helper: Normalize multiple custom slots
function normalizeCustomSlots(student) {
  if (!student) return [];
  let slots = [];
  if (Array.isArray(student.custom_slots)) {
    slots = student.custom_slots;
  } else if (typeof student.custom_slots === 'string' && student.custom_slots.trim()) {
    try {
      slots = JSON.parse(student.custom_slots);
    } catch (_) {
      slots = [];
    }
  }
  if ((!slots || slots.length === 0) && (student.is_regularized || student.regularized_slot)) {
    const sName = student.regularized_slot || `${student.regularized_start_time || '10:00 AM'} - ${student.regularized_end_time || '12:00 PM'}`;
    slots = [{
      id: 'slot_legacy_1',
      slotName: sName,
      startTime: student.regularized_start_time || '10:00 AM',
      endTime: student.regularized_end_time || '12:00 PM',
      days: student.regularized_days || 'Mon,Tue,Wed,Thu,Fri'
    }];
  }
  return Array.isArray(slots) ? slots : [];
}

// Clean up any legacy dummy rows and transfer their work summary to real period rows
async function cleanupLegacyReportRows() {
  try {
    const res = await pool.query(
      "SELECT date, lower(student_email) as email, work_summary FROM fellowship_attendance_logs WHERE period = 'End of Day Report' OR status = 'REPORT SUBMITTED'"
    );
    for (const r of res.rows) {
      if (r.work_summary) {
        await pool.query(
          "UPDATE fellowship_attendance_logs SET work_summary = $1 WHERE date = $2 AND lower(student_email) = $3 AND period != 'End of Day Report' AND status != 'REPORT SUBMITTED'",
          [r.work_summary, r.date, r.email]
        );
      }
    }
    await pool.query(
      "DELETE FROM fellowship_attendance_logs WHERE period = 'End of Day Report' OR status = 'REPORT SUBMITTED'"
    );
  } catch (_) { }

  // In-memory cleanup
  const dummyLogs = inMemoryStore.logs.filter(l => l.period === 'End of Day Report' || l.status === 'REPORT SUBMITTED');
  dummyLogs.forEach(d => {
    if (d.work_summary) {
      inMemoryStore.logs.forEach(l => {
        if (l.date === d.date && l.student_email.toLowerCase() === d.student_email.toLowerCase() && l.period !== 'End of Day Report' && l.status !== 'REPORT SUBMITTED') {
          l.work_summary = d.work_summary;
        }
      });
    }
  });
  inMemoryStore.logs = inMemoryStore.logs.filter(l => l.period !== 'End of Day Report' && l.status !== 'REPORT SUBMITTED');
}

cleanupLegacyReportRows();

// Helper: Format Date as DD-MM-YYYY
function formatDateIndian(dateString) {
  if (!dateString) return '';
  const parts = String(dateString).trim().split('-');
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return dateString;
}

function isStudentPasskeyValid(pin, email) {
  if (!pin) return false;
  const cleanPin = String(pin).trim();
  const lowerPin = cleanPin.toLowerCase();

  // 1. Dynamic personalized passkey: '<name>@StudentReact' (case-insensitive)
  // E.g. email = 'deekshetha.25it@kct.ac.in' -> name is 'deekshetha' -> passkey is 'deekshetha@StudentReact'
  const namePart = (email ? email.split('.')[0].split('@')[0] : '').toLowerCase();
  if (namePart && lowerPin === `${namePart}@studentreact`) {
    return true;
  }

  // 2. Also accept previous / alternative formats for backward-compatibility
  if (lowerPin === 'student@fellowship' || cleanPin === STUDENT_PIN) {
    return true;
  }
  if (namePart && (lowerPin === `${namePart}@reactfellowship` || lowerPin === `${namePart}@studentfellowship`)) {
    return true;
  }

  // Master Admin PIN fallback
  if (cleanPin === ADMIN_PIN || lowerPin === (ADMIN_PIN || '').toLowerCase()) {
    return true;
  }

  return false;
}

// Middleware: Authenticate Request
const authenticate = async (req, res, next) => {
  const pin = (req.body && req.body.pin) || req.query.pin || req.headers['x-pin'];
  const email = (((req.body && req.body.email) || req.query.email || req.headers['x-email']) || '').trim().toLowerCase();

  if (!email) {
    return res.status(401).json({ status: 'error', message: 'Email is required' });
  }

  const isAdminPin = (pin === ADMIN_PIN || String(pin || '').trim().toLowerCase() === ADMIN_PIN.toLowerCase());
  const isSuperAdmin = SUPER_ADMINS.includes(email);
  const isStaff = ALLOWED_STAFF_EMAILS.includes(email);

  // Allow if Admin PIN + Staff/Admin Email
  if (isAdminPin && isStaff) {
    req.userEmail = email;
    req.userRole = 'staff';
    req.isAdmin = isSuperAdmin;
    return next();
  }

  // Allow if valid student passkey (or Master Admin PIN)
  if (isStudentPasskeyValid(pin, email)) {
    req.userEmail = email;
    req.userRole = isSuperAdmin ? 'staff' : 'student';
    req.isAdmin = isSuperAdmin;
    return next();
  }

  return res.status(401).json({ status: 'error', message: 'Unauthorized: Invalid passkey or credentials' });
};

// ----------------------------------------------------
// 1. Unified Authentication Endpoint
// ----------------------------------------------------
router.post('/login', async (req, res) => {
  try {
    const { email, pin, role } = req.body;
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPin = String(pin || '').trim();

    if (!cleanEmail || !cleanPin) {
      return res.status(400).json({ status: 'error', message: 'Email and Passkey are required' });
    }

    const isSuperAdmin = SUPER_ADMINS.includes(cleanEmail);

    if (role === 'staff') {
      const isAdminValid = (cleanPin === ADMIN_PIN || cleanPin.toLowerCase() === ADMIN_PIN.toLowerCase()) && ALLOWED_STAFF_EMAILS.includes(cleanEmail);
      if (!isAdminValid) {
        return res.status(401).json({ status: 'error', message: 'Invalid Admin email or passkey' });
      }
      return res.json({
        status: 'success',
        role: 'staff',
        email: cleanEmail,
        isAdmin: isSuperAdmin
      });
    }

    // Role is student
    if (!isStudentPasskeyValid(cleanPin, cleanEmail)) {
      return res.status(401).json({ status: 'error', message: 'Invalid Student passkey' });
    }

    let studentProfile = null;

    // Try DB first with graceful fallback
    try {
      const studentRes = await pool.query(
        'SELECT id, roll_number, name, email, department, year_of_study, phone, dob, gender, blood_group, status, regularized_slot, regularized_start_time, regularized_end_time, regularized_days, COALESCE(is_regularized, false) as is_regularized, COALESCE(custom_slots, \'[]\'::jsonb) as custom_slots FROM fellowship_students WHERE lower(email) = $1',
        [cleanEmail]
      );
      if (studentRes.rows.length > 0) {
        studentProfile = studentRes.rows[0];
      }
    } catch (dbErr) {
      // DB unavailable: check in-memory store
      const found = inMemoryStore.students.find(s => s.email.toLowerCase() === cleanEmail);
      if (found) studentProfile = found;
    }

    if (!studentProfile) {
      return res.status(404).json({
        status: 'error',
        code: 'NOT_REGISTERED',
        message: 'Account not found. Please click "Register Here" below to register for the Fellowship Workspace.'
      });
    }

    if (studentProfile.status === 'PENDING') {
      return res.status(403).json({
        status: 'error',
        code: 'PENDING_APPROVAL',
        message: 'Your registration is currently under review by Admin. Please wait for approval before signing in.'
      });
    }

    if (studentProfile.status === 'REJECTED') {
      return res.status(403).json({
        status: 'error',
        code: 'REJECTED',
        message: 'Your registration was not approved by Admin. Please contact the administrator.'
      });
    }

    studentProfile.custom_slots = normalizeCustomSlots(studentProfile);
    studentProfile.is_regularized = (studentProfile.custom_slots.length > 0);

    return res.json({
      status: 'success',
      role: 'student',
      email: cleanEmail,
      student: studentProfile,
      isAdmin: isSuperAdmin
    });
  } catch (error) {
    console.error('Error during fellowship login:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});

// ----------------------------------------------------
// 1b. Student Self-Registration (Pending Admin Approval)
// ----------------------------------------------------
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, department, dob, gender } = req.body;
    const rollNumber = req.body.rollNumber || req.body.roll_number;
    const yearOfStudy = req.body.yearOfStudy || req.body.year_of_study;
    const bloodGroup = req.body.bloodGroup || req.body.blood_group;

    const cleanName = String(name || '').trim();
    const cleanRoll = String(rollNumber || '').trim().toUpperCase();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = String(phone || '').trim();
    const cleanDept = String(department || '').trim();
    const cleanYear = String(yearOfStudy || '').trim();
    const cleanDob = dob ? String(dob).trim() : null;
    const cleanGender = gender ? String(gender).trim() : 'Unspecified';
    const cleanBlood = bloodGroup ? String(bloodGroup).trim() : '-';

    if (!cleanName || !cleanRoll || !cleanEmail || !cleanDept || !cleanYear || !cleanDob) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide all required fields (Name, Roll Number, College Email, Department, Year of Study, Date of Birth).'
      });
    }

    // Check if email or roll number already registered
    try {
      const existing = await pool.query(
        'SELECT id, email, roll_number, status FROM fellowship_students WHERE lower(email) = $1 OR lower(roll_number) = lower($2)',
        [cleanEmail, cleanRoll]
      );
      if (existing.rows.length > 0) {
        const match = existing.rows[0];
        if (match.status === 'PENDING') {
          return res.status(400).json({
            status: 'error',
            message: 'A registration request with this email or roll number is already pending Admin approval.'
          });
        }
        if (match.status === 'APPROVED') {
          return res.status(400).json({
            status: 'error',
            message: 'This email or roll number is already registered and approved. You can sign in directly.'
          });
        }
        // If rejected, allow re-submitting as PENDING
        await pool.query(
          `UPDATE fellowship_students
           SET name = $1, roll_number = $2, phone = $3, department = $4, year_of_study = $5, dob = $6, gender = $7, blood_group = $8, status = 'PENDING', created_at = NOW()
           WHERE id = $9`,
          [cleanName, cleanRoll, cleanPhone, cleanDept, cleanYear, cleanDob, cleanGender, cleanBlood, match.id]
        );
        return res.json({
          status: 'success',
          message: 'Registration re-submitted successfully! Your application is pending Admin approval.'
        });
      }

      await pool.query(
        `INSERT INTO fellowship_students 
         (name, roll_number, email, phone, department, year_of_study, dob, gender, blood_group, status, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'PENDING', NOW())`,
        [cleanName, cleanRoll, cleanEmail, cleanPhone, cleanDept, cleanYear, cleanDob, cleanGender, cleanBlood]
      );

      return res.json({
        status: 'success',
        message: 'Registration submitted successfully! Your application is pending Admin approval.'
      });
    } catch (dbErr) {
      // In-memory fallback
      const existing = inMemoryStore.students.find(
        s => s.email.toLowerCase() === cleanEmail || (s.roll_number && s.roll_number.toLowerCase() === cleanRoll.toLowerCase())
      );
      if (existing) {
        if (existing.status === 'PENDING') {
          return res.status(400).json({
            status: 'error',
            message: 'A registration request with this email or roll number is already pending Admin approval.'
          });
        }
        if (existing.status === 'APPROVED') {
          return res.status(400).json({
            status: 'error',
            message: 'This email or roll number is already registered and approved. You can sign in directly.'
          });
        }
        existing.status = 'PENDING';
        existing.name = cleanName;
        existing.roll_number = cleanRoll;
        existing.phone = cleanPhone;
        existing.department = cleanDept;
        existing.year_of_study = cleanYear;
        existing.dob = cleanDob;
        existing.gender = cleanGender;
        existing.blood_group = cleanBlood;
        return res.json({
          status: 'success',
          message: 'Registration re-submitted successfully! Your application is pending Admin approval (local session).'
        });
      }

      const newStudent = {
        id: inMemoryStore.students.length + 1,
        name: cleanName,
        roll_number: cleanRoll,
        email: cleanEmail,
        phone: cleanPhone,
        department: cleanDept,
        year_of_study: cleanYear,
        dob: cleanDob,
        gender: cleanGender,
        blood_group: cleanBlood,
        status: 'PENDING',
        created_at: new Date().toISOString()
      };
      inMemoryStore.students.push(newStudent);

      return res.json({
        status: 'success',
        message: 'Registration submitted successfully! Your application is pending Admin approval (local session).'
      });
    }
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

// ----------------------------------------------------
// 2. Fetch Fellowship Students (for Member Selection)
// ----------------------------------------------------
router.get('/students', authenticate, async (req, res) => {
  try {
    try {
      const { rows } = await pool.query(
        "SELECT id, roll_number, name, email, department, year_of_study, phone, dob, gender, blood_group, status, regularized_slot, regularized_start_time, regularized_end_time, regularized_days, COALESCE(is_regularized, false) as is_regularized, COALESCE(custom_slots, '[]'::jsonb) as custom_slots FROM fellowship_students WHERE status = 'APPROVED' ORDER BY name ASC"
      );
      if (rows.length > 0) {
        rows.forEach(s => {
          s.custom_slots = normalizeCustomSlots(s);
          s.is_regularized = (s.custom_slots.length > 0);
        });
        return res.json({ status: 'success', students: rows });
      }
    } catch (e) {
      // DB unavailable
    }
    const approved = inMemoryStore.students.filter(s => s.status === 'APPROVED' || !s.status);
    approved.forEach(s => {
      s.custom_slots = normalizeCustomSlots(s);
      s.is_regularized = (s.custom_slots.length > 0);
    });
    return res.json({ status: 'success', students: approved });
  } catch (error) {
    console.error('Error fetching fellowship students:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});

// ----------------------------------------------------
// 3. Teams API: Create Permanent Team & Fetch Teams
// ----------------------------------------------------
router.post('/teams', authenticate, async (req, res) => {
  const { teamName, projectTitle, problemStatement, domain, members } = req.body;
  const cleanTeamName = (teamName || '').trim();
  const cleanProjectTitle = (projectTitle || '').trim();
  const cleanProblem = (problemStatement || '').trim();
  const cleanDomain = (domain || 'General').trim();
  const creatorEmail = req.userEmail;

  if (!cleanTeamName || !cleanProjectTitle || !cleanProblem) {
    return res.status(400).json({ status: 'error', message: 'Team Name, Project Title, and Problem Statement are required' });
  }

  const memberList = Array.isArray(members) ? [...members] : [];
  if (!memberList.some(m => String(m.email).trim().toLowerCase() === creatorEmail)) {
    memberList.push({
      email: creatorEmail,
      name: creatorEmail.split('@')[0],
      rollNumber: creatorEmail.split('@')[0]
    });
  }

  // Try DB
  try {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const teamInsertQuery = `
        INSERT INTO fellowship_teams (team_name, project_title, problem_statement, domain, created_by_email)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, team_name, project_title, problem_statement, domain, created_at
      `;
      const teamRes = await client.query(teamInsertQuery, [
        cleanTeamName, cleanProjectTitle, cleanProblem, cleanDomain, creatorEmail
      ]);
      const createdTeam = teamRes.rows[0];

      const memberInsertQuery = `
        INSERT INTO fellowship_team_members (team_id, student_email, roll_number, name)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (team_id, student_email) DO NOTHING
      `;
      for (const mem of memberList) {
        const memEmail = String(mem.email || '').trim().toLowerCase();
        if (!memEmail) continue;
        const memRoll = String(mem.rollNumber || mem.roll_number || memEmail.split('@')[0]).trim();
        const memName = String(mem.name || memEmail.split('@')[0]).trim();
        await client.query(memberInsertQuery, [createdTeam.id, memEmail, memRoll, memName]);
      }

      await client.query('COMMIT');
      return res.json({ status: 'success', message: 'Team created permanently', team: createdTeam });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (dbErr) {
    // In-memory fallback
    const newTeam = {
      id: inMemoryStore.teams.length + 1,
      team_name: cleanTeamName,
      project_title: cleanProjectTitle,
      problem_statement: cleanProblem,
      domain: cleanDomain,
      created_by_email: creatorEmail,
      created_at: new Date().toISOString(),
      members: memberList
    };
    inMemoryStore.teams.unshift(newTeam);
    return res.json({ status: 'success', message: 'Team created permanently (local session)', team: newTeam });
  }
});

router.get('/teams', authenticate, async (req, res) => {
  const studentEmail = req.userEmail;

  try {
    const query = `
      SELECT 
        t.id,
        t.team_name,
        t.project_title,
        t.problem_statement,
        t.domain,
        t.created_by_email,
        t.created_at,
        COALESCE(
          json_agg(
            json_build_object(
              'email', m.student_email,
              'name', m.name,
              'rollNumber', m.roll_number
            )
          ) FILTER (WHERE m.id IS NOT NULL),
          '[]'
        ) AS members,
        bool_or(lower(m.student_email) = lower($1)) AS is_my_team
      FROM fellowship_teams t
      LEFT JOIN fellowship_team_members m ON t.id = m.team_id
      GROUP BY t.id
      ORDER BY t.created_at DESC
    `;
    const { rows } = await pool.query(query, [studentEmail]);
    return res.json({ status: 'success', teams: rows });
  } catch (dbErr) {
    // In-memory fallback
    const mappedTeams = inMemoryStore.teams.map(t => {
      const members = Array.isArray(t.members) ? t.members : [];
      return {
        ...t,
        members,
        is_my_team: members.some(m => String(m.email || '').toLowerCase() === (studentEmail || '').toLowerCase())
      };
    });
    return res.json({ status: 'success', teams: mappedTeams });
  }
});

// ----------------------------------------------------
// 3b. Team Daily & Weekly Progress Updates
// ----------------------------------------------------
router.get('/teams/:teamId/progress', authenticate, async (req, res) => {
  const teamId = req.params.teamId;

  try {
    const query = `
      SELECT 
        id, team_id, progress_type, date_or_week, tasks_completed,
        blockers_or_challenges, next_plan, demo_link,
        submitted_by_name, submitted_by_email, submitted_at, updated_at
      FROM fellowship_team_progress
      WHERE team_id = $1
      ORDER BY submitted_at DESC
    `;
    const { rows } = await pool.query(query, [teamId]);
    const daily = rows.filter(r => r.progress_type === 'DAILY');
    const weekly = rows.filter(r => r.progress_type === 'WEEKLY');
    return res.json({ status: 'success', progress: rows, daily, weekly });
  } catch (dbErr) {
    const all = (inMemoryStore.teamProgress || []).filter(p => String(p.team_id) === String(teamId));
    const sorted = [...all].sort((a, b) => new Date(b.submitted_at || 0) - new Date(a.submitted_at || 0));
    const daily = sorted.filter(r => r.progress_type === 'DAILY');
    const weekly = sorted.filter(r => r.progress_type === 'WEEKLY');
    return res.json({ status: 'success', progress: sorted, daily, weekly });
  }
});

router.post('/teams/:teamId/progress', authenticate, async (req, res) => {
  const teamId = req.params.teamId;
  const { progressType, dateOrWeek, tasksCompleted, blockers, nextPlan, demoLink, studentName } = req.body;
  const userEmail = req.userEmail;
  if (req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admins can only view team reports. Submissions are reserved for team student members.' });
  }

  const cleanType = (progressType === 'WEEKLY') ? 'WEEKLY' : 'DAILY';
  const cleanDateOrWeek = String(dateOrWeek || (cleanType === 'DAILY' ? new Date().toISOString().split('T')[0] : 'Current Week')).trim();
  const cleanTasks = String(tasksCompleted || '').trim();
  const cleanBlockers = String(blockers || '').trim();
  const cleanNextPlan = String(nextPlan || '').trim();
  const cleanDemoLink = String(demoLink || '').trim();

  if (!cleanTasks) {
    return res.status(400).json({ status: 'error', message: 'Tasks Completed / Progress summary is required.' });
  }

  // Derive submitter name
  let cleanSubmitterName = studentName;
  if (!cleanSubmitterName) {
    const student = (inMemoryStore.students || []).find(s => s.email.toLowerCase() === userEmail.toLowerCase());
    cleanSubmitterName = student ? `${student.name} (${student.roll_number})` : userEmail.split('@')[0];
  }

  try {
    const query = `
      INSERT INTO fellowship_team_progress
        (team_id, progress_type, date_or_week, tasks_completed, blockers_or_challenges, next_plan, demo_link, submitted_by_name, submitted_by_email)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, team_id, progress_type, date_or_week, tasks_completed, blockers_or_challenges, next_plan, demo_link, submitted_by_name, submitted_by_email, submitted_at, updated_at
    `;
    const { rows } = await pool.query(query, [
      teamId, cleanType, cleanDateOrWeek, cleanTasks, cleanBlockers, cleanNextPlan, cleanDemoLink, cleanSubmitterName, userEmail
    ]);

    return res.json({
      status: 'success',
      message: `${cleanType === 'DAILY' ? 'Daily progress' : 'Weekly progress report'} submitted successfully!`,
      progress: rows[0]
    });
  } catch (dbErr) {
    const newEntry = {
      id: (inMemoryStore.teamProgress || []).length + 1,
      team_id: parseInt(teamId, 10) || teamId,
      progress_type: cleanType,
      date_or_week: cleanDateOrWeek,
      tasks_completed: cleanTasks,
      blockers_or_challenges: cleanBlockers,
      next_plan: cleanNextPlan,
      demo_link: cleanDemoLink,
      submitted_by_name: cleanSubmitterName,
      submitted_by_email: userEmail,
      submitted_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    if (!inMemoryStore.teamProgress) inMemoryStore.teamProgress = [];
    inMemoryStore.teamProgress.unshift(newEntry);

    return res.json({
      status: 'success',
      message: `${cleanType === 'DAILY' ? 'Daily progress' : 'Weekly progress report'} submitted successfully (local session)!`,
      progress: newEntry
    });
  }
});

router.delete('/teams/:teamId/progress/:progressId', authenticate, async (req, res) => {
  const { teamId, progressId } = req.params;
  const userEmail = req.userEmail;

  try {
    let deleteQuery;
    let params;
    if (req.isAdmin) {
      deleteQuery = 'DELETE FROM fellowship_team_progress WHERE id = $1 AND team_id = $2 RETURNING id';
      params = [progressId, teamId];
    } else {
      deleteQuery = 'DELETE FROM fellowship_team_progress WHERE id = $1 AND team_id = $2 AND lower(submitted_by_email) = lower($3) RETURNING id';
      params = [progressId, teamId, userEmail];
    }
    const { rows } = await pool.query(deleteQuery, params);
    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Progress update not found or you are not authorized to delete it.' });
    }
    return res.json({ status: 'success', message: 'Progress update removed.' });
  } catch (dbErr) {
    const idx = (inMemoryStore.teamProgress || []).findIndex(p => String(p.id) === String(progressId));
    if (idx !== -1) {
      inMemoryStore.teamProgress.splice(idx, 1);
      return res.json({ status: 'success', message: 'Progress update removed (local session).' });
    }
    return res.status(404).json({ status: 'error', message: 'Progress update not found.' });
  }
});

// ----------------------------------------------------
// 4. Period-Wise Attendance & Work Report Submission
// ----------------------------------------------------
router.post('/attendance', authenticate, async (req, res) => {
  const { date, period, rollNumber, name, teamId, status, workSummary, isDailyReport } = req.body;
  const studentEmail = req.userEmail;

  const todayDefault = new Date().toISOString().split('T')[0];
  const submissionDate = date || todayDefault;

  if (!submissionDate) {
    return res.status(400).json({ status: 'error', message: 'Date is required' });
  }

  // Derive student profile and team information
  const student = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase()) || {};
  let cleanRoll = rollNumber || student.roll_number || 'N/A';
  let cleanName = name || student.name || (studentEmail ? studentEmail.split('@')[0] : 'Student');
  const cleanStatus = ['PRESENT', 'OD', 'ABSENT'].includes(status) ? status : 'PRESENT';

  // Resolve team
  let resolvedTeamId = teamId || null;
  let resolvedTeamName = 'Individual';
  if (resolvedTeamId) {
    const memTeam = inMemoryStore.teams.find(t => String(t.id) === String(resolvedTeamId));
    if (memTeam) resolvedTeamName = memTeam.team_name;
  } else {
    const foundTeam = inMemoryStore.teams.find(t => Array.isArray(t.members) && t.members.some(m => String(m.email).toLowerCase() === studentEmail.toLowerCase()));
    if (foundTeam) {
      resolvedTeamId = foundTeam.id;
      resolvedTeamName = foundTeam.team_name;
    }
  }

  // Gracefully fetch student & team info from DB if possible
  if (cleanRoll === 'N/A' || cleanName === studentEmail.split('@')[0]) {
    try {
      const stuRes = await pool.query('SELECT roll_number, name FROM fellowship_students WHERE lower(email) = lower($1)', [studentEmail]);
      if (stuRes.rows.length > 0) {
        if (cleanRoll === 'N/A' && stuRes.rows[0].roll_number) cleanRoll = stuRes.rows[0].roll_number;
        if (cleanName === studentEmail.split('@')[0] && stuRes.rows[0].name) cleanName = stuRes.rows[0].name;
      }
    } catch (_) { }
  }
  if (resolvedTeamId && resolvedTeamName === 'Individual') {
    try {
      const teamRes = await pool.query('SELECT team_name FROM fellowship_teams WHERE id = $1', [resolvedTeamId]);
      if (teamRes.rows.length > 0) resolvedTeamName = teamRes.rows[0].team_name;
    } catch (_) { }
  }

  if (isDailyReport) {
    const reportSummary = (workSummary || '').trim();
    if (!reportSummary) {
      return res.status(400).json({ status: 'error', message: 'Work summary is required for daily report' });
    }

    try {
      // Clean up any previously created dummy 'End of Day Report' row
      await pool.query(
        "DELETE FROM fellowship_attendance_logs WHERE date = $1 AND lower(student_email) = lower($2) AND period = 'End of Day Report'",
        [submissionDate, studentEmail]
      );

      // Update work_summary column for all periods of that student on that day
      const updateResult = await pool.query(
        `UPDATE fellowship_attendance_logs
         SET work_summary = $1
         WHERE date = $2 AND lower(student_email) = lower($3)`,
        [reportSummary, submissionDate, studentEmail]
      );

      if (updateResult.rowCount > 0) {
        return res.json({
          status: 'success',
          message: `Daily report updated in work summary across ${updateResult.rowCount} period(s)`,
          updatedCount: updateResult.rowCount
        });
      }

      // If no period was marked yet, record Period 1 as PRESENT with this work summary
      const fallbackPeriod = 'Period 1 (08:30 - 09:30)';
      const upsertFallback = `
        INSERT INTO fellowship_attendance_logs 
          (date, period, student_email, roll_number, name, team_id, team_name, status, work_summary, submitted_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, 'PRESENT', $8, NOW())
        ON CONFLICT (date, period, student_email) DO UPDATE SET
          work_summary = EXCLUDED.work_summary,
          submitted_at = NOW()
        RETURNING id, date, period, student_email, team_name, status, work_summary, submitted_at
      `;
      const result = await pool.query(upsertFallback, [
        submissionDate, fallbackPeriod, studentEmail, cleanRoll, cleanName, resolvedTeamId, resolvedTeamName, reportSummary
      ]);
      return res.json({
        status: 'success',
        message: 'Daily report saved to work summary',
        record: result.rows[0]
      });
    } catch (dbErr) {
      // In-memory fallback
      // Remove any previously stored 'End of Day Report' dummy row
      inMemoryStore.logs = inMemoryStore.logs.filter(
        l => !(l.period === 'End of Day Report' && l.date === submissionDate && l.student_email.toLowerCase() === studentEmail.toLowerCase())
      );

      const dayLogs = inMemoryStore.logs.filter(
        l => l.date === submissionDate && l.student_email.toLowerCase() === studentEmail.toLowerCase()
      );

      if (dayLogs.length > 0) {
        dayLogs.forEach(l => {
          l.work_summary = reportSummary;
        });
        return res.json({
          status: 'success',
          message: `Daily report updated in work summary across ${dayLogs.length} period(s)`,
          updatedCount: dayLogs.length
        });
      }

      // If no period marked yet for the day, initialize Period 1 with this summary
      const fallbackPeriod = 'Period 1 (08:30 - 09:30)';
      const newRecord = {
        id: inMemoryStore.logs.length + 1,
        date: submissionDate,
        period: fallbackPeriod,
        student_email: studentEmail,
        roll_number: cleanRoll,
        name: cleanName,
        team_id: resolvedTeamId,
        team_name: resolvedTeamName,
        status: 'PRESENT',
        work_summary: reportSummary,
        submitted_at: new Date().toISOString()
      };
      inMemoryStore.logs.unshift(newRecord);
      return res.json({
        status: 'success',
        message: 'Daily report saved to work summary (local session)',
        record: newRecord
      });
    }
  }

  // Regular Period Attendance Marking
  const now = new Date();
  if (req.body.simulatedTime) {
    const [sh, sm] = String(req.body.simulatedTime).split(':').map(Number);
    if (!isNaN(sh) && !isNaN(sm)) {
      now.setHours(sh, sm, 0, 0);
    }
  }

  const activeSession = getActivePeriod(now);
  const todayStr = formatLocalDateStr(now);

  let effectiveDate = date || todayStr;
  let effectivePeriod = period;
  let finalStatus = cleanStatus;
  let lateMinutes = 0;
  let isHold = false;
  let successMsg = 'Attendance marked successfully';

  if (!req.isAdmin) {
    // For students: Date is strictly today
    effectiveDate = todayStr;

    // Check if period is active
    if (!activeSession.isActive) {
      return res.status(400).json({
        status: 'error',
        message: 'No fellowship period is currently active. You can only mark attendance during an active session.'
      });
    }

    effectivePeriod = activeSession.name;

    // Status handling:
    if (cleanStatus === 'ABSENT') {
      finalStatus = 'ABSENT';
      lateMinutes = 0;
      isHold = false;
      successMsg = 'Attendance recorded as Absent';
    } else if (activeSession.elapsedMinutes <= 15) {
      finalStatus = (cleanStatus === 'OD') ? 'OD' : 'PRESENT';
      lateMinutes = 0;
      successMsg = 'Attendance marked successfully (On-Time)';
    } else {
      finalStatus = 'ON_HOLD';
      lateMinutes = activeSession.elapsedMinutes;
      isHold = true;
      successMsg = `Submitted ${lateMinutes} minutes late (past the 15-minute window). Your attendance is ON HOLD pending admin approval.`;
    }
  } else {
    // Admins can set any period and date directly
    effectivePeriod = period || (activeSession.isActive ? activeSession.name : 'Period 1 (08:30 - 09:30)');
    finalStatus = cleanStatus;
  }

  try {
    if (teamId && !inMemoryStore.teams.find(t => String(t.id) === String(teamId))) {
      const teamRes = await pool.query('SELECT team_name FROM fellowship_teams WHERE id = $1', [teamId]);
      if (teamRes.rows.length > 0) resolvedTeamName = teamRes.rows[0].team_name;
    }

    // Preserve any existing daily work summary already submitted for this day
    let existingSummary = `Marked ${finalStatus}`;
    try {
      const checkRes = await pool.query(
        `SELECT work_summary FROM fellowship_attendance_logs 
         WHERE date = $1 AND lower(student_email) = lower($2) 
           AND work_summary != '' AND work_summary NOT LIKE 'Marked %'
         ORDER BY id DESC LIMIT 1`,
        [effectiveDate, studentEmail]
      );
      if (checkRes.rows.length > 0 && checkRes.rows[0].work_summary) {
        existingSummary = checkRes.rows[0].work_summary;
      }
    } catch (_) { }

    const upsertQuery = `
      INSERT INTO fellowship_attendance_logs 
        (date, period, student_email, roll_number, name, team_id, team_name, status, work_summary, late_minutes, submitted_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
      ON CONFLICT (date, period, student_email) DO UPDATE SET
        team_id = EXCLUDED.team_id,
        team_name = EXCLUDED.team_name,
        status = EXCLUDED.status,
        work_summary = EXCLUDED.work_summary,
        late_minutes = EXCLUDED.late_minutes,
        submitted_at = NOW()
      RETURNING id, date, period, student_email, team_name, status, work_summary, late_minutes, submitted_at
    `;
    const result = await pool.query(upsertQuery, [
      effectiveDate, effectivePeriod, studentEmail, cleanRoll, cleanName, resolvedTeamId, resolvedTeamName, finalStatus, existingSummary, lateMinutes
    ]);
    return res.json({
      status: 'success',
      isHold,
      message: successMsg,
      record: result.rows[0]
    });
  } catch (dbErr) {
    // In-memory fallback
    const dayLog = inMemoryStore.logs.find(
      l => l.date === effectiveDate && l.student_email.toLowerCase() === studentEmail.toLowerCase() && l.work_summary && !l.work_summary.startsWith('Marked ')
    );
    const summaryToUse = dayLog ? dayLog.work_summary : `Marked ${finalStatus}`;

    const existingIndex = inMemoryStore.logs.findIndex(
      l => l.date === effectiveDate && l.period === effectivePeriod && l.student_email.toLowerCase() === studentEmail.toLowerCase()
    );
    const newRecord = {
      id: existingIndex >= 0 ? inMemoryStore.logs[existingIndex].id : inMemoryStore.logs.length + 1,
      date: effectiveDate,
      period: effectivePeriod,
      student_email: studentEmail,
      roll_number: cleanRoll,
      name: cleanName,
      team_id: resolvedTeamId,
      team_name: resolvedTeamName,
      status: finalStatus,
      late_minutes: lateMinutes,
      work_summary: (existingIndex >= 0 && inMemoryStore.logs[existingIndex].work_summary && !inMemoryStore.logs[existingIndex].work_summary.startsWith('Marked '))
        ? inMemoryStore.logs[existingIndex].work_summary
        : summaryToUse,
      submitted_at: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      inMemoryStore.logs[existingIndex] = newRecord;
    } else {
      inMemoryStore.logs.unshift(newRecord);
    }

    return res.json({
      status: 'success',
      isHold,
      message: `${successMsg} (local session)`,
      record: newRecord
    });
  }
});

// Helper: Get Active Session details and server time
router.get('/active-session', authenticate, (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  const now = new Date();
  if (req.query.simulatedTime) {
    const [sh, sm] = String(req.query.simulatedTime).split(':').map(Number);
    if (!isNaN(sh) && !isNaN(sm)) {
      now.setHours(sh, sm, 0, 0);
    }
  }
  const session = getActivePeriod(now);
  const todayStr = formatLocalDateStr(now);
  return res.json({
    status: 'success',
    todayDate: todayStr,
    serverTime: now.toISOString(),
    session,
    allPeriods: FELLOWSHIP_PERIODS
  });
});

// ----------------------------------------------------
// 4b. Custom Slot Schedule Configuration (Supports N Custom Slots per Person)
// ----------------------------------------------------
router.post('/students/custom-slots/save', authenticate, async (req, res) => {
  try {
    const studentEmail = req.userEmail;
    const { slotId, startTime, endTime, slotName, days } = req.body;
    const cleanStart = String(startTime || '').trim();
    const cleanEnd = String(endTime || '').trim();
    const cleanDays = Array.isArray(days) ? days.join(',') : (String(days || 'Mon,Tue,Wed,Thu,Fri').trim());

    if (!cleanStart || !cleanEnd) {
      return res.status(400).json({ status: 'error', message: 'Start time and End time are required' });
    }

    const formattedSlot = (slotName && slotName.trim()) ? slotName.trim() : `${cleanStart} - ${cleanEnd}`;

    let student = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    try {
      const dbStu = await pool.query('SELECT * FROM fellowship_students WHERE lower(email) = lower($1)', [studentEmail]);
      if (dbStu.rows.length > 0) student = { ...student, ...dbStu.rows[0] };
    } catch (_) { }

    let currentSlots = normalizeCustomSlots(student);
    const existingIndex = slotId ? currentSlots.findIndex(s => s.id === slotId) : -1;

    const newSlot = {
      id: (slotId && existingIndex !== -1) ? slotId : `slot_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      slotName: formattedSlot,
      startTime: cleanStart,
      endTime: cleanEnd,
      days: cleanDays
    };

    if (existingIndex !== -1) {
      currentSlots[existingIndex] = newSlot;
    } else {
      currentSlots.push(newSlot);
    }

    const primarySlot = currentSlots[0] || null;

    try {
      const updateRes = await pool.query(
        `UPDATE fellowship_students
         SET is_regularized = true,
             custom_slots = $1::jsonb,
             regularized_start_time = $2,
             regularized_end_time = $3,
             regularized_slot = $4,
             regularized_days = $5
         WHERE lower(email) = lower($6)
         RETURNING id, roll_number, name, email, department, is_regularized, regularized_slot, regularized_start_time, regularized_end_time, regularized_days, custom_slots`,
        [JSON.stringify(currentSlots), primarySlot?.startTime || cleanStart, primarySlot?.endTime || cleanEnd, primarySlot?.slotName || formattedSlot, primarySlot?.days || cleanDays, studentEmail]
      );
      if (updateRes.rows.length > 0) {
        const updated = updateRes.rows[0];
        updated.custom_slots = normalizeCustomSlots(updated);
        return res.json({
          status: 'success',
          message: `Custom Slot "${formattedSlot}" saved!`,
          student: updated,
          slots: updated.custom_slots
        });
      }
    } catch (dbErr) {
      // In-memory fallback
    }

    if (!student) {
      student = {
        id: inMemoryStore.students.length + 1,
        email: studentEmail,
        name: studentEmail.split('@')[0],
        roll_number: studentEmail.split('@')[0],
        status: 'APPROVED',
        created_at: new Date().toISOString()
      };
      inMemoryStore.students.push(student);
    }

    student.is_regularized = true;
    student.custom_slots = currentSlots;
    student.regularized_start_time = primarySlot?.startTime || cleanStart;
    student.regularized_end_time = primarySlot?.endTime || cleanEnd;
    student.regularized_slot = primarySlot?.slotName || formattedSlot;
    student.regularized_days = primarySlot?.days || cleanDays;

    return res.json({
      status: 'success',
      message: `Custom Slot "${formattedSlot}" saved!`,
      student,
      slots: currentSlots
    });
  } catch (err) {
    console.error('Error saving custom slot:', err);
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

router.post('/students/custom-slots/delete', authenticate, async (req, res) => {
  try {
    const studentEmail = req.userEmail;
    const { slotId } = req.body;

    if (!slotId) {
      return res.status(400).json({ status: 'error', message: 'Slot ID is required to delete' });
    }

    let student = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    try {
      const dbStu = await pool.query('SELECT * FROM fellowship_students WHERE lower(email) = lower($1)', [studentEmail]);
      if (dbStu.rows.length > 0) student = { ...student, ...dbStu.rows[0] };
    } catch (_) { }

    let currentSlots = normalizeCustomSlots(student);
    currentSlots = currentSlots.filter(s => s.id !== slotId);
    const hasRemaining = currentSlots.length > 0;
    const primarySlot = hasRemaining ? currentSlots[0] : null;

    try {
      const updateRes = await pool.query(
        `UPDATE fellowship_students
         SET is_regularized = $1,
             custom_slots = $2::jsonb,
             regularized_start_time = $3,
             regularized_end_time = $4,
             regularized_slot = $5,
             regularized_days = $6
         WHERE lower(email) = lower($7)
         RETURNING id, roll_number, name, email, department, is_regularized, regularized_slot, regularized_start_time, regularized_end_time, regularized_days, custom_slots`,
        [hasRemaining, JSON.stringify(currentSlots), primarySlot?.startTime || null, primarySlot?.endTime || null, primarySlot?.slotName || null, primarySlot?.days || null, studentEmail]
      );
      if (updateRes.rows.length > 0) {
        const updated = updateRes.rows[0];
        updated.custom_slots = normalizeCustomSlots(updated);
        return res.json({
          status: 'success',
          message: 'Custom Slot removed.',
          student: updated,
          slots: updated.custom_slots
        });
      }
    } catch (dbErr) {
      // In-memory fallback
    }

    if (student) {
      student.is_regularized = hasRemaining;
      student.custom_slots = currentSlots;
      student.regularized_start_time = primarySlot?.startTime || null;
      student.regularized_end_time = primarySlot?.endTime || null;
      student.regularized_slot = primarySlot?.slotName || null;
      student.regularized_days = primarySlot?.days || null;
    }

    return res.json({
      status: 'success',
      message: 'Custom Slot removed.',
      student,
      slots: currentSlots
    });
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

// Backward-compatible slot save
router.post('/students/regularize-schedule', authenticate, async (req, res) => {
  try {
    const studentEmail = req.userEmail;
    const { startTime, endTime, slotName, days, slotId } = req.body;
    const cleanStart = String(startTime || '').trim();
    const cleanEnd = String(endTime || '').trim();
    const cleanDays = Array.isArray(days) ? days.join(',') : (String(days || 'Mon,Tue,Wed,Thu,Fri').trim());

    if (!cleanStart || !cleanEnd) {
      return res.status(400).json({ status: 'error', message: 'Start time and End time are required' });
    }

    const formattedSlot = slotName || `${cleanStart} - ${cleanEnd}`;

    let student = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    try {
      const dbStu = await pool.query('SELECT * FROM fellowship_students WHERE lower(email) = lower($1)', [studentEmail]);
      if (dbStu.rows.length > 0) student = { ...student, ...dbStu.rows[0] };
    } catch (_) { }

    let currentSlots = normalizeCustomSlots(student);
    const existingIndex = slotId ? currentSlots.findIndex(s => s.id === slotId) : -1;
    const newSlot = {
      id: (slotId && existingIndex !== -1) ? slotId : `slot_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      slotName: formattedSlot,
      startTime: cleanStart,
      endTime: cleanEnd,
      days: cleanDays
    };

    if (existingIndex !== -1) {
      currentSlots[existingIndex] = newSlot;
    } else {
      currentSlots.push(newSlot);
    }

    const primarySlot = currentSlots[0] || null;

    try {
      const updateRes = await pool.query(
        `UPDATE fellowship_students
         SET is_regularized = true,
             custom_slots = $1::jsonb,
             regularized_start_time = $2,
             regularized_end_time = $3,
             regularized_slot = $4,
             regularized_days = $5
         WHERE lower(email) = lower($6)
         RETURNING id, roll_number, name, email, department, is_regularized, regularized_slot, regularized_start_time, regularized_end_time, regularized_days, custom_slots`,
        [JSON.stringify(currentSlots), primarySlot?.startTime || cleanStart, primarySlot?.endTime || cleanEnd, primarySlot?.slotName || formattedSlot, primarySlot?.days || cleanDays, studentEmail]
      );
      if (updateRes.rows.length > 0) {
        const updated = updateRes.rows[0];
        updated.custom_slots = normalizeCustomSlots(updated);
        return res.json({
          status: 'success',
          message: `Custom Slot schedule set to ${formattedSlot} (${cleanDays}).`,
          student: updated,
          slots: updated.custom_slots
        });
      }
    } catch (dbErr) {
      // In-memory fallback
    }

    let memStu = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    if (!memStu) {
      memStu = {
        id: inMemoryStore.students.length + 1,
        email: studentEmail,
        name: studentEmail.split('@')[0],
        roll_number: studentEmail.split('@')[0],
        status: 'APPROVED',
        created_at: new Date().toISOString()
      };
      inMemoryStore.students.push(memStu);
    }
    memStu.is_regularized = true;
    memStu.custom_slots = currentSlots;
    memStu.regularized_start_time = primarySlot?.startTime || cleanStart;
    memStu.regularized_end_time = primarySlot?.endTime || cleanEnd;
    memStu.regularized_slot = primarySlot?.slotName || formattedSlot;
    memStu.regularized_days = primarySlot?.days || cleanDays;

    return res.json({
      status: 'success',
      message: `Custom Slot schedule set to ${formattedSlot} (${cleanDays}).`,
      student: memStu,
      slots: currentSlots
    });
  } catch (err) {
    console.error('Error saving custom slot schedule:', err);
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

router.post('/students/reset-regularize', authenticate, async (req, res) => {
  try {
    const studentEmail = req.userEmail;
    try {
      await pool.query(
        `UPDATE fellowship_students
         SET is_regularized = false,
             custom_slots = '[]'::jsonb,
             regularized_start_time = NULL,
             regularized_end_time = NULL,
             regularized_slot = NULL,
             regularized_days = NULL
         WHERE lower(email) = lower($1)`,
        [studentEmail]
      );
    } catch (_) { }

    const memStu = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    if (memStu) {
      memStu.is_regularized = false;
      memStu.custom_slots = [];
      memStu.regularized_start_time = null;
      memStu.regularized_end_time = null;
      memStu.regularized_slot = null;
      memStu.regularized_days = null;
    }

    return res.json({
      status: 'success',
      message: 'All custom slots cleared. Returned to standard period-by-period mode.'
    });
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

// ----------------------------------------------------
// 4c. Mark Custom Slot Attendance (Accepts slotName)
// ----------------------------------------------------
router.post('/attendance/mark-regularized', authenticate, async (req, res) => {
  try {
    const studentEmail = req.userEmail;
    const { date, status, workSummary, slotName } = req.body;
    const todayStr = formatLocalDateStr(new Date());
    const submissionDate = req.isAdmin && date ? date : todayStr;
    const cleanStatus = ['PRESENT', 'OD'].includes(status) ? status : 'PRESENT';

    let student = inMemoryStore.students.find(s => s.email.toLowerCase() === studentEmail.toLowerCase());
    try {
      const dbRes = await pool.query(
        'SELECT roll_number, name, regularized_slot, regularized_start_time, regularized_end_time, is_regularized, custom_slots FROM fellowship_students WHERE lower(email) = lower($1)',
        [studentEmail]
      );
      if (dbRes.rows.length > 0) {
        student = { ...student, ...dbRes.rows[0] };
      }
    } catch (_) { }

    const rollNumber = student?.roll_number || studentEmail.split('@')[0];
    const name = student?.name || studentEmail.split('@')[0];
    const resolvedSlotName = String(slotName || student?.regularized_slot || '10:00 AM - 12:00 PM').trim();
    const customSlotPeriodName = `Custom Slot (${resolvedSlotName})`;

    let resolvedTeamId = null;
    let resolvedTeamName = 'Individual';
    const foundTeam = inMemoryStore.teams.find(t => Array.isArray(t.members) && t.members.some(m => String(m.email).toLowerCase() === studentEmail.toLowerCase()));
    if (foundTeam) {
      resolvedTeamId = foundTeam.id;
      resolvedTeamName = foundTeam.team_name;
    }

    const summaryText = (workSummary || '').trim();

    try {
      const upsertQuery = `
        INSERT INTO fellowship_attendance_logs
          (date, period, student_email, roll_number, name, team_id, team_name, status, work_summary, submitted_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
        ON CONFLICT (date, period, student_email) DO UPDATE SET
          status = EXCLUDED.status,
          work_summary = CASE WHEN EXCLUDED.work_summary <> '' THEN EXCLUDED.work_summary ELSE fellowship_attendance_logs.work_summary END,
          submitted_at = NOW()
        RETURNING id, date, period, student_email, roll_number, name, team_name, status, work_summary, submitted_at
      `;
      const logRes = await pool.query(upsertQuery, [
        submissionDate, customSlotPeriodName, studentEmail, rollNumber, name, resolvedTeamId, resolvedTeamName, cleanStatus, summaryText
      ]);

      return res.json({
        status: 'success',
        message: `Custom Slot attendance (${resolvedSlotName}) marked as ${cleanStatus}!`,
        log: logRes.rows[0]
      });
    } catch (dbErr) {
      const existing = inMemoryStore.logs.find(
        l => l.date === submissionDate && l.student_email.toLowerCase() === studentEmail.toLowerCase() && (l.period === customSlotPeriodName || l.period === `Regularized (${resolvedSlotName})`)
      );
      if (existing) {
        existing.status = cleanStatus;
        if (summaryText) existing.work_summary = summaryText;
        existing.submitted_at = new Date().toISOString();
        return res.json({
          status: 'success',
          message: `Custom Slot attendance (${resolvedSlotName}) updated as ${cleanStatus}!`,
          log: existing
        });
      }

      const newLog = {
        id: inMemoryStore.logs.length + 1,
        date: submissionDate,
        period: customSlotPeriodName,
        student_email: studentEmail,
        roll_number: rollNumber,
        name: name,
        team_id: resolvedTeamId,
        team_name: resolvedTeamName,
        status: cleanStatus,
        work_summary: summaryText,
        submitted_at: new Date().toISOString()
      };
      inMemoryStore.logs.unshift(newLog);

      return res.json({
        status: 'success',
        message: `Custom Slot attendance (${slotName}) marked as ${cleanStatus}! (local session)`,
        log: newLog
      });
    }
  } catch (err) {
    console.error('Error marking custom slot attendance:', err);
    return res.status(500).json({ status: 'error', message: err.toString() });
  }
});

router.get('/my-history', authenticate, async (req, res) => {
  const studentEmail = req.userEmail;

  try {
    const query = `
      SELECT id, date, period, team_name, status, work_summary, submitted_at
      FROM fellowship_attendance_logs
      WHERE lower(student_email) = lower($1) AND period != 'End of Day Report' AND status != 'REPORT SUBMITTED'
      ORDER BY date DESC, period DESC
      LIMIT 30
    `;
    const { rows } = await pool.query(query, [studentEmail]);
    return res.json({ status: 'success', logs: rows });
  } catch (dbErr) {
    const studentLogs = inMemoryStore.logs
      .filter(l => l.student_email.toLowerCase() === studentEmail.toLowerCase() && l.period !== 'End of Day Report' && l.status !== 'REPORT SUBMITTED')
      .slice(0, 30);
    return res.json({ status: 'success', logs: studentLogs });
  }
});

// ----------------------------------------------------
// 5. Admin Endpoints (Suganya, Krisnan, Brathikan)
// ----------------------------------------------------
router.get('/admin/reports', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  const { date, period, teamId, student, status } = req.query;

  try {
    let query = `
      SELECT 
        id, date, period, student_email, roll_number, name, team_id, team_name, status, work_summary, submitted_at
      FROM fellowship_attendance_logs
      WHERE period != 'End of Day Report' AND status != 'REPORT SUBMITTED'
    `;
    const params = [];

    if (date) {
      params.push(date);
      query += ` AND date = $${params.length}`;
    }
    if (period) {
      params.push(period);
      query += ` AND period = $${params.length}`;
    }
    if (teamId) {
      params.push(teamId);
      query += ` AND team_id = $${params.length}`;
    }
    if (status) {
      params.push(status);
      query += ` AND status = $${params.length}`;
    }
    if (student) {
      params.push(`%${student.toLowerCase()}%`);
      query += ` AND (lower(student_email) LIKE $${params.length} OR lower(name) LIKE $${params.length} OR lower(roll_number) LIKE $${params.length} OR lower(work_summary) LIKE $${params.length} OR lower(team_name) LIKE $${params.length})`;
    }

    query += ' ORDER BY date DESC, period ASC, name ASC';
    const { rows } = await pool.query(query, params);

    // Propagate daily report summary across all periods for each (date, student)
    const dayMap = {};
    for (const r of rows) {
      const d = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
      const key = `${d}_${(r.student_email || '').toLowerCase()}`;
      if (r.work_summary && !r.work_summary.startsWith('Marked ')) {
        dayMap[key] = r.work_summary;
      }
    }
    const finalRows = rows.map(r => {
      const d = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
      const key = `${d}_${(r.student_email || '').toLowerCase()}`;
      return {
        ...r,
        work_summary: dayMap[key] || r.work_summary || '-'
      };
    });
    return res.json({ status: 'success', logs: finalRows });
  } catch (dbErr) {
    // In-memory fallback
    let filtered = inMemoryStore.logs.filter(l => l.period !== 'End of Day Report' && l.status !== 'REPORT SUBMITTED');
    if (date) filtered = filtered.filter(l => l.date === date);
    if (period) filtered = filtered.filter(l => l.period === period);
    if (status) filtered = filtered.filter(l => l.status === status);
    if (student) {
      const s = student.toLowerCase();
      filtered = filtered.filter(l =>
        (l.name || '').toLowerCase().includes(s) ||
        (l.roll_number || '').toLowerCase().includes(s) ||
        (l.student_email || '').toLowerCase().includes(s) ||
        (l.work_summary || '').toLowerCase().includes(s) ||
        (l.team_name || '').toLowerCase().includes(s)
      );
    }
    const dayMap = {};
    for (const r of filtered) {
      const d = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
      const key = `${d}_${(r.student_email || '').toLowerCase()}`;
      if (r.work_summary && !r.work_summary.startsWith('Marked ')) {
        dayMap[key] = r.work_summary;
      }
    }
    const finalFiltered = filtered.map(r => {
      const d = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
      const key = `${d}_${(r.student_email || '').toLowerCase()}`;
      return {
        ...r,
        work_summary: dayMap[key] || r.work_summary || '-'
      };
    });
    return res.json({ status: 'success', logs: finalFiltered });
  }
});

// Edit attendance log (Admin only)
router.put('/admin/attendance/:id', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  const { id } = req.params;
  const { status, work_summary, period, date } = req.body;

  if (!status && !work_summary && !period && !date) {
    return res.status(400).json({ status: 'error', message: 'No fields to update provided' });
  }

  try {
    const fields = [];
    const params = [];
    if (status) {
      params.push(status);
      fields.push(`status = $${params.length}`);
    }
    if (work_summary) {
      params.push(work_summary);
      fields.push(`work_summary = $${params.length}`);
    }
    if (period) {
      params.push(period);
      fields.push(`period = $${params.length}`);
    }
    if (date) {
      params.push(date);
      fields.push(`date = $${params.length}`);
    }

    params.push(id);
    const query = `UPDATE fellowship_attendance_logs SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`;
    const { rows } = await pool.query(query, params);

    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    return res.json({ status: 'success', record: rows[0], message: 'Attendance updated successfully' });
  } catch (dbErr) {
    // In-memory fallback
    const record = inMemoryStore.logs.find(l => String(l.id) === String(id));
    if (!record) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    if (status) record.status = status;
    if (work_summary) record.work_summary = work_summary;
    if (period) record.period = period;
    if (date) record.date = date;
    return res.json({ status: 'success', record, message: 'Attendance updated successfully' });
  }
});

// Delete attendance log (Admin only)
router.delete('/admin/attendance/:id', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  const { id } = req.params;

  try {
    const { rowCount } = await pool.query('DELETE FROM fellowship_attendance_logs WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    return res.json({ status: 'success', message: 'Attendance record deleted successfully' });
  } catch (dbErr) {
    // In-memory fallback
    const idx = inMemoryStore.logs.findIndex(l => String(l.id) === String(id));
    if (idx === -1) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    inMemoryStore.logs.splice(idx, 1);
    return res.json({ status: 'success', message: 'Attendance record deleted successfully' });
  }
});

router.get('/admin/export', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  const student = (req.query.student || '').trim().toLowerCase();

  const headers = [
    'Date', 'Period', 'Roll Number', 'Name', 'Email', 'Team / Project', 'Status', 'Work Summary', 'Submitted At'
  ];

  let rawLogs = [];

  try {
    let query = `
      SELECT date, period, roll_number, name, student_email, team_name, status, work_summary, submitted_at
      FROM fellowship_attendance_logs
      WHERE period != 'End of Day Report' AND status != 'REPORT SUBMITTED'
    `;
    const params = [];
    if (student) {
      params.push(student);
      query += ` AND (LOWER(student_email) = $1 OR LOWER(roll_number) = $1)`;
    }
    query += ` ORDER BY date ASC, period ASC, roll_number ASC`;

    const { rows } = await pool.query(query, params);
    rawLogs = rows;
  } catch (dbErr) {
    rawLogs = inMemoryStore.logs.filter(l => l.period !== 'End of Day Report' && l.status !== 'REPORT SUBMITTED');
    if (student) {
      rawLogs = rawLogs.filter(l => (l.student_email || '').toLowerCase() === student || (l.roll_number || '').toLowerCase() === student);
    }
  }

  const dayMap = {};
  for (const r of rawLogs) {
    const d = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
    const key = `${d}_${(r.student_email || '').toLowerCase()}`;
    if (r.work_summary && !r.work_summary.startsWith('Marked ')) {
      dayMap[key] = r.work_summary;
    }
  }

  const data = [headers];
  for (const r of rawLogs) {
    const dateStr = r.date ? (typeof r.date === 'string' ? r.date.split('T')[0] : r.date.toISOString().split('T')[0]) : '';
    const key = `${dateStr}_${(r.student_email || '').toLowerCase()}`;
    const formattedDate = formatDateIndian(dateStr);
    data.push([
      formattedDate,
      r.period,
      r.roll_number,
      r.name,
      r.student_email,
      r.team_name || 'Individual',
      r.status,
      dayMap[key] || r.work_summary || '-',
      r.submitted_at ? new Date(r.submitted_at).toLocaleString('en-IN') : ''
    ]);
  }

  const csv = data.map(row => row.map(val => `"${String(val || '').replace(/"/g, '""')}"`).join(',')).join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="fellowship_attendance_${student ? student + '_' : ''}${new Date().toISOString().split('T')[0]}.csv"`);
  return res.send(csv);
});

// Admin: Get all ON_HOLD records pending approval
router.get('/admin/pending', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }
  try {
    const { rows } = await pool.query(`
      SELECT id, date, period, roll_number, name, student_email, team_name, status, late_minutes, work_summary, submitted_at
      FROM fellowship_attendance_logs
      WHERE status = 'ON_HOLD'
      ORDER BY date DESC, submitted_at DESC
    `);
    return res.json({ status: 'success', pending: rows });
  } catch (dbErr) {
    const pending = inMemoryStore.logs.filter(l => l.status === 'ON_HOLD');
    return res.json({ status: 'success', pending });
  }
});

// Admin: Approve or Reject ON_HOLD attendance record
router.post('/admin/decide', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }
  const { id, decision } = req.body;
  if (!id || !decision) {
    return res.status(400).json({ status: 'error', message: 'Record ID and decision are required' });
  }

  const newStatus = (decision === 'APPROVE' || decision === 'PRESENT') ? 'PRESENT' : 'ABSENT';

  try {
    const { rows } = await pool.query(`
      UPDATE fellowship_attendance_logs
      SET status = $1, approved_by = $2, decided_at = NOW()
      WHERE id = $3
      RETURNING id, date, period, student_email, status, approved_by, decided_at
    `, [newStatus, req.userEmail, id]);

    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    return res.json({
      status: 'success',
      message: `Attendance ${newStatus === 'PRESENT' ? 'approved' : 'rejected'} successfully`,
      record: rows[0]
    });
  } catch (dbErr) {
    const rec = inMemoryStore.logs.find(l => String(l.id) === String(id));
    if (!rec) {
      return res.status(404).json({ status: 'error', message: 'Attendance record not found' });
    }
    rec.status = newStatus;
    rec.approved_by = req.userEmail;
    rec.decided_at = new Date().toISOString();
    return res.json({
      status: 'success',
      message: `Attendance ${newStatus === 'PRESENT' ? 'approved' : 'rejected'} successfully (local session)`,
      record: rec
    });
  }
});

// Admin: Fetch all pending student registrations
router.get('/admin/pending-students', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  try {
    const { rows } = await pool.query(
      `SELECT id, name, roll_number, email, phone, department, year_of_study, dob, gender, blood_group, status, created_at
       FROM fellowship_students
       WHERE status = 'PENDING'
       ORDER BY created_at DESC`
    );
    return res.json({ status: 'success', students: rows });
  } catch (dbErr) {
    const pending = inMemoryStore.students.filter(s => s.status === 'PENDING');
    return res.json({ status: 'success', students: pending });
  }
});

// Admin: Approve or Reject a student registration
router.post('/admin/decide-student', authenticate, async (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: Admin access required' });
  }

  const { studentId, decision } = req.body;
  if (!studentId || !decision) {
    return res.status(400).json({ status: 'error', message: 'Student ID and decision are required' });
  }

  const newStatus = (decision === 'APPROVE' || decision === 'APPROVED') ? 'APPROVED' : 'REJECTED';

  try {
    const { rows } = await pool.query(
      `UPDATE fellowship_students
       SET status = $1, decided_by = $2, decided_at = NOW()
       WHERE id = $3
       RETURNING id, name, roll_number, email, department, status, decided_by, decided_at`,
      [newStatus, req.userEmail, studentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Student record not found' });
    }

    return res.json({
      status: 'success',
      message: `Student registration ${newStatus === 'APPROVED' ? 'approved' : 'rejected'} successfully`,
      student: rows[0]
    });
  } catch (dbErr) {
    const stu = inMemoryStore.students.find(s => String(s.id) === String(studentId));
    if (!stu) {
      return res.status(404).json({ status: 'error', message: 'Student record not found' });
    }
    stu.status = newStatus;
    stu.decided_by = req.userEmail;
    stu.decided_at = new Date().toISOString();
    return res.json({
      status: 'success',
      message: `Student registration ${newStatus === 'APPROVED' ? 'approved' : 'rejected'} successfully (local session)`,
      student: stu
    });
  }
});

export default router;
