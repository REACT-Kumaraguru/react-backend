import path from 'path';
import fs from 'fs';
import multer from 'multer';

/**
 * Public "Register your interest" form.
 * Public POST (multipart, resume PDF); admin list / resume download / delete.
 * Resumes live in uploads/resumes, which index.js blocks from the public /uploads static route.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const LINKEDIN_RE = /linkedin\.com\/(in|pub|school|company)\//i;
const MAX_RESUME_MB = 5;
const INTEREST_ROLES = ['Volunteer', 'Senior Volunteer', 'Mentor'];

function requireAdmin(req, res, next) {
  if (req.session?.admin === true) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

function clean(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}

/**
 * Copies a saved submission to Google Sheets (google-scripts/register-interest.gs).
 * Best-effort: Postgres is the source of truth, so failures are only logged.
 */
async function forwardToSheet(payload, resumePath) {
  const url = process.env.INTEREST_SHEET_WEBHOOK_URL;
  if (!url) return;
  try {
    const resumeData = resumePath ? (await fs.promises.readFile(resumePath)).toString('base64') : null;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        ...payload,
        token: process.env.INTEREST_SHEET_TOKEN || '',
        resume: resumeData ? { name: payload.resumeName, data: resumeData } : null,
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
          return res.status(400).json({ error: `Resume is too large (max ${MAX_RESUME_MB} MB)` });
        }
        if (uploadErr.message === 'RESUME_NOT_PDF') {
          return res.status(400).json({ error: 'Resume must be a PDF file' });
        }
        console.error(uploadErr);
        return res.status(400).json({ error: 'Could not upload resume' });
      }

      const b = req.body || {};
      const fileName = req.file?.filename || null;

      // Honeypot: real users never fill the hidden "website" field.
      if (clean(b.website)) {
        removeResume(fileName);
        return res.json({ ok: true });
      }

      const data = {
        name: clean(b.name, 200),
        phone: clean(b.phone, 30),
        email: clean(b.email, 255).toLowerCase(),
        linkedin: clean(b.linkedin, 500),
        affiliation: clean(b.affiliation, 300),
        isStudent: b.isStudent === 'yes' ? true : b.isStudent === 'no' ? false : null,
        interestRole: INTEREST_ROLES.includes(b.interestRole) ? b.interestRole : null,
      };

      const errors = [];
      if (!data.name) errors.push('Name is required');
      if (data.phone.replace(/\D/g, '').length < 10) errors.push('Valid phone number is required');
      if (!EMAIL_RE.test(data.email)) errors.push('Valid email is required');
      if (!LINKEDIN_RE.test(data.linkedin)) errors.push('Valid LinkedIn profile URL is required');
      if (!data.affiliation) errors.push('Affiliation is required');
      if (data.isStudent === null) errors.push('Please say whether you are a current student');
      if (!data.interestRole) errors.push('Please choose Volunteer, Senior Volunteer or Mentor');
      if (!fileName) errors.push('Resume (PDF) is required');

      if (errors.length) {
        removeResume(fileName);
        return res.status(400).json({ error: errors[0], errors });
      }

      try {
        const { rows } = await pool.query(
          `INSERT INTO interest_submissions
             (name, phone, email, linkedin, affiliation, is_student, interest_role, resume_file, resume_original_name)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           RETURNING id, created_at`,
          [
            data.name,
            data.phone,
            data.email,
            data.linkedin,
            data.affiliation,
            data.isStudent,
            data.interestRole,
            fileName,
            clean(req.file.originalname, 255),
          ],
        );
        forwardToSheet(
          {
            id: rows[0].id,
            submittedAt: rows[0].created_at,
            ...data,
            resumeName: clean(req.file.originalname, 255),
          },
          req.file.path,
        );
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
        `SELECT id, name, phone, email, linkedin, affiliation, is_student, interest_role,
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
      if (!row?.resume_file) return res.status(404).json({ error: 'Resume not found' });
      const full = path.join(resumesDir, path.basename(row.resume_file));
      if (!full.startsWith(resumesDir) || !fs.existsSync(full)) {
        return res.status(404).json({ error: 'Resume file missing' });
      }
      const downloadName = row.resume_original_name || `${row.name || 'resume'}.pdf`;
      res.setHeader('Content-Type', 'application/pdf');
      return res.download(full, downloadName);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load resume' });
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
