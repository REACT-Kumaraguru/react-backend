import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { FEATURES_CONTENT } from './content';

export default function Features() {
  const { bento, safety } = FEATURES_CONTENT;

  return (
    <section id="features" className="bg-[#E8E9E3] text-[#272C29] py-16 sm:py-24">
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
              {FEATURES_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#272C29] font-normal">
              {FEATURES_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed max-w-xl">
              {FEATURES_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Asymmetrical Bento Grid (4 Varied-Size Features) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 1. Large Tile (7 cols): Smart sorting and grading + Diagram */}
          <div className="lg:col-span-7 bg-white border border-[#272C29]/12 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#477A55]">
                {bento[0].tag}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#183B2B] font-normal">
                {bento[0].title}
              </h3>
              <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed max-w-xl">
                {bento[0].description}
              </p>
            </div>

            {/* Minimal Inline Sorting Pipeline SVG */}
            <div className="bg-[#F7F6F0] border border-[#272C29]/10 rounded-sm p-4">
              <svg viewBox="0 0 540 90" className="w-full h-auto" role="img" aria-label="Smart sorting pipeline: QR/RFID, XRF analysis, EIS/DC testing into AutoML classifier">
                <rect x="6" y="20" width="110" height="50" rx="2" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.25" />
                <text x="61" y="42" textAnchor="middle" fill="#183B2B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">QR / RFID</text>
                <text x="61" y="57" textAnchor="middle" fill="#272C29" fillOpacity="0.65" fontSize="9" fontFamily="Manrope, sans-serif">Pack Scan</text>

                <line x1="116" y1="45" x2="138" y2="45" stroke="#477A55" strokeWidth="1.5" />

                <rect x="138" y="20" width="112" height="50" rx="2" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.25" />
                <text x="194" y="42" textAnchor="middle" fill="#183B2B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">XRF Analysis</text>
                <text x="194" y="57" textAnchor="middle" fill="#272C29" fillOpacity="0.65" fontSize="9" fontFamily="Manrope, sans-serif">Chemistry ID</text>

                <line x1="250" y1="45" x2="272" y2="45" stroke="#477A55" strokeWidth="1.5" />

                <rect x="272" y="20" width="112" height="50" rx="2" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.25" />
                <text x="328" y="42" textAnchor="middle" fill="#183B2B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">EIS / DC Test</text>
                <text x="328" y="57" textAnchor="middle" fill="#272C29" fillOpacity="0.65" fontSize="9" fontFamily="Manrope, sans-serif">Health Check</text>

                <line x1="384" y1="45" x2="406" y2="45" stroke="#183B2B" strokeWidth="1.5" />

                <rect x="406" y="16" width="126" height="58" rx="2" fill="#183B2B" />
                <text x="469" y="41" textAnchor="middle" fill="#DCE7D9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">AutoML</text>
                <text x="469" y="57" textAnchor="middle" fill="#F7F6F0" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">Route Decision</text>
              </svg>
            </div>
          </div>

          {/* 2. Medium Dark Contrast Tile (5 cols): Second-life storage systems */}
          <div className="lg:col-span-5 bg-[#183B2B] text-[#F7F6F0] rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#DCE7D9]/75">
                {bento[1].tag}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F7F6F0] font-normal">
                {bento[1].title}
              </h3>
              <p className="text-sm sm:text-base text-[#DCE7D9]/85 leading-relaxed">
                {bento[1].description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#F7F6F0]/15 font-technical text-[11px] text-[#DCE7D9]">
              <div className="bg-[#132F22] px-3 py-2.5 rounded-sm border border-[#F7F6F0]/10">
                Protection
              </div>
              <div className="bg-[#132F22] px-3 py-2.5 rounded-sm border border-[#F7F6F0]/10">
                Monitoring
              </div>
              <div className="bg-[#132F22] px-3 py-2.5 rounded-sm border border-[#F7F6F0]/10">
                Alerts
              </div>
            </div>
          </div>

          {/* 3. Medium Tile (5 cols): Direct recycling unit */}
          <div className="lg:col-span-5 bg-[#F7F6F0] border border-[#272C29]/12 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#477A55]">
                {bento[2].tag}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#183B2B]">
                {bento[2].title}
              </h3>
              <p className="text-sm text-[#272C29]/80 leading-relaxed">
                Mechanical separation, black-mass preparation, cathode isolation, relithiation
                (Li<sub>2</sub>CO<sub>3</sub>/LiOH) with annealing, and structural reconstruction.
              </p>
            </div>

            <div className="pt-4 border-t border-[#272C29]/10 font-technical text-[11px] text-[#272C29]/70 flex flex-wrap gap-x-3 gap-y-1">
              <span>Separation</span>
              <span>→</span>
              <span>Black mass</span>
              <span>→</span>
              <span>Relithiation</span>
              <span>→</span>
              <span>Annealing</span>
            </div>
          </div>

          {/* 4. Wide Tile (7 cols): EPR compliance and traceability */}
          <div className="lg:col-span-7 bg-[#DCE7D9] border border-[#183B2B]/15 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#183B2B]">
                {bento[3].tag}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#183B2B]">
                {bento[3].title}
              </h3>
              <p className="text-sm sm:text-base text-[#272C29]/85 leading-relaxed max-w-2xl">
                {bento[3].description}
              </p>
            </div>

            <div className="bg-white/80 border border-[#183B2B]/15 rounded-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-[#183B2B]">
                Regulatory Alignment: Battery Waste Management Rules 2022
              </span>
              <span className="font-technical text-[10px] uppercase tracking-wider text-[#477A55]">
                Collection → Disposition Ledger
              </span>
            </div>
          </div>
        </div>

        {/* Dedicated Safety Sub-block */}
        <div className="mt-10 bg-white border border-[#272C29]/12 border-l-4 border-l-[#183B2B] rounded-sm p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.18em] text-[#477A55]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{safety.marker}</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#183B2B] font-normal">
                {safety.heading}
              </h3>
              <p className="text-sm text-[#272C29]/75 leading-relaxed">
                {safety.lead}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {/* Six-Item Pre-Reuse Safety Checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-b border-[#272C29]/12 pb-6">
                {safety.checks.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#272C29] font-medium">
                    <span className="w-5 h-5 rounded-sm bg-[#DCE7D9] text-[#183B2B] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-[#272C29]/85 leading-relaxed">
                {safety.closing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
