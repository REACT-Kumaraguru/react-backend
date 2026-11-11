import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from './content';
import PhotoSlot from './PhotoSlot';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const navOffset = 74;
      const pos = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: pos - navOffset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-[#F7F6F0] text-[#272C29] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block font-technical text-[11px] uppercase tracking-[0.18em] text-[#477A55]">
              {HERO_CONTENT.eyebrow}
            </span>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.07] tracking-[-0.015em] text-[#272C29] font-normal">
              {HERO_CONTENT.headlineBefore}
              <em className="italic text-[#183B2B]">{HERO_CONTENT.headlineAccent}</em>
            </h1>

            <p className="text-base sm:text-[17px] text-[#272C29]/80 leading-relaxed max-w-xl">
              {HERO_CONTENT.subtext}
            </p>

            {/* Primary & Secondary Action Hierarchy */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={`#${HERO_CONTENT.primaryCta.targetId}`}
                onClick={(e) => handleScrollTo(e, HERO_CONTENT.primaryCta.targetId)}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md text-sm font-semibold text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <a
                href={`#${HERO_CONTENT.secondaryLink.targetId}`}
                onClick={(e) => handleScrollTo(e, HERO_CONTENT.secondaryLink.targetId)}
                className="inline-flex items-center text-sm font-medium text-[#272C29] border-b border-[#272C29]/40 hover:border-[#183B2B] hover:text-[#183B2B] pb-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
              >
                {HERO_CONTENT.secondaryLink.label}
              </a>
            </div>

            {/* Three Document-Verified Core Actions */}
            <div className="pt-7 mt-3 border-t border-[#272C29]/12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HERO_CONTENT.facts.map((fact, idx) => (
                <div key={fact} className="flex sm:block items-baseline gap-2.5">
                  <span className="font-technical text-[10px] text-[#477A55] uppercase tracking-wider">
                    0{idx + 1}
                  </span>
                  <span className="block text-sm font-semibold text-[#272C29] sm:mt-1">
                    {fact}
                  </span>
                </div>
              ))}
            </div>
          </Motion.div>

          {/* Right Column: Restrained Neutral Photo Slot */}
          <Motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <PhotoSlot photo={HERO_CONTENT.photo} aspectClass="aspect-[4/3]" eager />
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
