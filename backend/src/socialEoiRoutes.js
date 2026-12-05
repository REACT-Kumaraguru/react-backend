import path from 'path';
import fs from 'fs';
import multer from 'multer';

/**
 * Social Work & Project Management internship EOI (/expression-of-interest-social-work).
 * Public POST (multipart: fields + required CV PDF); admin list / CV download / delete.
 * CVs live in uploads/resumes/social-eoi, which index.js blocks from the public /uploads static route.
 *
 * Options mirror frontend/src/data/socialEoiForm.js — keep option strings in sync.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const LINKEDIN_RE = /linkedin\.com\/(in|pub)\//i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_RESUME_MB = 5;

const QUALIFICATIONS = [
  'MSW (Master of Social Work)',
  'BSW (Bachelor of Social Work)',
  'MA in Social Sciences / Development Studies',
  'Other postgraduate degree',
  'Other graduate degree',
];

const AREAS = [
  'Project Planning & Design',
  'Field Research & Documentation',
  'Project Management & Coordination',
  'Project Implementation',
];

const DURATIONS = ['3 Months', '4–6 Months', '6 Months and Above'];

/** Same list the form shows: next year back to six years ago, plus "Earlier". */
export function graduationYearOptions(now = new Date()) {
  const y = now.getFullYear();
  const years = [];
  for (let i = y + 1; i >= y - 6; i -= 1) years.push(String(i));
  return [...years, `Before ${y - 6}`];
}

function requireAdmin(req, res, next) {
  if (req.session?.admin === true) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

function clean(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}

export function registerSocialEoiRoutes(app, pool, { uploadsDir }) {
  const resumesDir = path.join(uploadsDir, 'resumes', 'social-eoi');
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

  app.post('/api/social-eoi', (req, res) => {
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
      const fileName = req.file?.filename || null;

      // Honeypot: real users never fill the hidden "website" field.
      if (clean(b.website)) {
        removeResume(fileName);
        return res.json({ ok: true });
      }

      let areas = [];
      try {
        const parsed = JSON.parse(b.areas || '[]');
        areas = Array.isArray(parsed) ? AREAS.filter((a) => parsed.includes(a)) : [];
      } catch {
        areas = [];
      }

      const d = {
        fullName: clean(b.fullName, 200),
        email: clean(b.email, 255).toLowerCase(),
        phone: clean(b.phone, 30),
        location: clean(b.location, 200),
        qualification: QUALIFICATIONS.includes(b.qualification) ? b.qualification : '',
        college: clean(b.college, 300),
        graduationYear: graduationYearOptions().includes(b.graduationYear) ? b.graduationYear : '',
        experience: clean(b.experience, 3000),
        motivation: clean(b.motivation, 3000),
        availableFrom: DATE_RE.test(String(b.availableFrom || '')) ? b.availableFrom : '',
        duration: DURATIONS.includes(b.duration) ? b.duration : '',
        linkedin: clean(b.linkedin, 500),
        declaration: b.declaration === 'yes',
      };

      const errors = [];
      if (!d.fullName) errors.push('Full name is required');
      if (!EMAIL_RE.test(d.email)) errors.push('Valid email is required');
      if (d.phone.replace(/\D/g, '').length < 10) errors.push('Valid contact number is required');
      if (!d.location) errors.push('Current location is required');
      if (!d.qualification) errors.push('Please choose your educational qualification');
      if (!d.college) errors.push('College / university is required');
      if (!d.graduationYear) errors.push('Please choose your year of graduation');
      if (!areas.length) errors.push('Please choose at least one area of interest');
      if (!d.motivation) errors.push('Please tell us why you are interested in this opportunity');
      if (!d.availableFrom) errors.push('Please choose when you can join');
      if (!d.duration) errors.push('Please choose a preferred internship duration');
      if (d.linkedin && !LINKEDIN_RE.test(d.linkedin)) errors.push('LinkedIn must be a linkedin.com profile URL');
      if (!fileName) errors.push('Please upload your resume / CV (PDF)');
      if (!d.declaration) errors.push('Please accept the declaration');

      if (errors.length) {
        removeResume(fileName);
        return res.status(400).json({ error: errors[0], errors });
      }

      try {
        const { rows } = await pool.query(
          `INSERT INTO social_eoi_submissions
             (full_name, email, phone, location, qualification, college, graduation_year, areas,
              experience, motivation, available_from, duration, linkedin, declaration,
              resume_file, resume_original_name)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
           RETURNING id`,
          [
            d.fullName, d.email, d.phone, d.location, d.qualification, d.college, d.graduationYear, areas,
            d.experience, d.motivation, d.availableFrom, d.duration, d.linkedin, d.declaration,
            fileName, clean(req.file.originalname, 255),
          ],
        );
        return res.status(201).json({ ok: true, id: rows[0].id });
      } catch (e) {
        console.error(e);
        removeResume(fileName);
        return res.status(500).json({ error: 'Could not save your submission. Please try again.' });
      }
    });
  });

  app.get('/api/admin/social-eoi', requireAdmin, async (_req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT id, full_name, email, phone, location, qualification, college, graduation_year, areas,
                experience, motivation, to_char(available_from, 'YYYY-MM-DD') AS available_from,
                duration, linkedin, declaration, resume_original_name,
                (resume_file IS NOT NULL) AS has_resume, created_at
         FROM social_eoi_submissions
         ORDER BY created_at DESC`,
      );
      return res.json(rows);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load submissions' });
    }
  });

  app.get('/api/admin/social-eoi/:id/resume', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'SELECT resume_file, resume_original_name, full_name FROM social_eoi_submissions WHERE id = $1',
        [id],
      );
      const row = rows[0];
      if (!row?.resume_file) return res.status(404).json({ error: 'CV not found' });
      const full = path.join(resumesDir, path.basename(row.resume_file));
      if (!full.startsWith(resumesDir) || !fs.existsSync(full)) {
        return res.status(404).json({ error: 'CV file missing' });
      }
      const downloadName = row.resume_original_name || `${row.full_name || 'cv'}.pdf`;
      res.setHeader('Content-Type', 'application/pdf');
      return res.download(full, downloadName);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load CV' });
    }
  });

  app.delete('/api/admin/social-eoi/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'DELETE FROM social_eoi_submissions WHERE id = $1 RETURNING resume_file',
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
