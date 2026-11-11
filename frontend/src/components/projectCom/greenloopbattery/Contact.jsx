import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, Link2 } from 'lucide-react';
import { CONTACT_CONTENT } from './content';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'pilot',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter a message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      organization: '',
      inquiryType: 'pilot',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="bg-[#F7F6F0] text-[#272C29] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10"
        >
          <div className="lg:col-span-6 space-y-3">
            <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#477A55]">
              {CONTACT_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#272C29] font-normal">
              {CONTACT_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed max-w-xl">
              {CONTACT_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Contact Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Honest Placeholders & Prototype Notice */}
          <div className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-[#272C29]/12 border-t border-b border-[#272C29]/12">
              <div className="py-4 flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#477A55] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-technical text-[10px] uppercase tracking-wider text-[#272C29]/55">
                    {CONTACT_CONTENT.placeholders.emailLabel}
                  </div>
                  <a
                    href={`mailto:${CONTACT_CONTENT.placeholders.emailValue}`}
                    className="inline-block font-technical text-sm text-[#183B2B] hover:text-[#477A55] underline underline-offset-4 mt-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
                  >
                    {CONTACT_CONTENT.placeholders.emailValue}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Link2 className="w-4 h-4 text-[#477A55] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-technical text-[10px] uppercase tracking-wider text-[#272C29]/55">
                    {CONTACT_CONTENT.placeholders.socialLabel}
                  </div>
                  <a
                    href={CONTACT_CONTENT.placeholders.socialValue}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-technical text-sm text-[#183B2B] hover:text-[#477A55] underline underline-offset-4 break-all mt-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
                  >
                    {CONTACT_CONTENT.placeholders.socialDisplay || CONTACT_CONTENT.placeholders.socialValue}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Client-Side Validated Form */}
          <div className="lg:col-span-7 bg-white border border-[#272C29]/12 rounded-sm p-6 sm:p-10">
            {isSubmitted ? (
              <div className="py-10 text-center space-y-4 gl-fade-in">
                <div className="w-12 h-12 rounded-sm bg-[#DCE7D9] text-[#183B2B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#183B2B] font-normal">
                  Message validated
                </h3>
                <p className="text-sm text-[#272C29]/80 max-w-md mx-auto leading-relaxed">
                  This site is currently frontend-only, so your message has not been sent. Please
                  write to us directly at{' '}
                  <a
                    href={`mailto:${CONTACT_CONTENT.placeholders.emailValue}`}
                    className="text-[#183B2B] underline underline-offset-4 font-medium"
                  >
                    {CONTACT_CONTENT.placeholders.emailValue}
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2.5 rounded-md text-xs font-semibold text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
                  >
                    Clear Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="gl-contact-name"
                      className="block font-technical text-[11px] uppercase tracking-wider text-[#272C29]/70 mb-2"
                    >
                      Name <span className="text-[#9F3A38]">*</span>
                    </label>
                    <input
                      id="gl-contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-3.5 py-2.5 rounded-sm bg-[#F7F6F0] border text-[#272C29] text-sm placeholder-[#272C29]/45 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-[#9F3A38] focus:border-[#9F3A38]'
                          : 'border-[#272C29]/15 focus:border-[#183B2B] focus:bg-white'
                      }`}
                    />
                    {errors.name && (
                      <span className="block text-xs text-[#9F3A38] mt-1.5">{errors.name}</span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="gl-contact-email"
                      className="block font-technical text-[11px] uppercase tracking-wider text-[#272C29]/70 mb-2"
                    >
                      Email <span className="text-[#9F3A38]">*</span>
                    </label>
                    <input
                      id="gl-contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-3.5 py-2.5 rounded-sm bg-[#F7F6F0] border text-[#272C29] text-sm placeholder-[#272C29]/45 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-[#9F3A38] focus:border-[#9F3A38]'
                          : 'border-[#272C29]/15 focus:border-[#183B2B] focus:bg-white'
                      }`}
                    />
                    {errors.email && (
                      <span className="block text-xs text-[#9F3A38] mt-1.5">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="gl-contact-org"
                      className="block font-technical text-[11px] uppercase tracking-wider text-[#272C29]/70 mb-2"
                    >
                      Organization / Fleet / Institution
                    </label>
                    <input
                      id="gl-contact-org"
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-sm bg-[#F7F6F0] border border-[#272C29]/15 text-[#272C29] text-sm placeholder-[#272C29]/45 focus:outline-none focus:border-[#183B2B] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gl-contact-topic"
                      className="block font-technical text-[11px] uppercase tracking-wider text-[#272C29]/70 mb-2"
                    >
                      Topic
                    </label>
                    <select
                      id="gl-contact-topic"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-sm bg-[#F7F6F0] border border-[#272C29]/15 text-[#272C29] text-sm focus:outline-none focus:border-[#183B2B] focus:bg-white transition-colors"
                    >
                      <option value="pilot">Chennai Pilot &amp; Fleet Packs</option>
                      <option value="storage">Second-Life Solar Storage</option>
                      <option value="recycling">Direct &amp; EPR Recycling</option>
                      <option value="general">General Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gl-contact-message"
                    className="block font-technical text-[11px] uppercase tracking-wider text-[#272C29]/70 mb-2"
                  >
                    Message <span className="text-[#9F3A38]">*</span>
                  </label>
                  <textarea
                    id="gl-contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your question or inquiry..."
                    className={`w-full px-3.5 py-2.5 rounded-sm bg-[#F7F6F0] border text-[#272C29] text-sm placeholder-[#272C29]/45 focus:outline-none transition-colors resize-none ${
                      errors.message
                        ? 'border-[#9F3A38] focus:border-[#9F3A38]'
                        : 'border-[#272C29]/15 focus:border-[#183B2B] focus:bg-white'
                    }`}
                  />
                  {errors.message && (
                    <span className="block text-xs text-[#9F3A38] mt-1.5">{errors.message}</span>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="font-technical text-[10px] text-[#272C29]/60">
                    {CONTACT_CONTENT.frontendNotice}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
