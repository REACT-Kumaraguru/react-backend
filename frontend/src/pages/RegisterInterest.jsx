import { useEffect, useMemo, useState } from 'react';
import { submitInterest } from '../api/interestApi';

// Edit these two lines to change what the form is about.
const FORM_TITLE = 'Register Your Interest – REACT';
const FORM_INTRO =
  'Interested in what we do? Share your details and resume, and our team will get in touch with you.';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const LINKEDIN_REGEX = /linkedin\.com\/(in|pub|school|company)\//i;
const MAX_RESUME_MB = 5;
const INTEREST_ROLES = ['Volunteer', 'Senior Volunteer', 'Mentor'];

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  linkedin: '',
  affiliation: '',
  isStudent: '',
  interestRole: '',
  website: '', // honeypot
};

function Field({ label, hint, error, children }) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {children}
      {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
    </div>
  );
}

export default function RegisterInterest() {
  const [form, setForm] = useState(EMPTY);
  const [resume, setResume] = useState(null);
  const [showErrors, setShowErrors] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = FORM_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid phone number';
    if (!EMAIL_REGEX.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (!LINKEDIN_REGEX.test(form.linkedin.trim()))
      e.linkedin = 'Enter your LinkedIn profile URL (e.g. linkedin.com/in/your-profile)';
    if (!form.affiliation.trim()) e.affiliation = 'Affiliation is required';
    if (!form.isStudent) e.isStudent = 'Please choose one';
    if (!form.interestRole) e.interestRole = 'Please choose one';
    if (!resume) e.resume = 'Please upload your resume (PDF)';
    return e;
  }, [form, resume]);

  const inputClass = (key) =>
    `w-full border p-3 rounded-lg outline-none focus:ring-2 transition-all ${
      showErrors && errors[key]
        ? 'border-red-400 bg-red-50 focus:ring-red-200'
        : 'border-gray-200 focus:ring-[#0f766e]'
    }`;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setResume(null);
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      e.target.value = '';
      setResume(null);
      alert('Please upload your resume as a PDF file.');
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      e.target.value = '';
      setResume(null);
      alert(`Resume is too large. Please upload a PDF under ${MAX_RESUME_MB} MB.`);
      return;
    }
    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setServerError('');
    if (Object.keys(errors).length) return;

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v.trim()));
    fd.append('resume', resume);

    setLoading(true);
    try {
      await submitInterest(fd);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-lg text-center">
          <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-[#0f766e]/10 flex items-center justify-center text-3xl text-[#0f766e]">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Thank you, {form.name.split(' ')[0]}!</h2>
          <p className="text-gray-600 mt-3">
            We've received your details. Our team will reach out to you at{' '}
            <span className="font-semibold">{form.email}</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8 font-sans">
      <div className="h-20 w-full" />

      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{FORM_TITLE}</h1>
          <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">{FORM_INTRO}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white w-full rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Full Name" error={showErrors && errors.name}>
              <input name="name" value={form.name} onChange={handleChange} autoComplete="name" className={inputClass('name')} />
            </Field>

            <Field label="Phone Number" error={showErrors && errors.phone}>
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className={inputClass('phone')}
              />
            </Field>

            <Field label="Email ID" error={showErrors && errors.email}>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                className={inputClass('email')}
              />
            </Field>

            <Field label="LinkedIn Profile" error={showErrors && errors.linkedin}>
              <input
                name="linkedin"
                type="url"
                value={form.linkedin}
                onChange={handleChange}
                placeholder="https://www.linkedin.com/in/your-profile"
                className={inputClass('linkedin')}
              />
            </Field>

            <div className="md:col-span-2">
              <Field
                label="Affiliation"
                hint="Your college, university, company or organisation"
                error={showErrors && errors.affiliation}
              >
                <input
                  name="affiliation"
                  value={form.affiliation}
                  onChange={handleChange}
                  autoComplete="organization"
                  className={inputClass('affiliation')}
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="Are you currently a student?" error={showErrors && errors.isStudent}>
                <div className="flex gap-3">
                  {[
                    ['yes', 'Yes, I am a student'],
                    ['no', 'No'],
                  ].map(([value, text]) => (
                    <label
                      key={value}
                      className={`flex-1 flex items-center gap-2 border rounded-lg p-3 cursor-pointer transition-all ${
                        form.isStudent === value
                          ? 'border-[#0f766e] bg-[#0f766e]/5'
                          : showErrors && errors.isStudent
                            ? 'border-red-400 bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="isStudent"
                        value={value}
                        checked={form.isStudent === value}
                        onChange={handleChange}
                        className="accent-[#0f766e]"
                      />
                      <span className="text-sm text-gray-800">{text}</span>
                    </label>
                  ))}
                </div>
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="How would you like to be involved?" error={showErrors && errors.interestRole}>
                <div className="flex flex-col sm:flex-row gap-3">
                  {INTEREST_ROLES.map((role) => (
                    <label
                      key={role}
                      className={`flex-1 flex items-center gap-2 border rounded-lg p-3 cursor-pointer transition-all ${
                        form.interestRole === role
                          ? 'border-[#0f766e] bg-[#0f766e]/5'
                          : showErrors && errors.interestRole
                            ? 'border-red-400 bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="interestRole"
                        value={role}
                        checked={form.interestRole === role}
                        onChange={handleChange}
                        className="accent-[#0f766e]"
                      />
                      <span className="text-sm text-gray-800">{role}</span>
                    </label>
                  ))}
                </div>
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field
                label="Upload Resume"
                hint={`PDF only, up to ${MAX_RESUME_MB} MB`}
                error={showErrors && errors.resume}
              >
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFile}
                  className={`w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#0f766e] file:text-white cursor-pointer ${
                    showErrors && errors.resume ? 'ring-2 ring-red-200 rounded-lg' : ''
                  }`}
                />
                {resume && <p className="text-xs text-green-700 mt-2 font-bold">✓ {resume.name} attached</p>}
              </Field>
            </div>
          </div>

          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {serverError && (
            <p className="mt-6 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full bg-[#0f766e] hover:bg-[#0d5f59] disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition-colors"
          >
            {loading ? 'Submitting…' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}
