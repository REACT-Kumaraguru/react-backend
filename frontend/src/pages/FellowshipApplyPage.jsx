import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, ArrowLeft, Award, Users, Calendar } from 'lucide-react';
import ExpressionOfInterestModal from '../components/FellowShip/ExpressionOfInterestModal';

const MotionLink = motion(Link);

const fellowships = [
  {
    id: 'social-innovation',
    number: '01',
    tag: '2 YEARS · DEGREE-EMBEDDED',
    title: 'Diploma in Social Innovation',
    summary:
      'The flagship program. Two years embedded inside a degree at Kumaraguru Institutions, spanning engineering, management, or social work. The degree gives you disciplinary depth. REACT gives you the architecture to act on it. Both are built simultaneously. You graduate with a credential and a venture, not one or the other.',
    credential: 'Diploma in Social Innovation + Partner Degree',
    openTo: 'UG and PG students at Kumaraguru Institutions',
    applicationWindow: 'February to August · Once a year',
    // Premium rose-gold: deep crimson → warm amber
    accent: '#C0392B',
    accentRgb: '192,57,43',
    accentGradient: 'linear-gradient(135deg, #7B1E1E 0%, #C0392B 40%, #E8863A 80%, #F5C842 100%)',
    accentTopBar: 'linear-gradient(90deg, #7B1E1E, #C0392B, #E8863A, #F5C842, transparent)',
    accentHolo: 'rgba(240,130,60,0.55)',
    applyLabel: 'Apply for the Diploma in Social Innovation',
    applyHref: 'https://reactfellowship.kumaraguru.in/apply',
    applyExternal: true,
    learnLabel: 'Learn more about this program',
    learnHref: 'https://reactfellowship.kumaraguru.in/',
    learnExternal: true,
  },
  {
    id: 'social-impact',
    number: '02',
    tag: '1 YEAR · IMMERSIVE',
    title: 'Diploma in Social Entrepreneurship',
    summary:
      'The gap year with a permanent outcome. One year, full-time, intensive. The complete REACT methodology from field immersion to venture registration — for post graduates who want to go deep on a real problem before their next chapter. Open to any post graduate or working professional from any institution anywhere in the world. No host degree required.',
    credential: 'Diploma in Social Entrepreneurship',
    openTo: 'Postgraduates and working professionals, anywhere in the world',
    applicationWindow: 'February to August · Once a year',
    // Premium ocean-sapphire: deep navy → electric cyan
    accent: '#0A4FCC',
    accentRgb: '10,79,204',
    accentGradient: 'linear-gradient(135deg, #0A1A5C 0%, #0A4FCC 40%, #0EA5C8 80%, #22D3EE 100%)',
    accentTopBar: 'linear-gradient(90deg, #0A1A5C, #0A4FCC, #0EA5C8, #22D3EE, transparent)',
    accentHolo: 'rgba(34,211,238,0.55)',
    applyLabel: 'Apply for the Diploma in Social Entrepreneurship',
    applyHref: '/fellowship/social-impact-fellowship/apply',
    applyExternal: false,
    learnLabel: 'Learn more about this program',
    learnHref: '/fellowship/social-impact-fellowship',
    learnExternal: false,
  },
];

/* ── Holographic sweep keyframes injected once ─────────────────
   The ::before pseudo-element sweeps a prismatic gradient across
   the card on hover, exactly like the reference — adapted to work
   inside React without a separate CSS file.
   ───────────────────────────────────────────────────────────── */
const HOLO_STYLE = `
  .fap-card-shell {
    position: relative;
    overflow: hidden;
  }
  .fap-card-shell::before {
    content: '';
    position: absolute;
    top: -60%;
    left: -60%;
    width: 220%;
    height: 220%;
    background: linear-gradient(
      0deg,
      transparent,
      transparent 28%,
      rgba(255,255,255,0.06) 35%,
      rgba(255,255,255,0.13) 50%,
      rgba(255,255,255,0.06) 65%,
      transparent 72%,
      transparent
    );
    transform: rotate(-45deg) translateY(-100%);
    transition: transform 0.75s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease;
    opacity: 0;
    pointer-events: none;
    z-index: 25;
  }
  .fap-card-shell:hover::before {
    opacity: 1;
    transform: rotate(-45deg) translateY(60%);
  }
  .fap-card-shell::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      120deg,
      transparent 30%,
      rgba(255,255,255,0.04) 50%,
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
    z-index: 24;
    border-radius: inherit;
  }
  .fap-card-shell:hover::after {
    opacity: 1;
  }
`;

/* ─────────────────────────────────────────────────────────────
   "ENVELOPE UNFOLD" — UNIQUE ENTRY ANIMATION
   
   Stage 1: A thin accent-coloured line (the card's top border)
            materialises at the card's vertical centre.
   Stage 2: The card unfolds upward AND downward from that line
            (scaleY 0 → 1, originY 50%), while opacity rises.
   Stage 3: Once the card shell is fully open, the inner content
            cascades downward row-by-row — tag, title, divider,
            summary, meta, buttons — like a letter sliding out.
   
   The two cards are staggered: card 1 unfolds first, card 2
   follows 0.3s later, giving a formal sequential reveal.
   ───────────────────────────────────────────────────────────── */

/* Container orchestrator — staggers the two children */
const orchestrator = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
};

/* The card shell unfolds vertically from its centre line */
const cardUnfold = {
  hidden: {
    scaleY: 0,
    opacity: 0,
  },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      scaleY: {
        duration: 0.45,
        ease: [0.34, 1.56, 0.64, 1],
      },
      opacity: {
        duration: 0.25,
        ease: 'easeOut',
      },
      staggerChildren: 0.04,
      delayChildren: 0.25,
    },
  },
};


/* Each inner content row slides down + fades in */
const contentRow = {
  hidden: {
    opacity: 0,
    y: -12,
    filter: 'blur(3px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* The accent line that appears first — a "seal" that breaks open */
const sealLine = {
  hidden: {
    scaleX: 0,
    opacity: 0,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ─────────────────────────────────────────────────────────────
   FELLOWSHIP CARD
   Envelope-unfold entry + hover-to-center spotlight.
   ───────────────────────────────────────────────────────────── */
function FellowshipCard({ f, index, isHovered, isSiblingHovered, onHover, onLeave }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [3, -3]);
  const rotateY = useTransform(mouseX, [0, 1], [-3, 3]);

  function handleMouseMove(e) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <>
      {/* Inject holographic CSS once per card (idempotent via data-attr) */}
      <style dangerouslySetInnerHTML={{ __html: HOLO_STYLE }} />
      {/* Outer wrapper handles hover spotlight positioning */}
      <motion.div
      ref={cardRef}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onMouseMove={handleMouseMove}
      className="relative flex flex-col rounded-2xl overflow-visible"
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d',
        zIndex: isHovered ? 20 : 1,
      }}
      animate={{
        scale: isHovered ? 1.08 : isSiblingHovered ? 0.88 : 1,
        opacity: isSiblingHovered ? 0.35 : 1,
        filter: isSiblingHovered ? 'blur(3px) saturate(0.5)' : 'blur(0px) saturate(1)',
        x: isHovered ? (index === 0 ? '18%' : '-18%') : 0,
        y: isHovered ? -8 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 180,
        damping: 22,
        mass: 0.8,
      }}
    >
      {/* ── The card that unfolds ── */}
      <motion.div
        variants={cardUnfold}
        className="fap-card-shell relative flex flex-col rounded-2xl overflow-hidden"
        style={{
          transformOrigin: '50% 50%',
          background: '#ffffff',
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
          border: `1.5px solid rgba(${f.accentRgb}, ${isHovered ? 0.6 : 0.18})`,
          boxShadow: isHovered
            ? `0 0 0 1.5px rgba(${f.accentRgb}, 0.25),
               0 0 70px rgba(${f.accentRgb}, 0.3),
               0 40px 90px rgba(${f.accentRgb}, 0.18),
               0 12px 32px rgba(0,0,0,0.12),
               inset 0 1px 0 rgba(255,255,255,0.95)`
            : `0 2px 16px rgba(0,0,0,0.07),
               0 1px 3px rgba(0,0,0,0.04),
               inset 0 1px 0 rgba(255,255,255,0.9)`,
          transition: 'box-shadow 0.5s ease, border-color 0.5s ease',
        }}
      >
        {/* Accent top bar — premium gradient seal */}
        <motion.div
          variants={sealLine}
          className="h-[4px] w-full shrink-0"
          style={{
            transformOrigin: index === 0 ? '0% 50%' : '100% 50%',
            background: f.accentTopBar,
          }}
        />

        {/* Hover spotlight gradient overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-20 rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                background: `radial-gradient(ellipse at 50% 0%, rgba(${f.accentRgb}, 0.06) 0%, transparent 60%)`,
              }}
            />
          )}
        </AnimatePresence>

        {/* Watermark number */}
        <motion.span
          className="absolute bottom-4 right-4 font-black leading-none select-none pointer-events-none"
          style={{
            fontSize: '9rem',
            lineHeight: 1,
            userSelect: 'none',
          }}
          animate={{
            color: isHovered
              ? `rgba(${f.accentRgb}, 0.12)`
              : `rgba(${f.accentRgb}, 0.06)`,
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          {f.number}
        </motion.span>

        {/* ── Inner content: each row cascades in after unfold ── */}
        <div className="relative flex flex-col flex-1 p-7 xl:p-9">

          {/* Tag pill — premium gradient text + tinted bg */}
          <motion.span
            variants={contentRow}
            className="self-start text-[10px] font-black uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-5"
            style={{
              background: `rgba(${f.accentRgb}, 0.1)`,
              border: `1px solid rgba(${f.accentRgb}, 0.25)`,
              color: f.accent,
            }}
          >
            {f.tag}
          </motion.span>

          {/* Title */}
          <motion.h2
            variants={contentRow}
            className="text-[1.55rem] xl:text-[1.75rem] font-bold text-gray-900 leading-tight mb-3"
          >
            {f.title}
          </motion.h2>

          {/* Accent divider — gradient bar */}
          <motion.div
            variants={contentRow}
            className="mb-5 h-[3px] w-10 rounded-full"
            style={{ background: f.accentGradient }}
          />

          {/* Summary */}
          <motion.p
            variants={contentRow}
            className="text-[13.5px] leading-relaxed text-gray-500 mb-7 flex-1"
          >
            {f.summary}
          </motion.p>

          {/* Meta rows */}
          <motion.div variants={contentRow} className="space-y-2.5 mb-8">
            {[
              { Icon: Award, text: f.credential },
              { Icon: Users, text: f.openTo },
              { Icon: Calendar, text: f.applicationWindow },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-start gap-2.5">
                <Icon
                  className="h-[15px] w-[15px] mt-0.5 shrink-0"
                  style={{ color: `rgba(${f.accentRgb}, 0.55)` }}
                  aria-hidden="true"
                />
                <span className="text-[13px] text-gray-500 leading-snug">{text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={contentRow} className="flex flex-row gap-3">
            {/* Apply — premium gradient button */}
            {f.applyExternal ? (
              <motion.a
                href={f.applyHref}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-bold text-white"
                style={{ background: f.accentGradient, boxShadow: `0 4px 18px rgba(${f.accentRgb}, 0.35)` }}
                whileHover={{ scale: 1.02, boxShadow: `0 6px 24px rgba(${f.accentRgb}, 0.5)` }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                Apply
                <ArrowRight className="h-[13px] w-[13px]" aria-hidden="true" />
              </motion.a>
            ) : (
              <MotionLink
                to={f.applyHref}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-bold text-white"
                style={{ background: f.accentGradient, boxShadow: `0 4px 18px rgba(${f.accentRgb}, 0.35)` }}
                whileHover={{ scale: 1.02, boxShadow: `0 6px 24px rgba(${f.accentRgb}, 0.5)` }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                Apply
                <ArrowRight className="h-[13px] w-[13px]" aria-hidden="true" />
              </MotionLink>
            )}

            {/* Learn more */}
            {f.learnExternal ? (
              <motion.a
                href={f.learnHref}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold"
                style={{
                  border: `1.5px solid rgba(${f.accentRgb}, 0.4)`,
                  color: f.accent,
                  background: 'transparent',
                }}
                whileHover={{ backgroundColor: `rgba(${f.accentRgb}, 0.08)`, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                Learn more
              </motion.a>
            ) : (
              <MotionLink
                to={f.learnHref}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold"
                style={{
                  border: `1.5px solid rgba(${f.accentRgb}, 0.4)`,
                  color: f.accent,
                  background: 'transparent',
                }}
                whileHover={{ backgroundColor: `rgba(${f.accentRgb}, 0.08)`, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                Learn more
              </MotionLink>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   PAGE
   ───────────────────────────────────────────────────────────── */
export default function FellowshipApplyPage() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [eoiOpen, setEoiOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Subtle accent wash at top */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 35% at 10% 0%, rgba(231,103,88,0.05) 0%, transparent 60%),' +
            'radial-gradient(ellipse 50% 35% at 90% 0%, rgba(74,143,231,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col px-6 md:px-12 lg:px-20 pt-28 pb-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <p
            className="text-[10px] font-black uppercase tracking-[0.32em] mb-4"
            style={{ color: '#E76758' }}
          >
            REACT Centre · Apply
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.08]"
          >
            Choose your fellowship.
          </h1>
          <p
            className="mt-5 text-gray-500 text-base md:text-lg leading-relaxed max-w-xl"
          >
            Two programs. One methodology. Select the track that fits where you are now.
          </p>
        </motion.div>

        {/* Cards — envelope-unfold entry + hover spotlight */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-7 xl:gap-10 max-w-6xl w-full"
          style={{ perspective: '1400px' }}
          variants={orchestrator}
          initial="hidden"
          animate="visible"
        >
          {fellowships.map((f, i) => (
            <FellowshipCard
              key={f.id}
              f={f}
              index={i}
              isHovered={hoveredIndex === i}
              isSiblingHovered={hoveredIndex !== null && hoveredIndex !== i}
              onHover={() => setHoveredIndex(i)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </motion.div>

        {/* Expression of interest */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 max-w-6xl w-full rounded-2xl border border-gray-200 bg-gray-50/60 px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="max-w-xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Interested in Joining?</h2>
            <p className="mt-2 text-sm md:text-[15px] text-gray-500 leading-relaxed">
              Share your details and the program you're drawn to, and our team will reach out with the right next steps for you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEoiOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg, #7B1E1E 0%, #C0392B 40%, #E8863A 80%, #F5C842 100%)' }}
          >
            Express your interest
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-10"
        >
          <Link
            to="/programmes"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E05C3A]/25 bg-[#E05C3A]/[0.08] px-7 py-3 text-sm font-semibold text-[#E05C3A] transition-colors hover:border-[#E05C3A]/40 hover:bg-[#E05C3A]/[0.14]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            View all programs
          </Link>
        </motion.div>
      </div>

      <ExpressionOfInterestModal open={eoiOpen} onClose={() => setEoiOpen(false)} />
    </div>
  );
}
