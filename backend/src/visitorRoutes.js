/**
 * Aquabyte exhibition visitor form (/aquabyte-connect), used at the booth during events
 * such as Prototypes for Humanity. Public POST; admin list / delete.
 *
 * Options mirror frontend/src/data/aquabyteVisitorForm.js — keep strings in sync.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const CONNECT_OPTIONS = ['Yes, please reach out', 'Maybe later, keep me posted', 'No, just visiting'];
const INTEREST_OPTIONS = [
  'Pilot on a farm',
  'Partnership or collaboration',
  'Investment or funding',
  'Research',
  'Media or press',
  'Just curious',
];
const DEFAULT_EVENT = 'Prototypes for Humanity';

function requireAdmin(req, res, next) {
  if (req.session?.admin === true) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

function clean(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}

export function registerVisitorRoutes(app, pool) {
  app.post('/api/visitors', async (req, res) => {
    const b = req.body || {};

    // Honeypot: real users never fill the hidden "website" field.
    if (clean(b.website)) return res.json({ ok: true });

    const v = {
      name: clean(b.name, 200),
      company: clean(b.company, 300),
      designation: clean(b.designation, 200),
      email: clean(b.email, 255).toLowerCase(),
      phone: clean(b.phone, 30),
      connect: CONNECT_OPTIONS.includes(b.connect) ? b.connect : '',
      interests: Array.isArray(b.interests) ? INTEREST_OPTIONS.filter((o) => b.interests.includes(o)) : [],
      note: clean(b.note, 1000),
      event: clean(b.event, 200) || DEFAULT_EVENT,
      consent: b.consent === true,
    };

    const errors = [];
    if (!v.name) errors.push('Name is required');
    if (!v.company) errors.push('Company / organisation is required');
    if (!v.email && !v.phone) errors.push('Please share an email or phone number');
    if (v.email && !EMAIL_RE.test(v.email)) errors.push('Enter a valid email address');
    if (v.phone && v.phone.replace(/\D/g, '').length < 7) errors.push('Enter a valid phone number');
    if (!v.connect) errors.push('Please tell us if you would like to connect');
    if (!v.consent) errors.push('Please agree to us storing your details');
    if (errors.length) return res.status(400).json({ error: errors[0], errors });

    try {
      const { rows } = await pool.query(
        `INSERT INTO event_visitors
           (name, company, designation, email, phone, connect, interests, note, event, consent)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING id`,
        [v.name, v.company, v.designation, v.email, v.phone, v.connect, v.interests, v.note, v.event, v.consent],
      );
      return res.status(201).json({ ok: true, id: rows[0].id });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not save your details. Please try again.' });
    }
  });

  app.get('/api/admin/visitors', requireAdmin, async (_req, res) => {
    try {
      const { rows } = await pool.query('SELECT * FROM event_visitors ORDER BY created_at DESC');
      return res.json(rows);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not load visitors' });
    }
  });

  app.delete('/api/admin/visitors/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    try {
      const { rowCount } = await pool.query('DELETE FROM event_visitors WHERE id = $1', [id]);
      if (!rowCount) return res.status(404).json({ error: 'Not found' });
      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'Could not delete visitor' });
    }
  });
}
