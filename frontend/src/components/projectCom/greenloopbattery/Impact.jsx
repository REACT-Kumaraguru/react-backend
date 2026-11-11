import React from 'react';
import { motion as Motion } from 'framer-motion';
import { IMPACT_CONTENT } from './content';
import PhotoSlot from './PhotoSlot';

export default function Impact() {
  return (
    <section id="impact" className="bg-[#183B2B] text-[#F7F6F0] py-16 sm:py-24">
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
            <div className="flex items-center gap-3">
              <span className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#DCE7D9]">
                {IMPACT_CONTENT.marker}
              </span>
              <span className="font-technical text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-sm bg-[#477A55] text-[#F7F6F0]">
                {IMPACT_CONTENT.badge}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#F7F6F0] font-normal">
              {IMPACT_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="font-technical text-xs sm:text-[13px] text-[#DCE7D9] border-l-2 border-[#477A55] pl-4 py-1 leading-relaxed">
              {IMPACT_CONTENT.validationNote}
            </p>
          </div>
        </Motion.div>

        {/* Four Project Goals + Community Photo Slot */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Goals Ledger */}
          <div className="lg:col-span-7 divide-y divide-[#F7F6F0]/15 border-t border-b border-[#F7F6F0]/15">
            {IMPACT_CONTENT.goals.map((goal) => (
              <div
                key={goal.num}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4">
                  <span className="font-technical text-[10px] text-[#DCE7D9]/60 block mb-1">
                    Goal {goal.num} · Planned
                  </span>
                  <div className="font-editorial text-2xl sm:text-3xl text-[#DCE7D9]">
                    {goal.metric}
                  </div>
                </div>

                <div className="sm:col-span-8 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-[#F7F6F0]">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-[#DCE7D9]/80 leading-relaxed">
                    {goal.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Community Clean Energy Photo Slot */}
          <div className="lg:col-span-5">
            <PhotoSlot photo={IMPACT_CONTENT.photo} aspectClass="aspect-[4/3]" dark />
          </div>
        </div>
      </div>
    </section>
  );
}
