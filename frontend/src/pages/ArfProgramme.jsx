import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ACCENT = "#FF6B5C";
const NAVY = "#0F2A44";

function Reveal({ children, delay = 0, as: Tag = motion.section, className = "", ...rest }) {
  const reduced = useReducedMotion();
  return (
    <Tag
      className={className}
      initial={reduced ? undefined : { opacity: 0, y: 28 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const howItWorks = [
  ["Core Activities", "Compete in ideathons, hackathons, and innovation challenges at regional, national, and international levels."],
  ["Optional", "Undertake REACT projects in your domain of interest to gain hands-on experience with mentorship and resources."],
  ["Duration", "One full year of immersive learning, competition, and growth."],
];

const benefits = [
  ["🌍", "International Exposure", "Compete at global platforms and participate in international ideathons, hackathons, and innovation challenges."],
  ["🏆", "Win & Recognize", "Compete to win awards, prizes, and recognition at prestigious competitions and innovation platforms."],
  ["👥", "Network Building", "Connect with innovators, entrepreneurs, mentors, and industry leaders from across the world."],
  ["📚", "Skill Development", "Master design thinking, prototyping, presentation, pitch development, and innovation methodology."],
  ["💼", "Career Acceleration", "Build a strong portfolio, gain industry exposure, and fast-track your path to internships and jobs."],
  ["🎓", "Mentorship", "Learn from expert mentors, domain specialists, and successful entrepreneurs in your field of interest."],
  ["🚀", "Innovation Ecosystem", "Access to cutting-edge tools, resources, collaboration platforms, and innovation networks."],
  ["📋", "Portfolio Building", "Create impressive projects and competition submissions that showcase your capabilities to employers."],
];

const competitions = [
  ["⚡", "Ideathons & Innovation Challenges"],
  ["💻", "Hackathons (Online & Offline)"],
  ["🏅", "Design & Engineering Competitions"],
  ["📊", "Startup & Entrepreneurship Challenges"],
  ["🔬", "Research & Technical Competitions"],
  ["🎤", "Pitch Competitions & Exhibitions"],
  ["🌐", "International Competitions"],
  ["🎯", "Domain-Specific Innovation Challenges"],
];

const projectFeatures = [
  "Get hands-on mentorship",
  "Work on real problems",
  "Develop prototypes",
  "Collaborate with REACT team",
  "Access resources & tools",
  "Document & showcase",
];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  degree: "",
  year: "",
  bio: "",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FF6B5C] focus:ring-2 focus:ring-[#FF6B5C]/20";
const inputErrorClass = "border-red-400 focus:border-red-400 focus:ring-red-400/20";

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isValidPhone = (v) => /^[6-9]\d{9}$/.test(v.trim());

function validateForm(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "First name is required.";
  if (!form.lastName.trim()) errors.lastName = "Last name is required.";

  if (!form.email.trim()) errors.email = "Email address is required.";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email address.";

  if (!form.phone.trim()) errors.phone = "Phone number is required.";
  else if (!isValidPhone(form.phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!form.degree.trim()) errors.degree = "Degree program is required.";
  if (!form.year) errors.year = "Please select your year of study.";

  if (!form.bio.trim()) errors.bio = "Please tell us why you want to join.";
  else if (form.bio.trim().length < 10) errors.bio = "Please write at least a sentence (10+ characters).";

  return errors;
}

function FieldError({ id, errors }) {
  return errors[id] ? (
    <span className="mt-1 block text-xs font-medium text-red-600" id={`${id}-error`}>
      {errors[id]}
    </span>
  ) : null;
}

// Deploy google-scripts/arf-apply.gs as a standalone Web App bound to the
// target Google Sheet (Extensions → Apps Script → paste the file → Deploy →
// New deployment → Web app → Execute as Me, Who has access: Anyone) then
// paste the /exec URL below. Until configured, submissions show a friendly
// error instead of failing silently.
const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxC21vnntno1K1tud5Xb57xnk-GuoY8MYUwlnuEf3D4ceWJZvY8B21eJIKW0hocxZ2_/exec";

export default function ArfProgramme() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 36]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.35]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fieldErrors = validateForm(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      const firstField = Object.keys(fieldErrors)[0];
      const el = document.getElementById(`field-${firstField}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});

    if (!WEBAPP_URL) {
      setSubmitError("This form isn't connected to a submission sheet yet. Please contact REACT to finish setup.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await fetch(WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          formType: "Associate REACT Fellow (ARF) Registration",
          submittedAt: new Date().toISOString(),
          ...form,
        }),
      });

      setAlert("Registration successful! We will contact you soon with next steps.");
      setForm(initialForm);
      setTimeout(() => setAlert(null), 4000);
    } catch (error) {
      console.error("ARF registration submission error:", error);
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F4F6F8] text-[#0F172A]">
      <section ref={heroRef} className="relative overflow-hidden text-white" style={{ background: NAVY, borderBottom: `3px solid ${ACCENT}` }}>
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden="true"
        />
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 pb-16 pt-24"
        >
          <p className="text-[11px] tracking-[0.22em] text-white/60">REACT Programme</p>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl md:text-6xl">Associate REACT Fellow</h1>
          <p className="mt-3 text-base font-sans font-normal text-white/75 sm:text-lg">One-Year Programme to Compete, Learn &amp; Innovate</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Participate in national and international competitions. Build your portfolio. Network with innovators. Launch your engineering career.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#register"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors sm:text-base"
              style={{ background: ACCENT }}
            >
              Register Now
            </a>
            <a
              href="#competitions"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:text-base"
            >
              Explore Competitions
            </a>
          </div>
        </motion.div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-6 py-14 sm:py-16">
        <Reveal aria-labelledby="about-heading" className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 id="about-heading" className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
              What is ARF?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              The Associate REACT Fellow is a one-year intensive programme designed for engineering students who want to compete, innovate, and gain
              real-world experience.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Your primary focus: participate in competitions and innovation challenges. If interested, you can also take on optional projects at
              REACT to deepen your learning and tackle real-world challenges.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">How It Works</h2>
            <ul className="mt-4 space-y-3">
              {howItWorks.map(([lead, rest]) => (
                <li key={lead} className="flex gap-3 text-base leading-relaxed text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-slate-900">{lead}:</span> {rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" style={{ borderLeft: `4px solid ${ACCENT}` }}>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: ACCENT }}>
            Why Join?
          </p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">
            Access to competitions globally, mentorship from industry experts, portfolio building, networking with peers, career acceleration, and
            international exposure.
          </p>
        </Reveal>

        <Reveal aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
            Why Join ARF?
          </h2>
          <p className="mt-2 text-sm text-slate-500">Transform your engineering career with these exceptional opportunities.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([icon, title, text], i) => (
              <Reveal
                as={motion.div}
                key={title}
                delay={(i % 3) * 0.08}
                className="flex h-full flex-col rounded-xl border-t-4 border-solid border-transparent bg-white p-6 shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1"
                style={{ borderTopColor: ACCENT }}
              >
                <div className="text-3xl" aria-hidden="true">
                  {icon}
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal id="competitions" aria-labelledby="competitions-heading" className="scroll-mt-24">
          <h2 id="competitions-heading" className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
            Competitions You&apos;ll Participate In
          </h2>
          <p className="mt-2 text-sm text-slate-500">Access to hundreds of competitions and innovation challenges.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {competitions.map(([icon, text], i) => (
              <Reveal
                as={motion.div}
                key={text}
                delay={(i % 2) * 0.08}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="text-2xl" aria-hidden="true">
                  {icon}
                </span>
                <span className="text-sm font-semibold text-slate-800">{text}</span>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal aria-labelledby="projects-heading" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 id="projects-heading" className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
            Optional: REACT Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            While competitions are your main focus, if you&apos;re passionate about a specific domain challenge, you can opt-in to undertake a
            REACT project. These are real-world projects where you&apos;ll:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {projectFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-800">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-slate-200 pt-5 text-sm text-slate-500">
            <strong className="text-slate-700">Note:</strong> REACT projects are optional and in addition to your competition participation. You
            choose whether to take them on based on your interests and capacity.
          </p>
        </Reveal>

        <Reveal id="register" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">Join ARF Today</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Start your journey toward innovation, competition success, and career growth. Limited seats available!
          </p>

          {alert ? (
            <div className="mx-auto mt-6 max-w-xl rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              ✓ {alert}
            </div>
          ) : null}

          {submitError ? (
            <div className="mx-auto mt-6 max-w-xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-xl space-y-5 text-left">
            <div className="grid gap-5 sm:grid-cols-2">
              <div id="field-firstName">
                <label className="block text-sm font-semibold text-slate-900">
                  First Name *
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.firstName)}
                    className={`${inputClass} ${errors.firstName ? inputErrorClass : ""}`}
                  />
                </label>
                <FieldError id="firstName" errors={errors} />
              </div>
              <div id="field-lastName">
                <label className="block text-sm font-semibold text-slate-900">
                  Last Name *
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.lastName)}
                    className={`${inputClass} ${errors.lastName ? inputErrorClass : ""}`}
                  />
                </label>
                <FieldError id="lastName" errors={errors} />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div id="field-email">
                <label className="block text-sm font-semibold text-slate-900">
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputClass} ${errors.email ? inputErrorClass : ""}`}
                  />
                </label>
                <FieldError id="email" errors={errors} />
              </div>
              <div id="field-phone">
                <label className="block text-sm font-semibold text-slate-900">
                  Phone Number *
                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputClass} ${errors.phone ? inputErrorClass : ""}`}
                  />
                </label>
                <FieldError id="phone" errors={errors} />
              </div>
            </div>

            <div id="field-degree">
              <label className="block text-sm font-semibold text-slate-900">
                Degree Program *
                <input
                  type="text"
                  name="degree"
                  placeholder="e.g., B.Tech in CSE"
                  value={form.degree}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.degree)}
                  className={`${inputClass} ${errors.degree ? inputErrorClass : ""}`}
                />
              </label>
              <FieldError id="degree" errors={errors} />
            </div>

            <div id="field-year">
              <label className="block text-sm font-semibold text-slate-900">
                Year of Study *
                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.year)}
                  className={`${inputClass} ${errors.year ? inputErrorClass : ""}`}
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </label>
              <FieldError id="year" errors={errors} />
            </div>

            <div id="field-bio">
              <label className="block text-sm font-semibold text-slate-900">
                Why Join ARF? *
                <textarea
                  name="bio"
                  rows="3"
                  placeholder="Tell us what excites you about competitions and innovation..."
                  value={form.bio}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.bio)}
                  className={`${inputClass} ${errors.bio ? inputErrorClass : ""}`}
                />
              </label>
              <FieldError id="bio" errors={errors} />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              style={{ background: ACCENT }}
            >
              {isSubmitting ? "Submitting…" : "Register Now"}
            </button>
          </form>
        </Reveal>

        <p className="text-center text-sm text-slate-500">
          <Link to="/programmes" className="font-medium text-slate-700 hover:text-[#FF6B5C]">
            ← Back to all programmes
          </Link>
        </p>
      </div>
    </main>
  );
}
