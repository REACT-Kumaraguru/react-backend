import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Briefcase, CalendarDays, Clock, GraduationCap, MapPin, Users } from 'lucide-react';
import { submitInterest } from '../api/interestApi';
import {
  FORM_TITLE,
  INTRO,
  CONSENT_TEXT,
  APPLICANT_TYPES,
  SECTIONS,
  COMMON_SECTION,
} from '../data/nilgiriInterestForm';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const LINKEDIN_REGEX = /linkedin\.com\/(in|pub|school|company)\//i;
const MAX_RESUME_MB = 5;

const ACCENT = '#0f766e';

const inputBase = 'w-full border p-3 rounded-lg outline-none focus:ring-2 transition-all';
const inputClass = (hasError) =>
  `${inputBase} ${hasError ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:ring-[#0f766e]'}`;

function Field({ number, label, required, hint, error, children }) {
  return (
    <div>
      <p className="block text-sm font-bold text-gray-700 mb-1">
        {number ? <span className="text-gray-400 mr-1">{number}.</span> : null}
        {label} {required ? <span className="text-red-500">*</span> : <span className="text-gray-400 font-normal">(optional)</span>}
      </p>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {children}
      {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
    </div>
  );
}

function OptionPill({ type, name, checked, onChange, label, hasError }) {
  return (
    <label
      className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 cursor-pointer transition-all text-sm ${
        checked
          ? 'border-[#0f766e] bg-[#0f766e]/5'
          : hasError
            ? 'border-red-400 bg-red-50'
            : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="accent-[#0f766e]" />
      <span className="text-gray-800">{label}</span>
    </label>
  );
}

function Section({ step, title, children }) {
  return (
    <section className="bg-white w-full rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: ACCENT }}>
        Section {step}
      </p>
      <h2 className="text-xl font-bold text-gray-900 mt-1 mb-6">{title}</h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

const ROLE_ICONS = {
  student_volunteer: GraduationCap,
  paid_intern: Briefcase,
  senior_mentor: Users,
};
const FACT_ICONS = { where: MapPin, dates: CalendarDays, deadline: Clock };

/** Layered hill silhouettes for the hero. */
function Hills() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 w-full h-28 md:h-40"
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 120 C120 70 200 90 300 60 C400 30 470 80 560 70 C660 58 720 20 820 40 C920 60 980 30 1080 50 C1140 62 1180 55 1200 50 V200 H0 Z"
        fill="#ffffff"
        opacity="0.06"
      />
      <path
        d="M0 150 C100 120 180 140 280 110 C380 80 460 130 560 115 C660 100 740 70 840 95 C940 120 1020 90 1120 105 C1160 111 1185 108 1200 105 V200 H0 Z"
        fill="#ffffff"
        opacity="0.08"
      />
      <path
        d="M0 175 C140 155 240 170 360 152 C480 134 560 165 680 158 C800 151 900 135 1010 150 C1100 162 1160 158 1200 155 V200 H0 Z"
        fill="#ffffff"
        opacity="0.1"
      />
    </svg>
  );
}

function Intro({ onPickRole }) {
  return (
    <div className="w-full max-w-5xl mb-16">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl text-white px-6 pt-12 pb-32 md:px-14 md:pt-16 md:pb-44"
        style={{ background: 'linear-gradient(135deg, #0b3b36 0%, #0f766e 60%, #14937f 100%)' }}
      >
        <div
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/5"
          aria-hidden="true"
        />
        <div className="relative max-w-3xl">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            {INTRO.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            {FORM_TITLE}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-emerald-50/90 leading-relaxed">{INTRO.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#apply"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-2 bg-white text-[#0b3b36] font-bold px-6 py-3 rounded-full shadow-lg shadow-black/10 hover:bg-emerald-50 transition-colors"
            >
              Apply now <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-2.5 text-sm">
              <Clock className="h-4 w-4 text-emerald-200" aria-hidden />
              Last date to apply: <strong>{INTRO.deadline}</strong>
            </span>
          </div>
        </div>
        <Hills />
      </section>

      {/* How it works */}
      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{INTRO.stepsTitle}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {INTRO.steps.map((s, i) => (
            <li key={s} className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ background: ACCENT }}
              >
                {i + 1}
              </span>
              <p className="mt-4 text-gray-700 leading-relaxed">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Roles */}
      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Who we’re looking for</h2>
        <p className="mt-3 text-gray-600 text-lg leading-relaxed max-w-3xl">{INTRO.rolesIntro}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {INTRO.roles.map((r) => {
            const Icon = ROLE_ICONS[r.applicantType];
            return (
              <article
                key={r.title}
                className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm p-6 transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#0f766e]/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f766e]/10 text-[#0f766e]">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider" style={{ color: ACCENT }}>
                  {r.tag}
                </p>
                <h3 className="text-xl font-bold text-gray-900 mt-1">{r.title}</h3>
                <p className="text-gray-600 mt-3 leading-relaxed flex-1">{r.text}</p>
                <button
                  type="button"
                  onClick={() => onPickRole(r.applicantType)}
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#0f766e] group-hover:gap-2.5 transition-all"
                >
                  {r.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Key facts */}
      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-3">
        {INTRO.facts.map((f) => {
          const Icon = FACT_ICONS[f.icon];
          return (
            <div key={f.label} className="flex gap-4 bg-white p-6">
              <Icon className="h-5 w-5 shrink-0 mt-0.5 text-[#0f766e]" aria-hidden />
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-gray-500">{f.label}</dt>
                <dd className="mt-1 text-gray-900 leading-relaxed">{f.value}</dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function questionError(q, answers, resume) {
  const v = answers[q.key];
  if (q.type === 'file') {
    return q.required && !resume ? 'Please upload your CV' : '';
  }
  if (q.type === 'multi') {
    if (q.required && !(v || []).length) return 'Please tick at least one';
  } else if (q.type === 'url') {
    if (v && !LINKEDIN_REGEX.test(v)) return 'Enter a LinkedIn profile URL (e.g. linkedin.com/in/your-profile)';
    if (q.required && !v) return 'This is required';
  } else if (q.required && !String(v || '').trim()) {
    return q.type === 'choice' ? 'Please choose one' : 'This is required';
  }
  if (q.otherKey && [].concat(v || []).includes('Other') && !String(answers[q.otherKey] || '').trim()) {
    return 'Please specify "Other"';
  }
  return '';
}

export default function RegisterInterest() {
  const [base, setBase] = useState({ name: '', phone: '', email: '', city: '', applicantType: '', website: '' });
  const [answers, setAnswers] = useState({});
  const [resume, setResume] = useState(null);
  const [consent, setConsent] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${FORM_TITLE} – RIACT`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const branch = SECTIONS[base.applicantType];
  const questions = useMemo(
    () => [...(branch?.questions || []), ...COMMON_SECTION.questions],
    [branch],
  );

  const errors = useMemo(() => {
    const e = {};
    if (!base.name.trim()) e.name = 'Full name is required';
    if (base.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid phone number';
    if (!EMAIL_REGEX.test(base.email.trim())) e.email = 'Enter a valid email address';
    if (!base.city.trim()) e.city = 'City / district is required';
    if (!base.applicantType) e.applicantType = 'Please choose one';
    for (const q of questions) {
      const msg = questionError(q, answers, resume);
      if (msg) e[q.key] = msg;
    }
    if (!consent) e.consent = 'Please tick to agree';
    return e;
  }, [base, answers, resume, consent, questions]);

  const err = (key) => (showErrors ? errors[key] : '');

  const setBaseField = (e) => setBase((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const setAnswer = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));
  const toggleMulti = (key, option) =>
    setAnswers((prev) => {
      const list = prev[key] || [];
      return { ...prev, [key]: list.includes(option) ? list.filter((o) => o !== option) : [...list, option] };
    });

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
      const first = document.querySelector('[data-has-error="true"]');
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Send only the answers for this person's branch + the common section.
    const picked = {};
    for (const q of questions) {
      if (q.type === 'file') continue;
      picked[q.key] = answers[q.key] ?? (q.type === 'multi' ? [] : '');
      if (q.otherKey) picked[q.otherKey] = answers[q.otherKey] || '';
    }

    const fd = new FormData();
    Object.entries(base).forEach(([k, v]) => fd.append(k, v.trim()));
    fd.append('answers', JSON.stringify(picked));
    fd.append('consent', consent ? 'yes' : 'no');
    if (resume && base.applicantType === 'paid_intern') fd.append('resume', resume);

    setLoading(true);
    try {
      await submitInterest(fd);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (ex) {
      setServerError(ex.message);
    } finally {
      setLoading(false);
    }
  };

  function renderQuestion(q, number) {
    const error = err(q.key);
    const value = answers[q.key];
    let control;

    if (q.type === 'choice' || q.type === 'multi') {
      const isMulti = q.type === 'multi';
      control = (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.options.map((opt) => (
              <OptionPill
                key={opt}
                type={isMulti ? 'checkbox' : 'radio'}
                name={q.key}
                label={opt}
                hasError={!!error}
                checked={isMulti ? (value || []).includes(opt) : value === opt}
                onChange={() => (isMulti ? toggleMulti(q.key, opt) : setAnswer(q.key, opt))}
              />
            ))}
          </div>
          {q.otherKey && [].concat(value || []).includes('Other') && (
            <input
              value={answers[q.otherKey] || ''}
              onChange={(e) => setAnswer(q.otherKey, e.target.value)}
              placeholder="Please specify"
              aria-label={`${q.label}: other`}
              className={`${inputClass(false)} mt-2`}
            />
          )}
        </>
      );
    } else if (q.type === 'textarea') {
      control = (
        <textarea
          rows={3}
          value={value || ''}
          onChange={(e) => setAnswer(q.key, e.target.value)}
          className={inputClass(!!error)}
        />
      );
    } else if (q.type === 'file') {
      control = (
        <>
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleFile}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#0f766e] file:text-white cursor-pointer"
          />
          {resume && <p className="text-xs text-green-700 mt-2 font-bold">✓ {resume.name} attached</p>}
        </>
      );
    } else {
      control = (
        <input
          type={q.type === 'date' ? 'date' : q.type === 'url' ? 'url' : 'text'}
          value={value || ''}
          onChange={(e) => setAnswer(q.key, e.target.value)}
          placeholder={q.placeholder}
          className={inputClass(!!error)}
        />
      );
    }

    return (
      <div key={q.key} data-has-error={!!error}>
        <Field
          number={number}
          label={q.label}
          required={q.required}
          hint={q.hint}
          error={error}
        >
          {control}
        </Field>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-lg text-center">
          <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-[#0f766e]/10 flex items-center justify-center text-3xl text-[#0f766e]">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Thank you, {base.name.split(' ')[0]}!</h2>
          <p className="text-gray-600 mt-3">
            We've received your details for the {FORM_TITLE}. Our team will reach out to you at{' '}
            <span className="font-semibold">{base.email}</span>.
          </p>
        </div>
      </div>
    );
  }

  const branchStart = 6;
  const commonStart = branchStart + (branch?.questions.length || 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8 font-sans">
      <Intro
        onPickRole={(type) => {
          setBase((prev) => ({ ...prev, applicantType: type }));
          document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <div id="apply" className="w-full max-w-3xl scroll-mt-24">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Apply now</h2>
          <p className="text-gray-600 mt-3 leading-relaxed">{INTRO.closing}</p>
          <p className="mt-1 text-sm font-semibold text-gray-500">{INTRO.signoff}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <Section step={1} title="About you">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div data-has-error={!!err('name')}>
                <Field number={1} label="Full name" required error={err('name')}>
                  <input name="name" value={base.name} onChange={setBaseField} autoComplete="name" className={inputClass(!!err('name'))} />
                </Field>
              </div>
              <div data-has-error={!!err('phone')}>
                <Field number={2} label="Phone number (WhatsApp)" required error={err('phone')}>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={base.phone}
                    onChange={setBaseField}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={inputClass(!!err('phone'))}
                  />
                </Field>
              </div>
              <div data-has-error={!!err('email')}>
                <Field number={3} label="Email" required error={err('email')}>
                  <input name="email" type="email" value={base.email} onChange={setBaseField} autoComplete="email" className={inputClass(!!err('email'))} />
                </Field>
              </div>
              <div data-has-error={!!err('city')}>
                <Field number={4} label="City / district you're based in" required error={err('city')}>
                  <input name="city" value={base.city} onChange={setBaseField} autoComplete="address-level2" className={inputClass(!!err('city'))} />
                </Field>
              </div>
            </div>

            <div data-has-error={!!err('applicantType')}>
              <Field number={5} label="I'm applying as" required error={err('applicantType')}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {APPLICANT_TYPES.map((t) => (
                    <OptionPill
                      key={t.value}
                      type="radio"
                      name="applicantType"
                      label={t.label}
                      hasError={!!err('applicantType')}
                      checked={base.applicantType === t.value}
                      onChange={() => setBase((prev) => ({ ...prev, applicantType: t.value }))}
                    />
                  ))}
                </div>
              </Field>
            </div>
          </Section>

          {branch && (
            <>
              <Section step={2} title={branch.title}>
                {branch.questions.map((q, i) => renderQuestion(q, branchStart + i))}
              </Section>

              <Section step={3} title={COMMON_SECTION.title}>
                {COMMON_SECTION.questions.map((q, i) => renderQuestion(q, commonStart + i))}

                <div data-has-error={!!err('consent')}>
                  <label
                    className={`flex items-start gap-3 border rounded-lg p-4 cursor-pointer ${
                      err('consent') ? 'border-red-400 bg-red-50' : consent ? 'border-[#0f766e] bg-[#0f766e]/5' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-[#0f766e]"
                    />
                    <span className="text-sm text-gray-800">
                      {CONSENT_TEXT} <span className="text-red-500">*</span>
                    </span>
                  </label>
                  {err('consent') && <p className="text-red-500 text-xs mt-1 font-medium">{err('consent')}</p>}
                </div>
              </Section>
            </>
          )}

          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <input
            type="text"
            name="website"
            value={base.website}
            onChange={setBaseField}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {serverError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{serverError}</p>
          )}
          {showErrors && Object.keys(errors).length > 0 && (
            <p className="text-sm text-red-600 text-center">Please fix the highlighted questions above.</p>
          )}

          {branch ? (
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0f766e] hover:bg-[#0d5f59] disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition-colors"
            >
              {loading ? 'Submitting…' : 'Submit'}
            </button>
          ) : (
            <p className="text-center text-sm text-gray-500">Choose what you're applying as to see the next questions.</p>
          )}
        </form>
      </div>
    </div>
  );
}
