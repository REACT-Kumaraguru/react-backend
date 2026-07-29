import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Quote } from "lucide-react";

// Deploy a Google Apps Script as a standalone Web App bound to the target
// Google Sheet (script.google.com → New project → paste doGet/doPost →
// Deploy → New deployment → Web app → Execute as Me, Who has access: Anyone)
// then paste the /exec URL below. Until configured, submissions will show
// a friendly error instead of failing silently.
const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbyl8t8YwS_WVsZw6W9yNy1Q1_V08WYICxV6g3GGMydAzegfRkYIJ13kxQ6L3KIMNlHZ/exec";

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Field({ label, error, ...props }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1">{label}</label>
      <input
        {...props}
        className="border p-2.5 rounded-lg w-full text-sm outline-none transition-colors duration-150 focus:border-[#E76758] focus:ring-2 focus:ring-[#E76758]/25"
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

const GuruPurnimaMentors = () => {
  const [form, setForm] = useState({
    fullName: "",
    designation: "",
    department: "",
    email: "",
    phone: "",
    thought: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.designation.trim()) newErrors.designation = "Designation is required";
    if (!form.department.trim()) newErrors.department = "Department is required";
    if (!form.email.trim()) {
      newErrors.email = "Official email address is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^(?:\+91[\-\s]?)?[6-9]\d{9}$/.test(form.phone.trim().replace(/\s+/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }
    if (!form.thought.trim()) newErrors.thought = "Please share your thought";
    if (!form.consent) newErrors.consent = "Consent is required to submit your perspective";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!WEBAPP_URL) {
      setSubmitError(
        "This form isn't connected to a submission sheet yet. Please contact REACT to finish setup."
      );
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
          formType: "Guru Purnima 2026 - A Thought to Inspire (Mentors)",
          submittedAt: new Date().toISOString(),
          ...form,
        }),
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Guru Purnima (Mentors) submission error:", error);
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 font-sans">
      {/* ================= HERO SECTION ================= */}
      <section className="relative isolate overflow-hidden pt-28 lg:pt-32 pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(231,103,88,0.14),transparent)]" />
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] bg-[length:22px_22px]" />
        </div>
        <motion.div
          className="max-w-2xl mx-auto"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={heroItem}
            className="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-3"
          >
            Guru Purnima 2026
          </motion.h1>
          <motion.p variants={heroItem} className="text-xl lg:text-2xl font-semibold text-[#E76758] mb-5">
            A Thought to Inspire
          </motion.p>
          <motion.p variants={heroItem} className="text-gray-600 leading-relaxed">
            Every mentor carries wisdom that extends beyond knowledge and expertise. It is
            shaped through years of experience, meaningful conversations, thoughtful guidance,
            and a genuine commitment to helping others grow. These insights not only influence
            individuals but also inspire future leaders, innovators, and changemakers.
          </motion.p>
          <motion.p variants={heroItem} className="text-gray-600 leading-relaxed mt-4">
            This Guru Purnima, REACT invites mentors from diverse fields to share{" "}
            <strong className="text-gray-900">
              one thought that has inspired or guided their journey
            </strong>
            .
          </motion.p>
          <motion.p variants={heroItem} className="text-gray-600 leading-relaxed mt-4">
            Your contribution will become part of a collective reflection celebrating the
            wisdom of mentors who continue to inspire others. With your consent, your response
            will be shared with our community of{" "}
            <strong className="text-gray-900">
              students, researcher and practitioners
            </strong>
            , acknowledging your contribution.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= FORM SECTION ================= */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thankyou"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 shadow-lg rounded-3xl p-10 text-center"
              >
                <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-5" />
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Thank You for Sharing Your Perspective
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Your response has been successfully received. Thank you for contributing to{" "}
                  <strong className="text-gray-900">A Thought to Inspire</strong>. Your
                  perspective will be shared with our community of students, researchers,
                  practitioners, and aspiring changemakers, celebrating the collective wisdom of
                  mentors who continue to inspire and guide others.
                </p>
                <p className="text-gray-600 mt-3">
                  We sincerely appreciate your contribution and look forward to staying
                  connected.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="bg-white border border-gray-200 shadow-lg rounded-3xl p-8 space-y-6"
              >
                {/* Your Details */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field
                      label="Full Name *"
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      error={errors.fullName}
                    />
                    <Field
                      label="Designation *"
                      type="text"
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      error={errors.designation}
                    />
                    <div className="md:col-span-2">
                      <Field
                        label="Department *"
                        type="text"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        error={errors.department}
                      />
                    </div>
                    <Field
                      label="Official Email Address *"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                    />
                    <Field
                      label="Phone Number *"
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      maxLength={13}
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                    />
                  </div>
                </div>

                {/* A Thought to Inspire */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                    <Quote className="w-4 h-4 text-[#E76758]" />
                    What is one insight from your journey that you believe every future leader
                    and changemaker should carry with them? *
                  </label>
                  <textarea
                    name="thought"
                    value={form.thought}
                    onChange={handleChange}
                    rows={5}
                    className="border p-3 rounded-lg w-full text-sm mt-1 outline-none transition-colors duration-150 focus:border-[#E76758] focus:ring-2 focus:ring-[#E76758]/25"
                  />
                  {errors.thought && (
                    <p className="text-red-500 text-xs mt-1">{errors.thought}</p>
                  )}
                </div>

                {/* Consent */}
                <div>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 accent-[#E76758]"
                    />
                    <span className="text-sm text-gray-700">
                      I consent to REACT sharing my response as part of{" "}
                      <strong>A Thought to Inspire – Guru Purnima 2026</strong>.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-red-500 text-xs mt-1">{errors.consent}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-red-600 text-sm font-medium text-center">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-60 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Submitting...
                    </>
                  ) : (
                    "Submit Your Perspective"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default GuruPurnimaMentors;
