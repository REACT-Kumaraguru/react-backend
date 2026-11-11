import React from 'react';
import { motion as Motion } from 'framer-motion';
import { PROBLEM_CONTENT } from './content';

export default function Problem() {
  return (
    <section id="problem" className="bg-[#183B2B] text-[#F7F6F0] py-16 sm:py-24">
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
              {PROBLEM_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#F7F6F0] font-normal">
              {PROBLEM_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#DCE7D9]/85 leading-relaxed max-w-xl">
              {PROBLEM_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Large-Type Editorial Rows (No card grid) */}
        <div className="divide-y divide-[#F7F6F0]/15">
          {PROBLEM_CONTENT.items.map((item, idx) => (
            <Motion.div
              key={item.figure}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-1 font-technical text-xs text-[#DCE7D9]/55">
                0{idx + 1}
              </div>

              <div className="md:col-span-5">
                <div className="font-editorial text-3xl sm:text-4xl text-[#DCE7D9] leading-tight">
                  {item.figure}
                </div>
              </div>

              <div className="md:col-span-6 space-y-2">
                <p className="text-sm sm:text-base text-[#F7F6F0]/90 leading-relaxed">
                  {item.statement}
                </p>
                <div className="font-technical text-[11px] text-[#DCE7D9]/65">
                  {item.source}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
