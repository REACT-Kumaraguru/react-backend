import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, Compass, Rocket, Search } from 'lucide-react';
import { submitSocialEoi } from '../api/socialEoiApi';
import {
  QUALIFICATIONS,
  AREAS,
  DURATIONS,
  DECLARATION,
  ENGAGEMENT,
  WHO_CAN_APPLY,
  LOOKING_FOR,
  DETAILS,
  graduationYearOptions,
} from '../data/socialEoiForm';

const TITLE = 'Expression of Interest | Social Work & Project Management';
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const LINKEDIN_REGEX = /linkedin\.com\/(in|pub)\//i;
const MAX_RESUME_MB = 5;
const ACCENT = '#0f766e';

const ENGAGEMENT_ICONS = [ClipboardList, Search, Compass, Rocket];

const inputBase = 'w-full border p-3 rounded-lg outline-none focus:ring-2 transition-all bg-white';
const inputClass = (hasError) =>
  `${inputBase} ${hasError ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:ring-[#0f766e]'}`;

const EMPTY = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  qualification: '',
  college: '',
  graduationYear: '',
  experience: '',
  motivation: '',
  availableFrom: '',
  duration: '',
  linkedin: '',
  website: '',
};

function Field({ id, label, required, hint, error, full, children }) {
  return (
    <div className={full ? 'md:col-span-2' : ''} data-has-error={!!error}>
      <label htmlFor={id} className="block text-sm font-bold text-gray-700 mb-1">
        {label}{' '}
        {required ? <span className="text-red-500">*</span> : <span className="text-gray-400 font-normal">(optional)</span>}
      </label>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {children}
      {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
    </div>
  );
}

function Intro() {
  return (
    <div className="w-full max-w-5xl mb-14">
      <section
        className="relative overflow-hidden rounded-3xl text-white px-6 py-12 md:px-14 md:py-16"
        style={{ background: 'linear-gradient(135deg, #0b3b36 0%, #0f766e 60%, #14937f 100%)' }}
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/5" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Career opportunity · Internship / early career engagement
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]">
            Social Work &amp; Project Management
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-semibold text-emerald-100">
            Be part of projects that create meaningful social impact!
          </p>
          <p className="mt-5 text-lg text-emerald-50/90 leading-relaxed">
            Are you a social work graduate interested in research, project planning and implementation? We invite
            young graduates and emerging professionals to gain hands-on experience in designing, coordinating and
            managing impactful social projects.
          </p>
          <p className="mt-3 text-emerald-50/80 leading-relaxed">
            This opportunity offers practical exposure to project-based work, professional learning and the
            opportunity to translate ideas into meaningful action.
          </p>
          <a
            href="#apply"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="mt-8 inline-flex items-center gap-2 bg-white text-[#0b3b36] font-bold px-6 py-3 rounded-full shadow-lg shadow-black/10 hover:bg-emerald-50 transition-colors"
          >
            Submit your interest <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Areas of engagement</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT.map((a, i) => {
            const Icon = ENGAGEMENT_ICONS[i];
            return (
              <article key={a.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f766e]/10 text-[#0f766e]">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{a.title}</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{a.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Who can apply?</h2>
          <ul className="mt-5 space-y-3">
            {WHO_CAN_APPLY.map((t) => (
              <li key={t} className="flex gap-3 text-gray-700 leading-relaxed">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#0f766e]" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Opportunity details</h2>
          <dl className="mt-5 divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white shadow-sm">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex gap-4 px-5 py-3">
                <dt className="w-40 shrink-0 text-sm font-semibold text-gray-500">{k}</dt>
                <dd className="text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Who are we looking for?</h2>
        <p className="mt-3 text-gray-600">Individuals who are:</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {LOOKING_FOR.map((t) => (
            <li key={t} className="flex gap-3 text-gray-700 leading-relaxed">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#0f766e]" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-gray-700 font-medium">
          This is an opportunity to learn by doing, take ownership and contribute to real-world social projects.
        </p>
      </section>
    </div>
  );
}

export default function SocialWorkEoi() {
  const [form, setForm] = useState(EMPTY);
  const [areas, setAreas] = useState([]);
  const [resume, setResume] = useState(null);
  const [declaration, setDeclaration] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const years = useMemo(() => graduationYearOptions(), []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${TITLE} – RIACT`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const errors = useMemo(() => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!EMAIL_REGEX.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid contact number';
    if (!form.location.trim()) e.location = 'Current location is required';
    if (!form.qualification) e.qualification = 'Please choose one';
    if (!form.college.trim()) e.college = 'College / university is required';
    if (!form.graduationYear) e.graduationYear = 'Please choose one';
    if (!areas.length) e.areas = 'Please tick at least one';
    if (!form.motivation.trim()) e.motivation = 'This is required';
    if (!form.availableFrom) e.availableFrom = 'Please choose a date';
    if (!form.duration) e.duration = 'Please choose one';
    if (!resume) e.resume = 'Please upload your resume / CV';
    if (form.linkedin.trim() && !LINKEDIN_REGEX.test(form.linkedin)) {
      e.linkedin = 'Enter a LinkedIn profile URL (e.g. linkedin.com/in/your-profile)';
    }
    if (!declaration) e.declaration = 'Please tick to confirm';
    return e;
  }, [form, areas, resume, declaration]);

  const err = (key) => (showErrors ? errors[key] : '');

  const bind = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e) => setForm((prev) => ({ ...prev, [name]: e.target.value })),
    className: inputClass(!!err(name)),
  });

  const toggleArea = (a) => setAreas((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setResume(null);
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf || file.size > MAX_RESUME_MB * 1024 * 1024) {
      e.target.value = '';
      setResume(null);
      alert(isPdf ? `CV is too large. Please upload a PDF under ${MAX_RESUME_MB} MB.` : 'Please upload your CV as a PDF file.');
      return;
    }
    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setServerError('');
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => {
        document.querySelector('[data-has-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v.trim()));
    fd.append('areas', JSON.stringify(areas));
    fd.append('declaration', declaration ? 'yes' : 'no');
    fd.append('resume', resume);

    setLoading(true);
    try {
      await submitSocialEoi(fd);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (ex) {
      setServerError(ex.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-28 pb-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-lg text-center">
          <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-[#0f766e]/10 flex items-center justify-center text-3xl text-[#0f766e]">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Thank you, {form.fullName.split(' ')[0]}!</h2>
          <p className="text-gray-600 mt-3">
            We've received your Expression of Interest for Social Project Management. Our team will reach out to you
            at <span className="font-semibold">{form.email}</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-28 pb-16 md:px-8 font-sans">
      <Intro />

      <div id="apply" className="w-full max-w-3xl scroll-mt-24">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Let's create impact together!</h2>
          <p className="mt-2 font-semibold" style={{ color: ACCENT }}>
            Think Social. Work Innovative. Create Impact.
          </p>
          <p className="text-gray-600 mt-3 leading-relaxed">
            Submit your Expression of Interest and take the first step towards an exciting journey in Social Project
            Management.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <Field id="fullName" label="Full name" required error={err('fullName')}>
            <input {...bind('fullName')} autoComplete="name" />
          </Field>
          <Field id="email" label="Email address" required error={err('email')}>
            <input {...bind('email')} type="email" autoComplete="email" />
          </Field>
          <Field id="phone" label="Contact number" required error={err('phone')}>
            <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" />
          </Field>
          <Field id="location" label="Current location" required error={err('location')}>
            <input {...bind('location')} autoComplete="address-level2" placeholder="City, State" />
          </Field>
          <Field id="qualification" label="Educational qualification" required error={err('qualification')}>
            <select {...bind('qualification')}>
              <option value="">Select…</option>
              {QUALIFICATIONS.map((q) => (
                <option key={q}>{q}</option>
              ))}
            </select>
          </Field>
          <Field id="graduationYear" label="Year of graduation" required error={err('graduationYear')}>
            <select {...bind('graduationYear')}>
              <option value="">Select…</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </Field>
          <Field id="college" label="College / University" required full error={err('college')}>
            <input {...bind('college')} />
          </Field>

          <div className="md:col-span-2" data-has-error={!!err('areas')}>
            <p className="block text-sm font-bold text-gray-700 mb-1">
              Area of interest <span className="text-red-500">*</span>
            </p>
            <p className="text-xs text-gray-500 mb-2">Tick all that apply.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AREAS.map((a) => {
                const checked = areas.includes(a);
                return (
                  <label
                    key={a}
                    className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 cursor-pointer transition-all text-sm ${
                      checked
                        ? 'border-[#0f766e] bg-[#0f766e]/5'
                        : err('areas')
                          ? 'border-red-400 bg-red-50'
                          : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input type="checkbox" checked={checked} onChange={() => toggleArea(a)} className="accent-[#0f766e]" />
                    <span className="text-gray-800">{a}</span>
                  </label>
                );
              })}
            </div>
            {err('areas') && <p className="text-red-500 text-xs mt-1 font-medium">{err('areas')}</p>}
          </div>

          <Field id="experience" label="Relevant experience (if any)" full hint="Fieldwork, internships, volunteering, research projects…">
            <textarea {...bind('experience')} rows={4} maxLength={3000} />
          </Field>
          <Field id="motivation" label="Why are you interested in this opportunity?" required full error={err('motivation')}>
            <textarea {...bind('motivation')} rows={4} maxLength={3000} />
          </Field>
          <Field id="availableFrom" label="Availability to join" required error={err('availableFrom')}>
            <input {...bind('availableFrom')} type="date" />
          </Field>
          <Field id="duration" label="Preferred internship duration" required error={err('duration')}>
            <select {...bind('duration')}>
              <option value="">Select…</option>
              {DURATIONS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </Field>
          <Field id="resume" label="Upload resume / CV" required full hint={`PDF only, up to ${MAX_RESUME_MB} MB.`} error={err('resume')}>
            <input
              id="resume"
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFile}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#0f766e] file:text-white cursor-pointer"
            />
            {resume && <p className="text-xs text-green-700 mt-2 font-bold">✓ {resume.name} attached</p>}
          </Field>
          <Field id="linkedin" label="LinkedIn profile" full error={err('linkedin')}>
            <input {...bind('linkedin')} type="url" placeholder="https://www.linkedin.com/in/your-profile" />
          </Field>

          <div className="md:col-span-2" data-has-error={!!err('declaration')}>
            <p className="block text-sm font-bold text-gray-700 mb-2">Declaration</p>
            <label
              className={`flex items-start gap-3 border rounded-lg p-4 cursor-pointer ${
                err('declaration')
                  ? 'border-red-400 bg-red-50'
                  : declaration
                    ? 'border-[#0f766e] bg-[#0f766e]/5'
                    : 'border-gray-200'
              }`}
            >
              <input
                type="checkbox"
                checked={declaration}
                onChange={(e) => setDeclaration(e.target.checked)}
                className="mt-0.5 accent-[#0f766e]"
              />
              <span className="text-sm text-gray-800">
                {DECLARATION} <span className="text-red-500">*</span>
              </span>
            </label>
            {err('declaration') && <p className="text-red-500 text-xs mt-1 font-medium">{err('declaration')}</p>}
          </div>

          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="md:col-span-2 space-y-3">
            {serverError && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{serverError}</p>
            )}
            {showErrors && Object.keys(errors).length > 0 && (
              <p className="text-sm text-red-600 text-center">Please fix the highlighted fields above.</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0f766e] hover:bg-[#0d5f59] disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition-colors"
            >
              {loading ? 'Submitting…' : 'Submit Expression of Interest'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
