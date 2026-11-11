import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ROADMAP_CONTENT } from './content';
import PhotoSlot from './PhotoSlot';

export default function FutureVision() {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const navOffset = 74;
      const pos = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: pos - navOffset, behavior: 'smooth' });
    }
  };

  return (
    <section id="roadmap" className="bg-[#F7F6F0] text-[#272C29] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header with explicit Planned tag */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10"
        >
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#477A55]">
                {ROADMAP_CONTENT.marker}
              </span>
              <span className="font-technical text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-sm bg-[#DCE7D9] text-[#183B2B] border border-[#183B2B]/20">
                {ROADMAP_CONTENT.statusBadge}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#272C29] font-normal">
              {ROADMAP_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#272C29]/80 leading-relaxed max-w-xl">
              {ROADMAP_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Implementation Phases (Explicitly Planned) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROADMAP_CONTENT.phases.map((item) => (
            <div
              key={item.phase}
              className="bg-white border border-[#272C29]/12 rounded-sm p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#272C29]/10">
                  <span className="font-technical text-xs font-medium text-[#183B2B]">
                    {item.phase} · {item.timeframe}
                  </span>
                  <span className="font-technical text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#DCE7D9]/70 text-[#183B2B] rounded-sm">
                    {item.status}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl text-[#183B2B] font-normal">
                  {item.title}
                </h3>

                <p className="text-sm text-[#272C29]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Five-Year Targets (Static, Clearly Labelled Targets — No Animated Counters) */}
        <div className="mt-12 bg-[#DCE7D9]/65 border border-[#183B2B]/15 rounded-sm p-7 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 border-b border-[#183B2B]/15">
            <div className="flex items-center gap-3">
              <span className="font-technical text-[10px] uppercase tracking-wider px-2.5 py-0.5 bg-[#183B2B] text-[#F7F6F0] rounded-sm">
                {ROADMAP_CONTENT.targetsLabel}
              </span>
              <h3 className="font-editorial text-2xl text-[#183B2B] font-normal">
                {ROADMAP_CONTENT.targetsHeading}
              </h3>
            </div>
            <span className="font-technical text-[11px] text-[#272C29]/70">
              {ROADMAP_CONTENT.targetsNote}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#183B2B]/15 pt-6">
            {ROADMAP_CONTENT.targets.map((target) => (
              <div key={target.value} className="py-4 sm:py-0 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <div className="font-editorial text-2xl sm:text-3xl text-[#183B2B]">
                  {target.value}
                </div>
                <p className="text-xs sm:text-sm text-[#272C29]/85 mt-1.5 leading-relaxed">
                  {target.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Future Enhancements + Pilot Photo Slot */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-[#272C29]/12 rounded-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[#272C29]/10 pb-4">
              <h3 className="font-editorial text-2xl text-[#183B2B] font-normal">
                {ROADMAP_CONTENT.enhancementsHeading}
              </h3>
              <span className="font-technical text-[10px] uppercase tracking-wider text-[#477A55]">
                {ROADMAP_CONTENT.enhancementsLabel}
              </span>
            </div>

            <ul className="divide-y divide-[#272C29]/10">
              {ROADMAP_CONTENT.enhancements.map((item, idx) => (
                <li key={item} className="py-3.5 flex items-start gap-3 text-sm text-[#272C29]/85 leading-relaxed">
                  <span className="font-technical text-xs text-[#477A55] pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <PhotoSlot photo={ROADMAP_CONTENT.photo} aspectClass="aspect-[16/10]" />
          </div>
        </div>

        {/* Closing Line & CTA */}
        <div className="mt-14 pt-10 border-t border-[#272C29]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="font-editorial text-2xl sm:text-3xl text-[#183B2B] max-w-2xl leading-snug">
            {ROADMAP_CONTENT.closingLine}
          </p>

          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md text-sm font-semibold text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
          >
            <span>{ROADMAP_CONTENT.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
