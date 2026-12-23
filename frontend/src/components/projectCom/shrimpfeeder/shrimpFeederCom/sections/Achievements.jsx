import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem, EASE } from "../components/motion.jsx";
import CountUp from "../components/CountUp.jsx";
import { Spark } from "../components/icons.jsx";
import { achievement } from "../data.js";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section relative overflow-hidden bg-paper text-on-light"
    >
      {/* Subtle warm radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(210,162,76,0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(22,34,43,0.08),transparent_70%)]"
      />

      <div className="wrap relative">
        {/* Eyebrow + Attractive Banner Headline */}
        <Reveal className="mx-auto max-w-[920px] text-center">
          <span className="eyebrow justify-center">{achievement.eyebrow}</span>

          <div className="relative mt-7 overflow-hidden rounded-xl border border-[rgba(210,162,76,0.45)] bg-gradient-to-br from-ink via-steel to-ink px-6 py-7 shadow-soft sm:px-10 sm:py-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(210,162,76,0.22),transparent_65%)]"
            />
            <div className="relative flex flex-col items-center gap-4">
              <span className="mono inline-flex items-center gap-2 rounded-full border border-[rgba(210,162,76,0.45)] bg-[rgba(210,162,76,0.12)] px-4 py-[6px] text-[10.5px] uppercase tracking-[0.2em] text-accent-br">
                <Spark className="h-[11px] w-[11px]" />
                {achievement.badge}
              </span>
              <p className="text-[clamp(22px,3.2vw,36px)] font-light leading-[1.2] tracking-[-0.02em] text-on-dark">
                “
                <span className="bg-gradient-to-r from-[#f7e4b2] via-accent-br to-accent bg-clip-text font-medium text-transparent">
                  {achievement.bannerQuote}
                </span>
                ”
              </p>
            </div>
          </div>
        </Reveal>

        {/* Main Two-Column Showcase: Photo + Narrative */}
        <div className="mt-[clamp(44px,6vh,76px)] grid grid-cols-1 items-center gap-[clamp(32px,5vw,68px)] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Uploaded Recognition Photo */}
          <Reveal className="relative">
            <motion.figure
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="group relative overflow-hidden rounded-xl border border-[rgba(210,162,76,0.35)] bg-ink p-[6px] shadow-[0_28px_64px_-28px_rgba(14,20,23,0.45)]"
            >
              <div className="relative overflow-hidden rounded-[8px]">
                <img
                  src={achievement.photo}
                  alt={achievement.photoAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-[12px] text-on-dark-mut">
                <span className="mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Top 100 · Global
                </span>
                <span>Team AquaByte · RIACT, Kumaraguru Institutions</span>
              </figcaption>
            </motion.figure>
          </Reveal>

          {/* Story Content */}
          <Reveal delay={0.08} className="flex flex-col">
            <h2 className="h2 text-[clamp(28px,3.6vw,46px)] leading-[1.1] text-on-light">
              {achievement.title}
            </h2>

            <div className="mt-5 border-l-2 border-accent pl-5">
              <p className="text-[clamp(16px,1.4vw,19px)] font-medium leading-[1.45] text-accent-ink">
                {achievement.subtitle}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-on-light-mut">
              {achievement.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
              className="mt-7 inline-flex items-center gap-3 self-start rounded-full border border-[rgba(147,106,30,0.3)] bg-[rgba(210,162,76,0.12)] px-5 py-[10px] text-[13px] font-medium text-on-light"
            >
              <Spark className="h-[14px] w-[14px] shrink-0" />
              <span>{achievement.indiaHighlight}</span>
            </motion.div>
          </Reveal>
        </div>

        {/* Highlight Stats Strip */}
        <Stagger className="mt-[clamp(44px,6vh,72px)] grid grid-cols-2 gap-4 lg:grid-cols-4">
          {achievement.stats.map((s) => (
            <StaggerItem
              key={s.label}
              className="rounded-lg border border-[var(--hair-light)] bg-white px-6 py-7 text-center shadow-[0_14px_34px_-24px_rgba(14,20,23,0.3)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[rgba(210,162,76,0.6)]"
            >
              <div className="text-[clamp(28px,3.6vw,44px)] font-light leading-none tracking-[-0.02em] text-on-light">
                <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mono mt-3 text-[10px] uppercase tracking-[0.18em] text-on-light-mut">
                {s.label}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

