import express from 'express';
import { pool } from './db.js';

const router = express.Router();

const APP_PIN = process.env.PBL_ADMIN_PIN || 'React@Admin2026';
const ALLOWED_EMAILS = [
  'brathikan@kct.ac.in',
  'krisnan.k.react@kct.ac.in',
  'suganya.r.react@kct.ac.in',
  'mohanraj.sg.sci@kct.ac.in',
  'mahalakshmi.r.sci@kct.ac.in',
  'rathina.k.sci@kct.ac.in',
  'anitha.n.sci@kct.ac.in',
  'react@kct.ac.in',
  'sivakumar.s.auto@kct.ac.in'
];

const SUPER_ADMINS = [
  'brathikan@kct.ac.in',
  'krisnan.k.react@kct.ac.in',
  'suganya.r.react@kct.ac.in'
];
function formatDateIndian(dateString) {
  if (!dateString) return '';
  const parts = String(dateString).trim().split('-');
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`; // DD-MM-YYYY
  }
  return dateString;
}

function getDayName(dateString) {
  const date = new Date(dateString);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()];
}

// Middleware for authentication
const authenticate = (req, res, next) => {
  const pin = req.method === 'POST' ? req.body.pin : req.query.pin;
  const email = (req.method === 'POST' ? (req.body.submittedBy || req.body.facultyEmail) : req.query.email) || '';
  const cleanEmail = email.trim().toLowerCase();

  const isPinValid = (pin === APP_PIN || pin === 'React@PBL');
  const isEmailValid = ALLOWED_EMAILS.includes(cleanEmail);

  if (!isPinValid || !isEmailValid) {
    return res.status(401).json({ status: 'error', message: 'Unauthorized: Access denied' });
  }

  req.userEmail = cleanEmail;
  next();
};

router.post('/', authenticate, async (req, res) => {
  try {
    const { date, period, records } = req.body;
    const submittedEmail = req.userEmail || 'Faculty';

    if (!records || records.length === 0) {
      return res.json({ status: 'success', message: 'No records to save' });
    }

    const formattedDate = date; // Storing as DATE in DB (YYYY-MM-DD), formatting can happen on read
    const day = getDayName(date);

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const insertQuery = `
        INSERT INTO pbl_attendance_logs 
        (date, day, period, roll_number, name, department, status, submitted_by) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `;

      for (const record of records) {
        await client.query(insertQuery, [
          formattedDate,
          day,
          period,
          record.rollNo,
          record.name,
          record.dept || record.department || '',
          record.status,
          submittedEmail
        ]);
      }

      await client.query('COMMIT');
      res.json({ status: 'success', message: 'Attendance saved successfully' });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error saving attendance:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});

router.get('/', authenticate, async (req, res) => {
  try {
    const { action } = req.query;

    if (action === 'getConfig') {
      // Returning empty students and timetable so frontend uses its built-in fallback config
      return res.json({
        status: 'success',
        students: [],
        timetable: {},
        isAdmin: SUPER_ADMINS.includes(req.userEmail)
      });
    }

    // Default: Fetch Attendance Logs and return as 2D array
    const { rows } = await pool.query('SELECT * FROM pbl_attendance_logs ORDER BY date ASC, period ASC');

    const headers = ['Date', 'Day', 'Period', 'Roll Number', 'Name', 'Department', 'Status', 'Submitted By'];

    const data = [headers];
    for (const row of rows) {
      // Format date to DD-MM-YYYY for compatibility with existing frontend expecting this format
      const dateStr = row.date.toISOString().split('T')[0];
      const formattedDate = formatDateIndian(dateStr);

      data.push([
        formattedDate,
        row.day,
        row.period,
        row.roll_number,
        row.name,
        row.department,
        row.status,
        row.submitted_by
      ]);
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching attendance logs:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});



router.delete('/record', authenticate, async (req, res) => {
  try {
    if (!SUPER_ADMINS.includes(req.userEmail)) {
      return res.status(403).json({ status: 'error', message: 'Forbidden: You do not have permission to delete records.' });
    }

    const { date, period, rollNo } = req.body;
    if (!date || !period || !rollNo) return res.status(400).json({ status: 'error', message: 'Missing fields' });

    const client = await pool.connect();
    try {
      await client.query('DELETE FROM pbl_attendance_logs WHERE date = $1 AND period = $2 AND roll_number = $3', [date, period, rollNo]);
      res.json({ status: 'success', message: 'Record deleted successfully' });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});

router.put('/record', authenticate, async (req, res) => {
  try {
    if (!SUPER_ADMINS.includes(req.userEmail)) {
      return res.status(403).json({ status: 'error', message: 'Forbidden: You do not have permission to edit records.' });
    }

    const { date, period, rollNo, newStatus } = req.body;
    if (!date || !period || !rollNo || !newStatus) return res.status(400).json({ status: 'error', message: 'Missing fields' });

    const client = await pool.connect();
    try {
      await client.query(
        'UPDATE pbl_attendance_logs SET status = $1 WHERE date = $2 AND period = $3 AND roll_number = $4',
        [newStatus, date, period, rollNo]
      );
      res.json({ status: 'success', message: 'Record updated successfully' });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error updating record:', error);
    res.status(500).json({ status: 'error', message: error.toString() });
  }
});

export default router;
