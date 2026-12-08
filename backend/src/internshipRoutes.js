import path from 'path';
import fs from 'fs';
import multer from 'multer';

/**
 * RIACT internship expression of interest (/internships-ki → frontend/public/riact-internship.html).
 * Public POST (multipart: fields + resume PDF); admin list / CV download / delete.
 * CVs live in uploads/resumes, which index.js blocks from the public /uploads static route.
 *
 * TRACKS mirrors the TRACKS list in frontend/public/riact-internship.html — keep strings in sync.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const PHONE_RE = /^[\d+() .-]+$/;
const URL_RE = /^https?:\/\/\S+\.\S+/i;
const MAX_RESUME_MB = 5;

const UG = 'Undergraduate';
const PG = 'Postgraduate';
const LEVELS = [UG, PG];
const YEARS = ['1st year', '2nd year', '3rd year', '4th year', '5th year'];

const TRACKS = [
  { name: 'Engineering', levels: [UG], items: ['Mechanical', 'Biotechnology', 'Electronics', 'Computer Science',
    'Structural & Environmental', 'Textile Technology', 'Fashion & Apparel'] },
  { name: 'Engineering', levels: [PG], items: ['Mechanical Engineering', 'Structural Engineering', 'Biotechnology',
    'Textile Technology', 'Embedded Systems'] },
  { name: 'Arts, Humanities & Science', levels: [UG, PG], items: ['Development Economics', 'Social Work',
    'Public Policy', 'Statistics / Data Science', 'Psychology', 'Commerce / Accounting'] },
  { name: 'Operations', levels: [UG, PG], items: ['Digital Marketing & Communication', 'Event Management',
    'Program Operations'] },
];

/** Domain values ("Track – Item") open to a level of study. */
function domainsFor(level) {
  return new Set(
    TRACKS.filter((t) => t.levels.includes(level)).flatMap((t) => t.items.map((i) => `${t.name} – ${i}`)),
  );
}

function requireAdmin(req, res, next) {
  if (req.session?.admin === true) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

function clean(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}

function cleanUrl(v) {
  const s = clean(v);
  if (!s) return '';
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
}

export function registerInternshipRoutes(app, pool, { uploadsDir }) {
  const resumesDir = path.join(uploadsDir, 'resumes');
  if (!fs.existsSync(resumesDir)) {
    fs.mkdirSync(resumesDir, { recursive: true });
  }

  const resumeUpload = multer({
    storage: multer.diskStorage({
      destination: (_req, _file, cb) => cb(null, resumesDir),
      filename: (_req, _file, cb) => {
        cb(null, `intern-${Date.now()}-${Math.random().toString(36).slice(2)}.pdf`);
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

  app.post('/api/internship', (req, res) => {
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

      const level = LEVELS.includes(b.level) ? b.level : '';
      const domains = domainsFor(level);
      const v = {
        name: clean(b.name, 200),
        email: clean(b.email, 255).toLowerCase(),
        phone: clean(b.phone, 30),
        level,
        institution: clean(b.institution, 300),
        degree: clean(b.degree, 200),
        yearOfStudy: YEARS.includes(b.yearOfStudy) ? b.yearOfStudy : '',
        domainFirst: domains.has(b.domainFirst) ? b.domainFirst : '',
        domainSecond: domains.has(b.domainSecond) ? b.domainSecond : '',
        motivation: clean(b.motivation, 1200),
        experience: clean(b.experience, 1200),
        availability: clean(b.availability, 200),
        linkedin: cleanUrl(b.linkedin),
        portfolio: cleanUrl(b.portfolio),
        consent: b.consent === 'yes',
      };
      const phoneDigits = v.phone.replace(/\D/g, '').length;

      const errors = [];
      if (!v.name) errors.push('Full name is required');
      if (!EMAIL_RE.test(v.email)) errors.push('Valid email is required');
      if (!PHONE_RE.test(v.phone) || phoneDigits < 10 || phoneDigits > 15) errors.push('Valid phone number is required');
      if (!v.level) errors.push('Please choose undergraduate or postgraduate');
      if (!v.institution) errors.push('College / university is required');
      if (!v.degree) errors.push('Degree and branch are required');
      if (!v.yearOfStudy) errors.push('Please choose your year of study');
      if (!v.domainFirst) errors.push('Please choose a preferred domain');
      if (v.domainSecond && v.domainSecond === v.domainFirst) errors.push('Second choice must differ from the first');
      if (!v.motivation) errors.push('Please tell us why you are interested');
      if (!v.availability) errors.push('Please tell us when you can start and for how long');
      if (v.linkedin && !URL_RE.test(v.linkedin)) errors.push('LinkedIn link is not valid');
      if (v.portfolio && !URL_RE.test(v.portfolio)) errors.push('Portfolio link is not valid');
      if (!fileName) errors.push('Please upload your resume as a PDF');
      if (!v.consent) errors.push('Please confirm your details and consent');

      if (errors.length) {
        removeResume(fileName);
        return res.status(400).json({ error: errors[0], errors });
      }

      try {
        const { rows } = await pool.query(
          `INSERT INTO internship_applications
             (name, email, phone, level, institution, degree, year_of_study, domain_first, domain_second,
              motivation, experience, availability, linkedin, portfolio, resume_file, resume_original_name, consent)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
           RETURNING id`,
          [
            v.name, v.email, v.phone, v.level, v.institution, v.degree, v.yearOfStudy, v.domainFirst,
            v.domainSecond || null, v.motivation, v.experience, v.availability, v.linkedin, v.portfolio,
            fileName, clean(req.file.originalname, 255), v.consent,
          ],
        );
        return res.status(201).json({ ok: true, id: rows[0].id });
      } catch (e) {
        console.error(e);
        removeResume(fileName);
        return res.status(500).json({ error: 'Could not save your application. Please try again.' });
      }
    });
  });

  app.get('/api/admin/internship', requireAdmin, async (_req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT id, name, email, phone, level, institution, degree, year_of_study, domain_first, domain_second,
                motivation, experience, availability, linkedin, portfolio, resume_original_name,
                (resume_file IS NOT NULL) AS has_resume, consent, created_at
         FROM internship_applications
         ORDER BY created_at DESC`,
      );
      return res.json(rows);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load applications' });
    }
  });

  app.get('/api/admin/internship/:id/resume', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'SELECT resume_file, resume_original_name, name FROM internship_applications WHERE id = $1',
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

  app.delete('/api/admin/internship/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rows } = await pool.query(
        'DELETE FROM internship_applications WHERE id = $1 RETURNING resume_file',
        [id],
      );
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      removeResume(rows[0].resume_file);
      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not delete application' });
    }
  });
}
