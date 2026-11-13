import path from 'path';
import fs from 'fs';
import multer from 'multer';

/**
 * Public Nilgiri Innovation Challenge interest form (/register-interest).
 * Public POST (multipart: fields + `answers` JSON + optional CV PDF); admin list / CV download / delete.
 * CVs live in uploads/resumes, which index.js blocks from the public /uploads static route.
 *
 * Questions mirror frontend/src/data/nilgiriInterestForm.js — keep option strings in sync.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const LINKEDIN_RE = /linkedin\.com\/(in|pub|school|company)\//i;
const MAX_RESUME_MB = 5;

const APPLICANT_TYPES = {
  student_volunteer: 'Student volunteer',
  paid_intern: 'Paid intern (graduate)',
  senior_mentor: 'Senior mentor',
};

const SECTION_QUESTIONS = {
  student_volunteer: [
    { key: 'college', label: 'Volunteer – College', type: 'text', required: true },
    { key: 'course', label: 'Volunteer – Course', type: 'text', required: true },
    { key: 'yearOfStudy', label: 'Volunteer – Year of study', type: 'choice', required: true,
      options: ['1st year', '2nd year', '3rd year', '4th year', '5th year'] },
    { key: 'hoursPerWeek', label: 'Volunteer – Hours per week', type: 'choice', required: true,
      options: ['Less than 5', '5–10', 'More than 10'] },
    { key: 'nilgirisTravel', label: 'Volunteer – Can travel to the Nilgiris', type: 'choice', required: true,
      options: ['Yes', 'Sometimes', 'Online only'] },
  ],
  paid_intern: [
    { key: 'degree', label: 'Intern – Degree, college and graduation year', type: 'text', required: true },
    { key: 'monthsCommit', label: 'Intern – Months can commit', type: 'choice', required: true,
      options: ['1', '2', '3', '4', '5', '6', 'More than 6'] },
    { key: 'startDate', label: 'Intern – Start date', type: 'date', required: true },
    { key: 'workMode', label: 'Intern – Full-time / part-time', type: 'choice', required: true,
      options: ['Full-time', 'Part-time'] },
    { key: 'nilgirisFieldwork', label: 'Intern – Can stay in / travel to the Nilgiris', type: 'choice', required: true,
      options: ['Yes', 'Partly', 'No'] },
  ],
  senior_mentor: [
    { key: 'role', label: 'Mentor – Role and organisation', type: 'text', required: true },
    { key: 'expertise', label: 'Mentor – Areas of expertise', type: 'multi', required: true, otherKey: 'expertiseOther',
      options: ['Forests and wildlife', 'Agriculture / tea', 'Water', 'Disaster risk', 'Tourism', 'Health',
        'Tribal welfare', 'Business / CSR', 'Policy / government', 'Technology', 'Other'] },
    { key: 'helpWays', label: 'Mentor – How they would help', type: 'multi', required: true, otherKey: 'helpOther',
      options: ['Mentor teams', 'Review problem cards', 'Jury', 'Open introductions', 'Other'] },
    { key: 'timeCommit', label: 'Mentor – Time they can give', type: 'choice', required: true,
      options: ['A few hours a month', 'A few hours a week', 'More'] },
    { key: 'linkedin', label: 'Mentor – LinkedIn', type: 'linkedin', required: false },
  ],
};

const COMMON_QUESTIONS = [
  { key: 'languages', label: 'Languages', type: 'multi', required: true, otherKey: 'languagesOther',
    options: ['Tamil', 'Badaga', 'English', 'Malayalam', 'Kannada', 'Other'] },
  { key: 'nilgirisKnowledge', label: 'Knows the Nilgiris', type: 'choice', required: true,
    options: ['I live there', 'I have worked or studied there', 'I have visited', 'No'] },
  { key: 'activities', label: 'Would like to do', type: 'multi', required: true,
    options: ['Field interviews', 'Documentation and writing', 'Data and mapping', 'Photo / video',
      'Event coordination', 'Social media', 'Mentoring teams'] },
  { key: 'motivation', label: 'Why they want to be part of this', type: 'text', required: false, max: 1000 },
  { key: 'heardFrom', label: 'How they heard about this', type: 'choice', required: true, otherKey: 'heardFromOther',
    options: ['WhatsApp', 'Instagram', 'LinkedIn', 'College / faculty', 'Friend or colleague', 'REACT website', 'Other'] },
];

function requireAdmin(req, res, next) {
  if (req.session?.admin === true) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

function clean(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}

/** Keeps only known keys with valid values; returns { answers, errors }. */
function validateAnswers(questions, raw) {
  const answers = {};
  const errors = [];
  for (const q of questions) {
    const v = raw[q.key];
    if (q.type === 'multi') {
      const picked = Array.isArray(v) ? q.options.filter((o) => v.includes(o)) : [];
      if (q.required && !picked.length) errors.push(`Please answer: ${q.label}`);
      answers[q.key] = picked;
    } else if (q.type === 'choice') {
      const ok = q.options.includes(v);
      if (q.required && !ok) errors.push(`Please answer: ${q.label}`);
      answers[q.key] = ok ? v : '';
    } else if (q.type === 'date') {
      const ok = /^\d{4}-\d{2}-\d{2}$/.test(String(v || ''));
      if (q.required && !ok) errors.push(`Please answer: ${q.label}`);
      answers[q.key] = ok ? v : '';
    } else if (q.type === 'linkedin') {
      const s = clean(v);
      if (s && !LINKEDIN_RE.test(s)) errors.push('LinkedIn must be a linkedin.com profile URL');
      answers[q.key] = s;
    } else {
      const s = clean(v, q.max || 500);
      if (q.required && !s) errors.push(`Please answer: ${q.label}`);
      answers[q.key] = s;
    }

    if (q.otherKey) {
      const picked = [].concat(answers[q.key]);
      if (picked.includes('Other')) {
        const other = clean(raw[q.otherKey], 200);
        if (!other) errors.push(`Please specify "Other" for: ${q.label}`);
        answers[q.otherKey] = other;
      }
    }
  }
  return { answers, errors };
}

function formatAnswer(q, answers) {
  const v = answers?.[q.key];
  const list = Array.isArray(v) ? v : v ? [v] : [];
  return list
    .map((x) => (x === 'Other' && q.otherKey && answers[q.otherKey] ? `Other: ${answers[q.otherKey]}` : x))
    .join(', ');
}

/** Ordered [header, value] pairs — every question appears so sheet columns stay stable. */
function sheetRow(row) {
  const a = row.answers || {};
  const sectionQs = Object.values(SECTION_QUESTIONS).flat();
  return [
    ['Submitted At', row.created_at],
    ['Submission ID', row.id],
    ['Applying as', APPLICANT_TYPES[row.applicant_type] || ''],
    ['Full name', row.name],
    ['Phone (WhatsApp)', row.phone],
    ['Email', row.email],
    ['City / district', row.city],
    ...sectionQs.map((q) => [q.label, formatAnswer(q, a)]),
    ...COMMON_QUESTIONS.map((q) => [q.label, formatAnswer(q, a)]),
    ['Consent', row.consent ? 'Yes' : 'No'],
  ];
}

/**
 * Copies a saved submission to Google Sheets (google-scripts/register-interest.gs).
 * Best-effort: Postgres is the source of truth, so failures are only logged.
 */
async function forwardToSheet(row, resumePath, resumeName) {
  const url = process.env.INTEREST_SHEET_WEBHOOK_URL;
  if (!url) return;
  try {
    const resumeData = resumePath ? (await fs.promises.readFile(resumePath)).toString('base64') : null;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        token: process.env.INTEREST_SHEET_TOKEN || '',
        id: row.id,
        name: row.name,
        row: sheetRow(row),
        resume: resumeData ? { name: resumeName, data: resumeData } : null,
      }),
      signal: AbortSignal.timeout(60000),
    });
    const out = await res.json().catch(() => ({}));
    if (!out.ok) console.error('Interest → Google Sheet failed:', res.status, out.error || '');
  } catch (e) {
    console.error('Interest → Google Sheet failed:', e.message || e);
  }
}

export function registerInterestRoutes(app, pool, { uploadsDir }) {
  const resumesDir = path.join(uploadsDir, 'resumes');
  if (!fs.existsSync(resumesDir)) {
    fs.mkdirSync(resumesDir, { recursive: true });
  }

  const resumeUpload = multer({
    storage: multer.diskStorage({
      destination: (_req, _file, cb) => cb(null, resumesDir),
      filename: (_req, _file, cb) => {
        cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}.pdf`);
      },
    }),
    limits: { fileSize: MAX_RESUME_MB * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      const isPdf =
        file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf');
      if (!isPdf) return cb(new Error('RESUME_NOT_PDF'));
      cb(null, true);
    },
  }).single('resume');

  function removeResume(filename) {
    if (!filename) return;
    const full = path.join(resumesDir, path.basename(filename));
    if (full.startsWith(resumesDir)) {
      fs.unlink(full, () => {});
    }
  }

  app.post('/api/interest', (req, res) => {
    resumeUpload(req, res, async (uploadErr) => {
      if (uploadErr) {
        if (uploadErr.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ error: `CV is too large (max ${MAX_RESUME_MB} MB)` });
        }
        if (uploadErr.message === 'RESUME_NOT_PDF') {
          return res.status(400).json({ error: 'CV must be a PDF file' });
        }
        console.error(uploadErr);
        return res.status(400).json({ error: 'Could not upload CV' });
      }

      const b = req.body || {};
      let fileName = req.file?.filename || null;

      // Honeypot: real users never fill the hidden "website" field.
      if (clean(b.website)) {
        removeResume(fileName);
        return res.json({ ok: true });
      }

      let rawAnswers = {};
      try {
        rawAnswers = JSON.parse(b.answers || '{}') || {};
      } catch {
        rawAnswers = {};
      }

      const applicantType = APPLICANT_TYPES[b.applicantType] ? b.applicantType : null;
      const base = {
        name: clean(b.name, 200),
        phone: clean(b.phone, 30),
        email: clean(b.email, 255).toLowerCase(),
        city: clean(b.city, 200),
        consent: b.consent === 'yes',
      };

      const errors = [];
      if (!base.name) errors.push('Full name is required');
      if (base.phone.replace(/\D/g, '').length < 10) errors.push('Valid phone number is required');
      if (!EMAIL_RE.test(base.email)) errors.push('Valid email is required');
      if (!base.city) errors.push('City / district is required');
      if (!applicantType) errors.push('Please choose what you are applying as');

      const questions = [...(SECTION_QUESTIONS[applicantType] || []), ...COMMON_QUESTIONS];
      const { answers, errors: answerErrors } = validateAnswers(questions, rawAnswers);
      errors.push(...answerErrors);
      if (!base.consent) errors.push('Please agree to be contacted');

      // Only paid interns upload a CV.
      if (fileName && applicantType !== 'paid_intern') {
        removeResume(fileName);
        fileName = null;
      }

      if (errors.length) {
        removeResume(fileName);
        return res.status(400).json({ error: errors[0], errors });
      }

      const resumeName = fileName ? clean(req.file.originalname, 255) : null;
      try {
        const { rows } = await pool.query(
          `INSERT INTO interest_submissions
             (name, phone, email, city, applicant_type, answers, consent, resume_file, resume_original_name)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           RETURNING *`,
          [base.name, base.phone, base.email, base.city, applicantType, answers, base.consent, fileName, resumeName],
        );
        forwardToSheet(rows[0], fileName ? req.file.path : null, resumeName);
        return res.status(201).json({ ok: true, id: rows[0].id });
      } catch (e) {
        console.error(e);
        removeResume(fileName);
        return res.status(500).json({ error: 'Could not save your submission. Please try again.' });
      }
    });
  });

  app.get('/api/admin/interest', requireAdmin, async (_req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT id, name, phone, email, city, applicant_type, answers, consent,
                resume_original_name, (resume_file IS NOT NULL) AS has_resume, created_at
         FROM interest_submissions
         ORDER BY created_at DESC`,
      );
      return res.json(rows);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load submissions' });
    }
  });

  app.get('/api/admin/interest/:id/resume', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'SELECT resume_file, resume_original_name, name FROM interest_submissions WHERE id = $1',
        [id],
      );
      const row = rows[0];
      if (!row?.resume_file) return res.status(404).json({ error: 'CV not found' });
      const full = path.join(resumesDir, path.basename(row.resume_file));
      if (!full.startsWith(resumesDir) || !fs.existsSync(full)) {
        return res.status(404).json({ error: 'CV file missing' });
      }
      const downloadName = row.resume_original_name || `${row.name || 'cv'}.pdf`;
      res.setHeader('Content-Type', 'application/pdf');
      return res.download(full, downloadName);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load CV' });
    }
  });

  app.delete('/api/admin/interest/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'DELETE FROM interest_submissions WHERE id = $1 RETURNING resume_file',
        [id],
      );
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      removeResume(rows[0].resume_file);
      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not delete submission' });
    }
  });
}
