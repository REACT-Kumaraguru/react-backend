import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { HOW_IT_WORKS_CONTENT } from './content';

export default function HowItWorks() {
  const [selectedStep, setSelectedStep] = useState(4); // Default highlight on 05 Intelligent routing to showcase split
  const { stages, routingSplit } = HOW_IT_WORKS_CONTENT;
  const activeStage = stages[selectedStep] || stages[0];

  return (
    <section id="how-it-works" className="bg-[#F7F6F0] text-[#272C29] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-3 mb-12"
        >
          <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#477A55]">
            {HOW_IT_WORKS_CONTENT.marker}
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#272C29] font-normal">
            {HOW_IT_WORKS_CONTENT.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed pt-1">
            {HOW_IT_WORKS_CONTENT.intro}
          </p>
        </Motion.div>

        {/* Desktop: 8-Stage Horizontal Inline SVG Timeline */}
        <div className="hidden lg:block mb-10">
          {/* SVG Progress Rail across 8 evenly spaced stations */}
          <div className="px-4">
            <svg viewBox="0 0 1120 56" className="w-full h-auto" aria-hidden="true">
              {/* Base Track Line */}
              <line x1="70" y1="28" x2="1050" y2="28" stroke="#272C29" strokeOpacity="0.18" strokeWidth="1.5" />
              {/* Active Drawn Line */}
              <line
                x1="70"
                y1="28"
                x2={70 + (selectedStep / 7) * 980}
                y2="28"
                stroke="#183B2B"
                strokeWidth="2.5"
                style={{ transition: 'x2 320ms ease-out' }}
              />
              {/* 8 Nodes */}
              {stages.map((st, idx) => {
                const cx = 70 + idx * 140;
                const isActive = idx === selectedStep;
                const isPassed = idx <= selectedStep;
                return (
                  <g
                    key={st.step}
                    onClick={() => setSelectedStep(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy="28"
                      r={isActive ? '16' : '13'}
                      fill={isActive ? '#183B2B' : isPassed ? '#477A55' : '#F7F6F0'}
                      stroke="#183B2B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y="32"
                      textAnchor="middle"
                      fill={isActive || isPassed ? '#F7F6F0' : '#272C29'}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="500"
                    >
                      {st.step}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 8 Horizontal Stage Labels & One-Line Descriptions */}
          <div className="grid grid-cols-8 gap-2.5 mt-3">
            {stages.map((stage, idx) => {
              const isActive = idx === selectedStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`text-left p-3 rounded-sm border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B] flex flex-col justify-between ${
                    isActive
                      ? 'bg-white border-[#183B2B] shadow-xs'
                      : 'bg-transparent border-transparent hover:bg-white/60 hover:border-[#272C29]/12'
                  }`}
                >
                  <div>
                    <div className="font-technical text-[10px] text-[#477A55] mb-1">
                      Stage {stage.step}
                    </div>
                    <h3 className="text-[13px] font-semibold text-[#183B2B] leading-snug">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#272C29]/75 leading-relaxed mt-2">
                    {stage.line}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Vertical 8-Stage Timeline */}
        <div className="lg:hidden mb-10 border-l-2 border-[#183B2B]/25 ml-2.5 pl-6 space-y-4">
          {stages.map((stage, idx) => {
            const isActive = idx === selectedStep;
            return (
              <div key={stage.step} className="relative">
                <span
                  className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 ${
                    isActive
                      ? 'bg-[#183B2B] border-[#183B2B]'
                      : 'bg-[#F7F6F0] border-[#183B2B]/45'
                  }`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`w-full text-left p-3.5 rounded-sm transition-colors cursor-pointer ${
                    isActive ? 'bg-white border border-[#183B2B]/30' : 'hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-technical text-xs text-[#477A55]">{stage.step}</span>
                    <h3 className="text-sm font-semibold text-[#183B2B]">{stage.title}</h3>
                  </div>
                  <p className="text-xs text-[#272C29]/75 leading-relaxed mt-1">{stage.line}</p>
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Stage Reader + Intelligent Routing Split SVG Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Stage Summary Box */}
          <div className="lg:col-span-4 bg-[#183B2B] text-[#F7F6F0] rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#DCE7D9]/75">
                Stage {activeStage.step} of 08
              </div>
              <div className="font-editorial text-5xl text-[#DCE7D9] my-3 leading-none">
                {activeStage.step}
              </div>
              <h3 className="text-xl font-semibold text-[#F7F6F0] leading-snug">
                {activeStage.title}
              </h3>
              <p className="text-sm text-[#DCE7D9]/85 leading-relaxed mt-3">
                {activeStage.line}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F7F6F0]/15 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedStep((prev) => (prev === 0 ? stages.length - 1 : prev - 1))}
                className="px-3 py-1.5 rounded-sm border border-[#F7F6F0]/25 text-xs font-medium text-[#F7F6F0] hover:bg-[#F7F6F0]/10 transition-colors cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setSelectedStep((prev) => (prev + 1) % stages.length)}
                className="px-3 py-1.5 rounded-sm bg-[#DCE7D9] text-xs font-semibold text-[#183B2B] hover:bg-white transition-colors cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Visual Routing Split Inline SVG Diagram */}
          <div className="lg:col-span-8 bg-white border border-[#272C29]/12 rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#477A55]">
                  Decision Fork Detail
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#183B2B]">
                  {routingSplit.inputLabel}: Second-life storage vs. Recycling
                </h3>
              </div>
              <span className="font-technical text-[10px] text-[#272C29]/60">
                {routingSplit.inputDetail}
              </span>
            </div>

            {/* Clean Inline SVG Split Diagram */}
            <svg
              viewBox="0 0 740 215"
              className="w-full h-auto"
              role="img"
              aria-label="Routing split diagram showing Intelligent routing splitting between Second-life storage and Recycling streams"
            >
              {/* Input Node: Intelligent Routing */}
              <rect x="8" y="66" width="176" height="82" rx="3" fill="#183B2B" />
              <text x="96" y="98" textAnchor="middle" fill="#DCE7D9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                STAGE 05
              </text>
              <text x="96" y="116" textAnchor="middle" fill="#F7F6F0" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">
                Intelligent routing
              </text>
              <text x="96" y="133" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.8" fontSize="9" fontFamily="Manrope, sans-serif">
                AutoML + Safety Check
              </text>

              {/* Split Trunk and Upper/Lower Fork Paths */}
              <path
                d="M 184 107 L 236 107 L 236 48 L 288 48"
                fill="none"
                stroke="#183B2B"
                strokeWidth="2"
              />
              <polygon points="286,43 296,48 286,53" fill="#183B2B" />

              <path
                d="M 236 107 L 236 164 L 288 164"
                fill="none"
                stroke="#477A55"
                strokeWidth="2"
              />
              <polygon points="286,159 296,164 286,169" fill="#477A55" />

              {/* Condition Labels on Branches */}
              <text x="244" y="39" fill="#183B2B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                ~70–80% SoH &amp; Safe
              </text>
              <text x="244" y="182" fill="#477A55" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                End-of-Life / Unsafe
              </text>

              {/* Upper Output: Second-life storage */}
              <rect x="298" y="12" width="432" height="72" rx="3" fill="#DCE7D9" stroke="#183B2B" strokeWidth="1.25" />
              <text x="316" y="36" fill="#183B2B" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">
                Second-life storage
              </text>
              <text x="316" y="55" fill="#272C29" fontSize="10.5" fontFamily="Manrope, sans-serif">
                Retrofitted BMS enclosure → homes, MSMEs, schools, clinics,
              </text>
              <text x="316" y="70" fill="#272C29" fontSize="10.5" fontFamily="Manrope, sans-serif">
                telecom towers and solar sites
              </text>

              {/* Lower Output: Recycling */}
              <rect x="298" y="124" width="154" height="78" rx="3" fill="#F7F6F0" stroke="#272C29" strokeOpacity="0.3" strokeWidth="1.25" />
              <text x="314" y="152" fill="#183B2B" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">
                Recycling
              </text>
              <text x="314" y="170" fill="#272C29" fillOpacity="0.75" fontSize="10" fontFamily="Manrope, sans-serif">
                Sorted by chemistry
              </text>
              <text x="314" y="185" fill="#272C29" fillOpacity="0.75" fontSize="10" fontFamily="Manrope, sans-serif">
                and condition
              </text>

              {/* Recycling Sub-streams */}
              <line x1="452" y1="146" x2="482" y2="140" stroke="#272C29" strokeOpacity="0.45" strokeWidth="1.25" />
              <line x1="452" y1="180" x2="482" y2="186" stroke="#272C29" strokeOpacity="0.45" strokeWidth="1.25" />

              <rect x="484" y="118" width="246" height="38" rx="2" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.2" />
              <text x="496" y="135" fill="#183B2B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">
                Uniform LFP / NMC
              </text>
              <text x="496" y="148" fill="#272C29" fillOpacity="0.75" fontSize="9.5" fontFamily="Manrope, sans-serif">
                Direct recycling (relithiation)
              </text>

              <rect x="484" y="164" width="246" height="38" rx="2" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.2" />
              <text x="496" y="181" fill="#183B2B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">
                Mixed / damaged / unidentified
              </text>
              <text x="496" y="194" fill="#272C29" fillOpacity="0.75" fontSize="9.5" fontFamily="Manrope, sans-serif">
                Authorised hydrometallurgical recyclers
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
