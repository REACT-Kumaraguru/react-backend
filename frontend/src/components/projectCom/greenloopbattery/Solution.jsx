import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { SOLUTION_CONTENT } from './content';

const LOOP_COORDS = [
  { id: 'collect', num: '01', label: 'Collect', x: 260, y: 64 },
  { id: 'test', num: '02', label: 'Test', x: 432, y: 180 },
  { id: 'reuse', num: '03', label: 'Reuse', x: 374, y: 368 },
  { id: 'recycle', num: '04', label: 'Recycle', x: 146, y: 368 },
  { id: 'close', num: '05', label: 'Close the loop', x: 88, y: 180 }
];

export default function Solution() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = SOLUTION_CONTENT.steps;

  return (
    <section id="solution" className="bg-[#DCE7D9] text-[#272C29] py-16 sm:py-24">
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
            <div className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#183B2B]">
              {SOLUTION_CONTENT.marker}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#183B2B] font-normal">
              {SOLUTION_CONTENT.heading}
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-[#272C29]/85 leading-relaxed max-w-xl">
              {SOLUTION_CONTENT.intro}
            </p>
          </div>
        </Motion.div>

        {/* Single Connected Closed Loop Layout */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Inline SVG Closed-Loop Diagram */}
          <div className="lg:col-span-6 bg-[#F7F6F0] border border-[#272C29]/12 rounded-sm p-5 sm:p-8">
            <div className="flex items-center justify-between text-[10px] font-technical uppercase tracking-[0.16em] text-[#477A55] mb-3">
              <span>Closed-Loop Schematic</span>
              <span>Select step to inspect</span>
            </div>

            <svg
              viewBox="0 0 520 440"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Five-step closed-loop battery diagram: Collect, Test, Reuse, Recycle, Close the loop"
            >
              {/* Main Circular Loop Path */}
              <circle
                cx="260"
                cy="232"
                r="168"
                fill="none"
                stroke="#183B2B"
                strokeOpacity="0.22"
                strokeWidth="2"
              />
              {/* Inner subtle dashed feedback arc from 05 back to 01 */}
              <path
                d="M 102 148 A 168 168 0 0 1 224 68"
                fill="none"
                stroke="#477A55"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              {/* Directional Arrowhead entering 01 Collect */}
              <polygon points="222,61 235,65 224,74" fill="#477A55" />

              {/* Center Hub Label */}
              <circle cx="260" cy="232" r="76" fill="#FFFFFF" stroke="#272C29" strokeOpacity="0.15" strokeWidth="1" />
              <text x="260" y="220" textAnchor="middle" fill="#477A55" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.6">
                CLOSED LOOP
              </text>
              <text x="260" y="238" textAnchor="middle" fill="#183B2B" fontSize="13" fontFamily="DM Serif Display, serif">
                Green Loop
              </text>
              <text x="260" y="254" textAnchor="middle" fill="#272C29" fillOpacity="0.65" fontSize="9.5" fontFamily="Manrope, sans-serif">
                Reuse · Recycle · Return
              </text>

              {/* Connecting Threshold Note between Test, Reuse, Recycle */}
              <line x1="260" y1="308" x2="260" y2="368" stroke="#272C29" strokeOpacity="0.18" strokeDasharray="3 3" />
              <text x="260" y="395" textAnchor="middle" fill="#272C29" fillOpacity="0.65" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                ~70–80% SoH → REUSE | END OF LIFE → RECYCLE
              </text>

              {/* 5 Interactive Loop Nodes */}
              {LOOP_COORDS.map((node, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Step ${node.num}: ${node.label}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isActive ? '34' : '29'}
                      fill={isActive ? '#183B2B' : '#FFFFFF'}
                      stroke="#183B2B"
                      strokeWidth={isActive ? '2' : '1.25'}
                    />
                    <text
                      x={node.x}
                      y={node.y - 4}
                      textAnchor="middle"
                      fill={isActive ? '#DCE7D9' : '#477A55'}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="500"
                    >
                      {node.num}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 11}
                      textAnchor="middle"
                      fill={isActive ? '#F7F6F0' : '#272C29'}
                      fontSize={node.label.length > 10 ? '8.5' : '10.5'}
                      fontFamily="Manrope, sans-serif"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Connected Vertical Loop Flow (No Separate Cards) */}
          <div className="lg:col-span-6">
            <ol className="relative border-l-2 border-[#183B2B]/25 ml-3 space-y-1">
              {steps.map((step, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li key={step.id} className="relative pl-7 py-3">
                    {/* Node Marker on Spine */}
                    <span
                      className={`absolute -left-[9px] top-4 w-4 h-4 rounded-full border-2 transition-colors ${
                        isActive
                          ? 'bg-[#183B2B] border-[#183B2B]'
                          : 'bg-[#DCE7D9] border-[#183B2B]/45'
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left p-4 rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B] ${
                        isActive ? 'bg-[#F7F6F0]' : 'hover:bg-[#F7F6F0]/55'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-technical text-xs text-[#477A55]">
                            {step.num}
                          </span>
                          <h3 className="text-base sm:text-lg font-semibold text-[#183B2B]">
                            {step.title}
                          </h3>
                        </div>
                        <span className="font-technical text-[10px] uppercase tracking-wider text-[#272C29]/60">
                          {step.summary}
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm text-[#272C29]/85 leading-relaxed">
                        {step.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
