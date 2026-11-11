import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { WHY_GREEN_LOOP_CONTENT } from './content';

export default function WhyGreenLoop() {
  const { typicalApproach, greenLoopApproach, assessmentInputs } = WHY_GREEN_LOOP_CONTENT;

  return (
    <section id="why-green-loop" className="bg-white text-[#272C29] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10"
        >
          <div className="lg:col-span-5 space-y-3">
            <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#477A55]">
              {WHY_GREEN_LOOP_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-[#272C29] font-normal">
              {WHY_GREEN_LOOP_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 flex items-end">
            <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed">
              {WHY_GREEN_LOOP_CONTENT.body}
            </p>
          </div>
        </Motion.div>

        {/* Simple Two-Way Structural Comparison */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Typical Approach */}
          <div className="md:col-span-5 bg-[#E8E9E3]/70 border border-[#272C29]/12 rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-wider text-[#272C29]/60">
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{typicalApproach.label}</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#272C29] font-normal leading-snug">
                {typicalApproach.summary}
              </h3>
            </div>

            <div className="mt-8 pt-5 border-t border-[#272C29]/12 flex flex-wrap items-center gap-2.5 font-technical text-[11px] text-[#272C29]/70">
              <span className="px-2.5 py-1 bg-white/80 rounded-sm">Collection</span>
              <span className="px-2.5 py-1 bg-white/80 rounded-sm">Refurbishment</span>
              <span className="px-2.5 py-1 bg-white/80 rounded-sm">Recycling</span>
            </div>
          </div>

          {/* Green Loop Approach */}
          <div className="md:col-span-7 bg-[#183B2B] text-[#F7F6F0] rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-wider text-[#DCE7D9]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{greenLoopApproach.label}</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F7F6F0] font-normal leading-snug">
                {greenLoopApproach.summary}
              </h3>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F7F6F0]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {greenLoopApproach.pillars.map((pillar, idx) => (
                <div
                  key={pillar}
                  className="bg-[#132F22] border border-[#DCE7D9]/20 px-3 py-2 rounded-sm text-xs text-[#DCE7D9] flex items-center gap-2"
                >
                  <span className="font-technical text-[10px] text-[#DCE7D9]/60">0{idx + 1}</span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hybrid Assessment Inputs Bar */}
        <div className="mt-8 bg-[#F7F6F0] border border-[#272C29]/12 rounded-sm p-6 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="text-sm font-semibold text-[#183B2B]">
            Safety-first hybrid assessment inputs:
          </div>
          <div className="flex flex-wrap gap-2.5">
            {assessmentInputs.map((input) => (
              <span
                key={input}
                className="px-3 py-1.5 bg-white border border-[#272C29]/12 rounded-sm text-xs font-medium text-[#272C29]"
              >
                {input}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
