import React from 'react';
import { motion as Motion } from 'framer-motion';
import { TECHNOLOGY_CONTENT } from './content';

export default function Technology() {
  return (
    <section id="technology" className="bg-[#272C29] text-[#F7F6F0] py-16 sm:py-24">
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
            <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#DCE7D9]">
              {TECHNOLOGY_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#F7F6F0] font-normal">
              {TECHNOLOGY_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#F7F6F0]/75 leading-relaxed max-w-xl">
              {TECHNOLOGY_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Simple Battery Pack & ESP32 / BMS Block Diagram (Inline SVG) */}
        <div className="mt-10 bg-[#1E2220] border border-[#F7F6F0]/15 rounded-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="font-technical text-[11px] uppercase tracking-[0.18em] text-[#DCE7D9]">
              System Block Diagram — Pack Monitoring &amp; BMS
            </span>
            <span className="font-technical text-[10px] text-[#DCE7D9]/55">
              ESP32 Monitoring + Retrofitted Protection
            </span>
          </div>

          <svg
            viewBox="0 0 860 155"
            className="w-full h-auto"
            role="img"
            aria-label="Battery pack and BMS block diagram connecting Retired EV Battery Pack through Sensing and ESP32 BMS to IoT alerts and Battery Passport database"
          >
            {/* Block 1: EV Battery Pack */}
            <rect x="8" y="34" width="166" height="84" rx="3" fill="#272C29" stroke="#DCE7D9" strokeOpacity="0.45" strokeWidth="1.25" />
            <text x="91" y="66" textAnchor="middle" fill="#F7F6F0" fontSize="12" fontWeight="600" fontFamily="Manrope, sans-serif">
              EV Battery Pack
            </text>
            <text x="91" y="84" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.75" fontSize="9.5" fontFamily="Manrope, sans-serif">
              Retired Pack / Fire-Safe
            </text>
            <text x="91" y="98" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.75" fontSize="9.5" fontFamily="Manrope, sans-serif">
              Protected Enclosure
            </text>

            {/* Arrow 1 -> 2 */}
            <line x1="174" y1="76" x2="218" y2="76" stroke="#DCE7D9" strokeWidth="1.5" />
            <polygon points="216,71 226,76 216,81" fill="#DCE7D9" />

            {/* Block 2: Sensors */}
            <rect x="228" y="34" width="168" height="84" rx="3" fill="#272C29" stroke="#477A55" strokeWidth="1.5" />
            <text x="312" y="62" textAnchor="middle" fill="#DCE7D9" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">
              Health Sensors
            </text>
            <text x="312" y="81" textAnchor="middle" fill="#F7F6F0" fillOpacity="0.8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Voltage · Current
            </text>
            <text x="312" y="97" textAnchor="middle" fill="#F7F6F0" fillOpacity="0.8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Temp · SoC · Resistance
            </text>

            {/* Arrow 2 -> 3 */}
            <line x1="396" y1="76" x2="440" y2="76" stroke="#DCE7D9" strokeWidth="1.5" />
            <polygon points="438,71 448,76 438,81" fill="#DCE7D9" />

            {/* Block 3: ESP32 & Retrofitted BMS */}
            <rect x="450" y="24" width="194" height="104" rx="3" fill="#183B2B" stroke="#DCE7D9" strokeWidth="1.5" />
            <text x="547" y="54" textAnchor="middle" fill="#DCE7D9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              ESP32 + BMS CORE
            </text>
            <text x="547" y="75" textAnchor="middle" fill="#F7F6F0" fontSize="12" fontWeight="600" fontFamily="Manrope, sans-serif">
              Monitoring &amp; Protection
            </text>
            <text x="547" y="94" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.85" fontSize="9.5" fontFamily="Manrope, sans-serif">
              Thermal-runaway detection
            </text>
            <text x="547" y="109" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.85" fontSize="9.5" fontFamily="Manrope, sans-serif">
              &amp; short-circuit isolation
            </text>

            {/* Split Arrows 3 -> 4A & 4B */}
            <path d="M 644 60 L 672 60 L 672 42 L 692 42" fill="none" stroke="#DCE7D9" strokeWidth="1.5" />
            <polygon points="690,37 700,42 690,47" fill="#DCE7D9" />

            <path d="M 644 94 L 672 94 L 672 112 L 692 112" fill="none" stroke="#477A55" strokeWidth="1.5" />
            <polygon points="690,107 700,112 690,117" fill="#477A55" />

            {/* Output 4A: IoT Alerts & Dashboard */}
            <rect x="702" y="16" width="150" height="52" rx="2" fill="#272C29" stroke="#DCE7D9" strokeOpacity="0.4" />
            <text x="777" y="39" textAnchor="middle" fill="#F7F6F0" fontSize="10.5" fontWeight="600" fontFamily="Manrope, sans-serif">
              IoT Alerts &amp; Dashboard
            </text>
            <text x="777" y="54" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.7" fontSize="9" fontFamily="Manrope, sans-serif">
              Safety &amp; energy analytics
            </text>

            {/* Output 4B: Cloud / Blockchain Ledger */}
            <rect x="702" y="86" width="150" height="52" rx="2" fill="#272C29" stroke="#477A55" />
            <text x="777" y="109" textAnchor="middle" fill="#DCE7D9" fontSize="10.5" fontWeight="600" fontFamily="Manrope, sans-serif">
              Cloud / Blockchain DB
            </text>
            <text x="777" y="124" textAnchor="middle" fill="#DCE7D9" fillOpacity="0.7" fontSize="9" fontFamily="Manrope, sans-serif">
              Passports &amp; EPR reporting
            </text>
          </svg>
        </div>

        {/* Two Columns: Hardware and Software */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Hardware Column */}
          <div className="bg-[#1E2220] border border-[#F7F6F0]/15 rounded-sm p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#F7F6F0]/12">
              <h3 className="font-editorial text-2xl text-[#F7F6F0] font-normal">
                {TECHNOLOGY_CONTENT.hardwareTitle}
              </h3>
              <span className="font-technical text-[10px] uppercase tracking-widest text-[#DCE7D9]/65">
                Physical Stack
              </span>
            </div>

            <ul className="divide-y divide-[#F7F6F0]/10 mt-2">
              {TECHNOLOGY_CONTENT.hardware.map((item, idx) => (
                <li key={item} className="py-4 flex items-start gap-3.5 text-sm text-[#F7F6F0]/85 leading-relaxed">
                  <span className="font-technical text-xs text-[#DCE7D9]/60 pt-0.5 shrink-0">
                    H0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Column */}
          <div className="bg-[#1E2220] border border-[#F7F6F0]/15 rounded-sm p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#F7F6F0]/12">
              <h3 className="font-editorial text-2xl text-[#F7F6F0] font-normal">
                {TECHNOLOGY_CONTENT.softwareTitle}
              </h3>
              <span className="font-technical text-[10px] uppercase tracking-widest text-[#DCE7D9]/65">
                Digital Stack
              </span>
            </div>

            <ul className="divide-y divide-[#F7F6F0]/10 mt-2">
              {TECHNOLOGY_CONTENT.software.map((item, idx) => (
                <li key={item} className="py-4 flex items-start gap-3.5 text-sm text-[#F7F6F0]/85 leading-relaxed">
                  <span className="font-technical text-xs text-[#DCE7D9]/60 pt-0.5 shrink-0">
                    S0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
