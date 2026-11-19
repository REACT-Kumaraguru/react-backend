import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Droplets, Route, Sprout } from 'lucide-react';
import { submitVisitor } from '../api/visitorApi';
import {
  EVENT_NAME,
  ABOUT,
  CONNECT_OPTIONS,
  INTEREST_OPTIONS,
  CONSENT_TEXT,
} from '../data/aquabyteVisitorForm';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const RESET_AFTER_SECONDS = 12;

const EMPTY = {
  name: '',
  company: '',
  designation: '',
  email: '',
  phone: '',
  connect: '',
  interests: [],
  note: '',
  consent: false,
  website: '',
};

const FEATURE_ICONS = { route: Route, feed: Sprout, water: Droplets };

const inputBase = 'w-full border p-3 rounded-lg outline-none focus:ring-2 transition-all text-base';
const inputClass = (hasError) =>
  `${inputBase} ${hasError ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:ring-[#168795]'}`;

function Field({ label, required, hint, error, children }) {
  return (
    <div data-has-error={!!error}>
      <p className="block text-sm font-bold text-gray-700 mb-1">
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
      className={`flex items-center gap-2 border rounded-lg px-3 py-3 cursor-pointer transition-all text-sm ${
        checked
          ? 'border-[#168795] bg-[#168795]/5'
          : hasError
            ? 'border-red-400 bg-red-50'
            : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="accent-[#168795]" />
      <span className="text-gray-800">{label}</span>
    </label>
  );
}

function About() {
  return (
    <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-[#168795]">What is Aquabyte?</p>
      <p className="mt-3 text-gray-700 leading-relaxed">{ABOUT.body}</p>
      <ul className="mt-6 space-y-5">
        {ABOUT.features.map((f) => {
          const Icon = FEATURE_ICONS[f.icon];
          return (
            <li key={f.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#168795]/10 text-[#168795]">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-bold text-gray-900">{f.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{f.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default function AquabyteConnect() {
  const [form, setForm] = useState(EMPTY);
  const [showErrors, setShowErrors] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Aquabyte at ${EVENT_NAME}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const reset = () => {
    setForm(EMPTY);
    setShowErrors(false);
    setServerError('');
    setSubmittedName('');
    setCountdown(0);
    window.scrollTo({ top: 0 });
  };

  // Booth tablet: return to a blank form on its own so the next visitor can start.
  useEffect(() => {
    if (!submittedName) return undefined;
    if (countdown <= 0) {
      reset();
      return undefined;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [submittedName, countdown]);

  const errors = useMemo(() => {
    const e = {};
    const email = form.email.trim();
    const phone = form.phone.trim();
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.company.trim()) e.company = 'Please enter your company or organisation';
    if (!email && !phone) e.contact = 'Please share an email or a phone number';
    if (email && !EMAIL_REGEX.test(email)) e.email = 'Enter a valid email address';
    if (phone && phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number';
    if (!form.connect) e.connect = 'Please choose one';
    if (!form.consent) e.consent = 'Please tick to agree';
    return e;
  }, [form]);

  const err = (key) => (showErrors ? errors[key] : '');
  const setField = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const toggleInterest = (option) =>
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(option)
        ? prev.interests.filter((o) => o !== option)
        : [...prev.interests, option],
    }));

  const wantsContact = form.connect && form.connect !== CONNECT_OPTIONS[2];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setServerError('');
    if (Object.keys(errors).length) {
      document.querySelector('[data-has-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);
    try {
      await submitVisitor({
        name: form.name.trim(),
        company: form.company.trim(),
        designation: form.designation.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        connect: form.connect,
        interests: wantsContact ? form.interests : [],
        note: form.note.trim(),
        consent: form.consent,
        event: EVENT_NAME,
        website: form.website,
      });
      setSubmittedName(form.name.trim().split(' ')[0]);
      setCountdown(RESET_AFTER_SECONDS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (ex) {
      setServerError(ex.message);
    } finally {
      setLoading(false);
    }
  };

  if (submittedName) {
    return (
      <div className="min-h-screen bg-[#eef7f8] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-lg w-full text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#168795]" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Thank you, {submittedName}!</h1>
          <p className="text-gray-600 mt-3 leading-relaxed">
            {form.connect === CONNECT_OPTIONS[0]
              ? 'Thanks for stopping by. The Aquabyte team will be in touch soon.'
              : 'Thanks for stopping by the Aquabyte booth. Enjoy the rest of the event.'}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 w-full bg-[#168795] hover:bg-[#126f7a] text-white font-bold py-3.5 rounded-lg transition-colors"
          >
            Next visitor
          </button>
          <p className="mt-3 text-xs text-gray-400">The form resets in {countdown}s</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eef7f8] font-sans">
      <header
        className="text-white px-4 pt-10 pb-24 md:pt-14 md:pb-28"
        style={{ background: 'linear-gradient(135deg, #0c4a52 0%, #168795 65%, #2aae8a 100%)' }}
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100">{ABOUT.eyebrow}</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">{ABOUT.title}</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-cyan-50/90 leading-relaxed">{ABOUT.lead}</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 -mt-16 pb-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900">Stay in touch</h2>
            <p className="text-sm text-gray-500 mt-1">Takes about a minute.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Name" required error={err('name')}>
              <input name="name" value={form.name} onChange={setField} autoComplete="name" className={inputClass(!!err('name'))} />
            </Field>
            <Field label="Company / organisation" required error={err('company')}>
              <input name="company" value={form.company} onChange={setField} autoComplete="organization" className={inputClass(!!err('company'))} />
            </Field>
            <Field label="Role / designation" error="">
              <input name="designation" value={form.designation} onChange={setField} autoComplete="organization-title" className={inputClass(false)} />
            </Field>
            <div className="hidden md:block" aria-hidden />
            <Field label="Email" hint="Email or phone, at least one" error={err('email')}>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={setField}
                autoComplete="email"
                className={inputClass(!!(err('email') || err('contact')))}
              />
            </Field>
            <Field label="Phone / WhatsApp" hint="Include country code" error={err('phone')}>
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={setField}
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className={inputClass(!!(err('phone') || err('contact')))}
              />
            </Field>
          </div>
          {err('contact') && (
            <p data-has-error="true" className="-mt-3 text-red-500 text-xs font-medium">{err('contact')}</p>
          )}

          <Field label="Would you like to connect with the Aquabyte team?" required error={err('connect')}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CONNECT_OPTIONS.map((opt) => (
                <OptionPill
                  key={opt}
                  type="radio"
                  name="connect"
                  label={opt}
                  hasError={!!err('connect')}
                  checked={form.connect === opt}
                  onChange={() => setForm((prev) => ({ ...prev, connect: opt }))}
                />
              ))}
            </div>
          </Field>

          {wantsContact && (
            <Field label="What are you interested in?" hint="Tick any that apply" error="">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {INTEREST_OPTIONS.map((opt) => (
                  <OptionPill
                    key={opt}
                    type="checkbox"
                    name="interests"
                    label={opt}
                    checked={form.interests.includes(opt)}
                    onChange={() => toggleInterest(opt)}
                  />
                ))}
              </div>
            </Field>
          )}

          <Field label="Anything you'd like to tell us?" error="">
            <textarea name="note" rows={3} value={form.note} onChange={setField} className={inputClass(false)} />
          </Field>

          <div data-has-error={!!err('consent')}>
            <label
              className={`flex items-start gap-3 border rounded-lg p-4 cursor-pointer ${
                err('consent') ? 'border-red-400 bg-red-50' : form.consent ? 'border-[#168795] bg-[#168795]/5' : 'border-gray-200'
              }`}
            >
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm((prev) => ({ ...prev, consent: e.target.checked }))}
                className="mt-0.5 accent-[#168795]"
              />
              <span className="text-sm text-gray-800">
                {CONSENT_TEXT} <span className="text-red-500">*</span>
              </span>
            </label>
            {err('consent') && <p className="text-red-500 text-xs mt-1 font-medium">{err('consent')}</p>}
          </div>

          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={setField}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {serverError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#168795] hover:bg-[#126f7a] disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition-colors"
          >
            {loading ? 'Submitting…' : 'Submit'}
          </button>
        </form>

        <About />
      </main>
    </div>
  );
}
