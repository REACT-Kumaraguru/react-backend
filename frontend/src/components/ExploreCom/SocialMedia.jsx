import React from "react";
import { FaLinkedin } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiUsers,
  FiFileText,
  FiCalendar,
  FiPlayCircle,
  FiCamera,
  FiGlobe,
} from "react-icons/fi";

// Import your screenshot image
import LinkedInPreview from "../../assets/images/linkedin-preview.png"; // change path as needed

const InstagramGlyph = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <defs>
      <linearGradient id="igGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFDD55" />
        <stop offset="30%" stopColor="#FF543E" />
        <stop offset="60%" stopColor="#C837AB" />
        <stop offset="100%" stopColor="#5F4DEE" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="96" height="96" rx="24" fill="url(#igGradient)" />
    <rect
      x="24" y="24" width="52" height="52" rx="16"
      fill="none" stroke="#fff" strokeWidth="6"
    />
    <circle cx="50" cy="50" r="15" fill="none" stroke="#fff" strokeWidth="6" />
    <circle cx="70" cy="30" r="4" fill="#fff" />
  </svg>
);

const Stat = ({ icon: Icon, value, label, iconBg, iconColor }) => (
  <div className="flex items-center gap-2 px-3">
    <div
      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}
    >
      <Icon size={15} />
    </div>
    <div className="leading-tight">
      <p className="text-sm font-bold text-slate-900">{value}</p>
      <p className="text-[11px] text-slate-500">{label}</p>
    </div>
  </div>
);

const SocialMedia = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-3">
          Social Media
        </p>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">
          Stay Connected
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto mb-14">
          Follow REACT's journey, latest updates, student stories,
          innovations and opportunities.
        </p>

        <div className="grid gap-8 md:grid-cols-2 text-left">

          {/* ================= LINKEDIN ================= */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="h-1.5 w-full bg-[#0A66C2]" />

            <div className="p-6 flex flex-col h-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0A66C2] flex items-center justify-center text-white shrink-0">
                    <FaLinkedin size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">LinkedIn</h3>
                    <p className="text-xs text-slate-500">
                      Professional updates, articles, research and events
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.linkedin.com/company/react-ki/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#0A66C2] hover:border-[#0A66C2] transition shrink-0"
                >
                  <FiArrowUpRight size={15} />
                </a>
              </div>

              {/* Screenshot Preview */}
              <div className="w-full rounded-xl overflow-hidden border border-slate-100 mb-5">
                <img
                  src={LinkedInPreview}
                  alt="REACT LinkedIn Page"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-4 mb-5">
                <Stat icon={FiUsers} value="575+" label="Followers" iconBg="bg-blue-50" iconColor="text-[#0A66C2]" />
                <Stat icon={FiFileText} value="50+" label="Posts" iconBg="bg-blue-50" iconColor="text-[#0A66C2]" />
                <Stat icon={FiCalendar} value="Weekly" label="Updates" iconBg="bg-blue-50" iconColor="text-[#0A66C2]" />
              </div>

              <a
                href="https://www.linkedin.com/company/react-ki/"
                target="_blank"
                rel="noreferrer"
                className="mt-auto block text-center border-2 border-[#0A66C2] text-[#0A66C2] font-semibold rounded-full py-2.5 hover:bg-[#0A66C2] hover:text-white transition"
              >
                Follow on LinkedIn →
              </a>
            </div>
          </div>

          {/* ================= INSTAGRAM ================= */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600" />

            <div className="p-6 flex flex-col h-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
                    <InstagramGlyph className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Instagram</h3>
                    <p className="text-xs text-slate-500">
                      Campus life, student stories, behind the scenes and more
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.instagram.com/react.tribe/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-pink-600 hover:border-pink-500 transition shrink-0"
                >
                  <FiArrowUpRight size={15} />
                </a>
              </div>

              {/* Instagram Embed */}
              <div className="w-full rounded-xl overflow-hidden border border-slate-100 mb-5">
                <iframe
                  src="https://www.instagram.com/react.tribe/embed"
                  className="w-full h-[380px]"
                  allowFullScreen
                  title="Instagram Feed"
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-4 mb-5">
                <Stat icon={FiUsers} value="284+" label="Followers" iconBg="bg-pink-50" iconColor="text-pink-600" />
                <Stat icon={FiPlayCircle} value="60+" label="Posts" iconBg="bg-pink-50" iconColor="text-pink-600" />
                <Stat icon={FiCamera} value="Regular" label="Stories & Reels" iconBg="bg-pink-50" iconColor="text-pink-600" />
              </div>

              <a
                href="https://www.instagram.com/react.tribe/"
                target="_blank"
                rel="noreferrer"
                className="mt-auto block text-center text-white font-semibold rounded-full py-2.5 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 hover:opacity-90 transition"
              >
                Follow on Instagram →
              </a>
            </div>
          </div>

        </div>

        <p className="mt-10 text-xs text-slate-400 flex items-center justify-center gap-2">
          <FiGlobe size={14} />
          Let's connect and build a better future together.
        </p>
      </div>
    </section>
  );
};

export default SocialMedia;
