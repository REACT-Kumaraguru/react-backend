import React from "react";
import { Link } from "react-router-dom";
import { ABOUT_REACT } from "./roleProfiles";

export const RoleInfo = ({ role }) => {
  return (
    <div className="bg-white text-gray-900">

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 py-20 mt-10 text-center max-w-5xl mx-auto">
        <span
          className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-6"
          style={{ color: role.accent, backgroundColor: role.accentSoft, borderColor: role.accentSoft }}
        >
          {role.badge}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 tracking-tight">
          {role.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          {role.tagline}
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to={`/work-${role.slug}-form`}
            className="inline-flex items-center justify-center text-white px-8 py-3 rounded-md text-sm md:text-base font-semibold transition shadow-md"
            style={{ backgroundColor: role.accent }}
          >
            Apply for this Role
          </Link>
        </div>
      </section>

      {/* ================= ROLE META TABLE ================= */}
      <section className="px-6 py-10 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(role.meta).map(([label, value]) => (
            <div key={label}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{label}</p>
              <p className="text-sm font-semibold text-gray-800 leading-snug">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT REACT ================= */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">About REACT</h2>
          <p className="text-gray-700 leading-relaxed text-lg">{ABOUT_REACT}</p>
        </div>
      </section>

      {/* ================= ABOUT THE ROLE ================= */}
      <section className="px-6 py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">About the Role</h2>
          <div className="space-y-4">
            {role.aboutRole.map((para, idx) => (
              <p key={idx} className="text-gray-700 leading-relaxed text-lg">{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHAT YOU WILL DO ================= */}
      <section className="px-6 py-16 bg-slate-900 text-white rounded-t-[3rem]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">What You Will Do</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {role.whatYouWillDo.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-5 border border-slate-700 rounded-xl">
                <div
                  className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: role.accent }}
                >
                  {idx + 1}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pt-1">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE LOOKING FOR ================= */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 md:p-12 border-l-4" style={{ backgroundColor: role.accentSoft, borderColor: role.accent }}>
            <h2 className="text-2xl font-bold mb-6 uppercase tracking-tight" style={{ color: role.accent }}>
              Who We Are Looking For
            </h2>
            <ul className="space-y-3">
              {role.whoWeAreLookingFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-md font-semibold text-gray-700">
                  <span style={{ color: role.accent }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= WHY THIS ROLE ================= */}
      <section className="px-6 py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Why This Role</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {role.whyThisRole.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <p className="text-gray-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPENSATION ================= */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Compensation</h2>
          <p className="text-gray-700 leading-relaxed text-lg">{role.compensation}</p>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="px-6 py-20 bg-black text-white text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Ready to apply?</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-4 leading-relaxed">
          Applications are reviewed on a rolling basis.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to={`/work-${role.slug}-form`}
            className="inline-flex items-center justify-center text-white px-10 py-4 rounded-md text-base font-bold transition shadow-xl"
            style={{ backgroundColor: role.accent }}
          >
            Submit Application
          </Link>
        </div>
      </section>

    </div>
  );
};
