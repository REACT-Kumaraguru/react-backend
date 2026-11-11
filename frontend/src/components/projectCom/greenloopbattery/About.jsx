import React from 'react';
import { motion as Motion } from 'framer-motion';
import { OVERVIEW_CONTENT } from './content';
import PhotoSlot from './PhotoSlot';

export default function About() {
  return (
    <section id="about" className="bg-[#F7F6F0] text-[#272C29] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Overview Narrative & Measured Parameters */}
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#477A55]">
                {OVERVIEW_CONTENT.marker}
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-[#272C29] font-normal">
                {OVERVIEW_CONTENT.heading}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#183B2B]">
                {OVERVIEW_CONTENT.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#272C29]/85 leading-relaxed">
              {OVERVIEW_CONTENT.body}
            </p>

            {/* ESP32 Health Evaluation Parameters */}
            <div className="pt-2">
              <div className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#477A55] mb-3">
                ESP32 Health Evaluation Metrics
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OVERVIEW_CONTENT.parameters.map((param) => (
                  <div
                    key={param.label}
                    className="p-4 rounded-sm bg-white border border-[#272C29]/10"
                  >
                    <div className="text-sm font-semibold text-[#183B2B]">{param.label}</div>
                    <div className="text-xs text-[#272C29]/70 mt-1">{param.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>

          {/* Right Column: Photo Slot */}
          <Motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 lg:pt-8"
          >
            <PhotoSlot photo={OVERVIEW_CONTENT.photo} aspectClass="aspect-[4/3]" />
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
