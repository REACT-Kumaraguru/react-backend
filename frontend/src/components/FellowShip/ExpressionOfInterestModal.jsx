import { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

const PROGRAM_OPTIONS = [
  'Diploma in Social Innovation',
  'Diploma in Social Entrepreneurship',
  'Social Innovation Certification',
  'Field Internship',
];

const HEARD_OPTIONS = [
  'Social Media',
  'Professor / Colleague Recommendation',
  'Website',
  'Other',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  contact: '',
  status: '',
  qualification: '',
  fieldOfStudy: '',
  yearOfStudy: '',
  institution: '',
  jobTitle: '',
  orgName: '',
  yearsExp: '',
  coreSkills: '',
  program: '',
  heardFrom: '',
  heardOther: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidContact(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

// Deployed Apps Script Web App URL — see google-scripts/fellowship-expression-of-interest.gs
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyLGWNKcC6eMY5Qz2yVI9cYHm_aWsq0zvtjZE4vqEZai58KPfjwnyXiphsFvEeMQjA/exec";

function fieldClass(invalid) {
  return `w-full rounded-lg border px-3.5 py-2.5 text-[14.5px] text-gray-900 outline-none transition focus:ring-2 ${
    invalid ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-200 bg-gray-50 focus:ring-gray-300'
  }`;
}

export default function ExpressionOfInterestModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(EMPTY_FORM);
      setErrors({});
      setSubmitted(false);
      setSubmitting(false);
      setSubmitError('');
    }
  }, [open]);

  if (!open) return null;

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: false } : prev));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {
      name: !form.name.trim(),
      email: !EMAIL_REGEX.test(form.email.trim()),
      contact: !isValidContact(form.contact),
      status: !form.status,
      program: !form.program,
      heardFrom: !form.heardFrom,
      heardOther: form.heardFrom === 'Other' && !form.heardOther.trim(),
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    if (!SCRIPT_URL || SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      setSubmitError('Form isn\'t connected yet — the Google Apps Script URL is missing.');
      return;
    }

    setSubmitError('');
    setSubmitting(true);
    try {
      // Google Apps Script web apps reject CORS preflight on JSON (OPTIONS → 405).
      // text/plain avoids preflight; no-cors lets the POST complete (response is not readable).
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/55 backdrop-blur-[2px]"
        aria-label="Close"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center px-8 py-16 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-[#E76758]">
              <Check className="h-6 w-6" strokeWidth={3} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Interest submitted</h2>
            <p className="mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-gray-500">
              Thanks for reaching out to REACT. Our team will review your details and follow up shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="px-6 py-9 md:px-9">
            <h2 className="text-2xl font-bold text-gray-900">Expression of interest</h2>
            <p className="mt-2 text-[14.5px] text-gray-500">
              Tell us a bit about yourself and the program you're drawn to.
            </p>

            {/* About you */}
            <div className="mt-8">
              <p className="mb-4 text-[15px] font-bold text-gray-900">About you</p>
              <div className="mb-4">
                <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">
                  Full name <span className="text-[#E76758]">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Enter your name"
                  className={fieldClass(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-500">Enter your full name.</p>}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">
                    Email <span className="text-[#E76758]">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="Enter your email"
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-500">Enter a valid email address.</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">
                    Contact number <span className="text-[#E76758]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.contact}
                    onChange={(e) => update('contact', e.target.value)}
                    placeholder="Enter your contact number"
                    className={fieldClass(errors.contact)}
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-red-500">Enter a valid contact number (at least 10 digits).</p>
                  )}
                </div>
              </div>
            </div>

            {/* Current status */}
            <div className="mt-8 border-t border-gray-100 pt-8">
              <p className="mb-4 text-[15px] font-bold text-gray-900">Current status</p>
              <div className="flex gap-2.5">
                {['student', 'working'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => update('status', value)}
                    className={`flex-1 rounded-lg border px-3 py-3 text-[14px] font-medium capitalize transition ${
                      form.status === value
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : errors.status
                        ? 'border-red-300 bg-red-50 text-gray-600'
                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
              {errors.status && <p className="mt-1.5 text-xs text-red-500">Select one option.</p>}

              {form.status === 'student' && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Highest qualification</label>
                      <input
                        type="text"
                        value={form.qualification}
                        onChange={(e) => update('qualification', e.target.value)}
                        placeholder="e.g. BBA, M.Sc. "
                        className={fieldClass(false)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Field of study</label>
                      <input
                        type="text"
                        value={form.fieldOfStudy}
                        onChange={(e) => update('fieldOfStudy', e.target.value)}
                        placeholder="e.g. Economics, Computer Science"
                        className={fieldClass(false)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Year of study</label>
                      <input
                        type="text"
                        value={form.yearOfStudy}
                        onChange={(e) => update('yearOfStudy', e.target.value)}
                        placeholder="3rd year"
                        className={fieldClass(false)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Institution name</label>
                      <input
                        type="text"
                        value={form.institution}
                        onChange={(e) => update('institution', e.target.value)}
                        placeholder="University/Institution name"
                        className={fieldClass(false)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {form.status === 'working' && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Current job title</label>
                      <input
                        type="text"
                        value={form.jobTitle}
                        onChange={(e) => update('jobTitle', e.target.value)}
                        placeholder="e.g. Program associate"
                        className={fieldClass(false)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Organization name</label>
                      <input
                        type="text"
                        value={form.orgName}
                        onChange={(e) => update('orgName', e.target.value)}
                        placeholder="Organization name"
                        className={fieldClass(false)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Years of experience</label>
                    <input
                      type="text"
                      value={form.yearsExp}
                      onChange={(e) => update('yearsExp', e.target.value)}
                      placeholder="4"
                      className={fieldClass(false)}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Core skills</label>
                    <textarea
                      rows={3}
                      value={form.coreSkills}
                      onChange={(e) => update('coreSkills', e.target.value)}
                      placeholder="e.g. Project management, community engagement, data analysis"
                      className={fieldClass(false)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Program */}
            <div className="mt-8 border-t border-gray-100 pt-8">
              <p className="mb-4 text-[15px] font-bold text-gray-900">
                Program interested in <span className="text-[#E76758]">*</span>
              </p>
              <div className="flex flex-col gap-2.5">
                {PROGRAM_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 transition ${
                      form.program === option
                        ? 'border-[#E76758] bg-orange-50'
                        : errors.program
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="eoi-program"
                      value={option}
                      checked={form.program === option}
                      onChange={(e) => update('program', e.target.value)}
                      className="accent-[#E76758]"
                    />
                    <span className="text-[14.5px] font-medium text-gray-800">{option}</span>
                  </label>
                ))}
              </div>
              {errors.program && <p className="mt-1.5 text-xs text-red-500">Choose a program.</p>}
            </div>

            {/* Heard from */}
            <div className="mt-8 border-t border-gray-100 pt-8">
              <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">
                How did you hear about REACT? <span className="text-[#E76758]">*</span>
              </label>
              <select
                value={form.heardFrom}
                onChange={(e) => update('heardFrom', e.target.value)}
                className={fieldClass(errors.heardFrom)}
              >
                <option value="" disabled>
                  Select an option
                </option>
                {HEARD_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.heardFrom && <p className="mt-1.5 text-xs text-red-500">Select how you heard about us.</p>}

              {form.heardFrom === 'Other' && (
                <div className="mt-4">
                  <label className="mb-1.5 block text-[13px] font-semibold text-gray-700">Please specify</label>
                  <input
                    type="text"
                    value={form.heardOther}
                    onChange={(e) => update('heardOther', e.target.value)}
                    placeholder="Tell us how you heard about us"
                    className={fieldClass(errors.heardOther)}
                  />
                  {errors.heardOther && (
                    <p className="mt-1.5 text-xs text-red-500">Let us know how you heard about us.</p>
                  )}
                </div>
              )}
            </div>

            {submitError && <p className="mt-4 text-center text-xs text-red-500">{submitError}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="mt-4 w-full rounded-lg bg-gray-900 py-3.5 text-[15px] font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {submitting ? 'Submitting…' : 'Submit interest'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
