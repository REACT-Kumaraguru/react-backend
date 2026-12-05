import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useAnimation,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import { ArrowRight, Globe, BadgeCheck, Linkedin, Cog, Lightbulb, Users, TrendingUp, Microscope, Building2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Assets ──────────────────────────────────────────────────────────────────
import Video from '../../assets/videos/video-hero.mp4';

// People (Testimonials)
import Jana from '../../assets/people/Janarthanan.jpg';
import Nandeesh from '../../assets/people/Nandeesh.jpg';
import Sangeetha from '../../assets/people/sangeetha.jpeg';
import Sivakeerthana from '../../assets/people/Sivakeerthana.jpg';

// Partner / Collaborator logos
import EzhuminLogo from '../../assets/logos/partners/ezhumin-foundation.png';
import SenjolaiTrustLogo from '../../assets/logos/partners/senjolai-trust.png';
import WwoofLogo from '../../assets/logos/partners/wwoof-india.png';
import DakshinaChitraLogo from '../../assets/logos/partners/dakshina-chitra.jpg';
import RebootWellnessLogo from '../../assets/logos/partners/reboot-wellness.png';
import KeystoneLogo from '../../assets/logos/partners/keystone-foundation.png';
import ProtoVillageLogo from '../../assets/logos/partners/protovillage.jpeg';

// ── CONFIG ───────────────────────────────────────────────────────────────────
const CENTRE_NAME = 'Centre for RIACT';

// ── SVG DOMAIN ICONS ─────────────────────────────────────────────────────────
function AgricultureIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 35V18" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 18C20 10 12 6 6 8" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 18C20 10 28 6 34 8" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 24C17 23 14 21 12 17" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 24C23 23 26 21 28 17" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function HealthIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 32C20 32 6 24 6 14C6 10 9 7 13 7C16 7 18.5 8.5 20 11C21.5 8.5 24 7 27 7C31 7 34 10 34 14C34 24 20 32 20 32Z" stroke="#9F1239" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 20H18L20 15L22 25L24 20H26" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EnvironmentIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 34V20" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 20C20 12 10 6 6 6C6 6 8 16 20 20" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 20C20 12 30 6 34 6C34 6 32 16 20 20" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M10 32C13 29 16 28 20 30C24 32 27 31 30 28" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CultureIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <circle cx="20" cy="20" r="13" stroke="#5B21B6" strokeWidth="2.5" />
      <path d="M10 20H30" stroke="#5B21B6" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C20 7 14 13 14 20C14 27 20 33 20 33" stroke="#5B21B6" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C20 7 26 13 26 20C26 27 20 33 20 33" stroke="#5B21B6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CommunityIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M8 20L20 8L32 20V34H24V26H16V34H8V20Z" stroke="#0C4A6E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="17" r="2.5" stroke="#0C4A6E" strokeWidth="2" />
    </svg>
  );
}

function EducationIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M6 15L20 8L34 15L20 22L6 15Z" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 15V25" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 19V28C12 28 15 32 20 32C25 32 28 28 28 28V19" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── DATA ─────────────────────────────────────────────────────────────────────

const collaborators = [
  { name: 'Ezhumin Foundation', logo: EzhuminLogo, link: 'https://ezhumin.org/' },
  { name: 'Senjolai Trust', logo: SenjolaiTrustLogo },
  { name: 'WWOOF India', logo: WwoofLogo, link: 'https://wwoofindia.org/' },
];

const orgPartners = [
  { name: 'DakshinaChitra Foundation', logo: DakshinaChitraLogo, link: 'https://www.dakshinachitra.net/' },
  { name: 'Reboot Wellness', logo: RebootWellnessLogo, link: 'https://reboot-wellness.com/' },
  { name: 'Keystone Foundation', logo: KeystoneLogo, link: 'https://keystone-foundation.org/', logoClassName: 'w-full max-w-none scale-125 translate-y-2' },
  { name: 'ProtoVillage', logo: ProtoVillageLogo, link: 'https://www.protovillage.org/' },
];

const testimonials = [
  {
    name: 'Janarthanan V',
    title: 'Chevening Scholar, Imperial College London',
    quote: "Working in policy and grassroots innovation, I've always believed in the power of field-based education. RIACT is the first program I've seen that truly embodies that vision.",
    img: Jana,
    linkedin: 'https://www.linkedin.com/in/connectwithjana/',
  },
  {
    name: 'Sivakeerthana',
    title: 'R and D Engineer (Zoho Corp)',
    quote: "As someone immersed in applied research, I've been waiting to see a program that connects students to the real world meaningfully. RIACT does that with clarity and conviction.",
    img: Sivakeerthana,
    linkedin: 'https://www.linkedin.com/in/sivakeerthana/',
  },
  {
    name: 'Sangeetha',
    title: 'Professor',
    quote: "For years, I've watched students struggle to connect theory with the reality outside. RIACT filled that gap in the most profound way. It brings back meaning to education.",
    img: Sangeetha,
    linkedin: 'https://www.linkedin.com/in/dr-sangeetha-n-ab397258/',
  },
  {
    name: 'Nandeeswaran',
    title: 'Staff',
    quote: "We built a working prototype with farmers. Not for them, but with them. That experience taught me more than any textbook ever could.",
    img: Nandeesh,
    linkedin: 'https://www.linkedin.com/in/nandeeswaran-k/',
  },
];

const featuredProjects = [
  {
    name: 'Flushable Napkin',
    domain: 'Health and Wellbeing',
    stripGradient: 'linear-gradient(180deg, #fb7185, #be123c)',
    domainColor: 'bg-rose-100 text-rose-800',
    desc: 'A biodegradable, flushable sanitary napkin co-developed with rural women to improve menstrual hygiene while addressing challenges in safe and sustainable waste disposal.',
    link: '/projects',
    accentColor: '#9F1239',
    stack: ['Biodegradable Materials', 'Field Co-design', 'Waste Systems'],
    pastel: '#ffe4e6',
    pastelDeep: '#fecdd3',
  },
  {
    name: 'Modular Solar Drying sheet',
    domain: 'Environment and Climate',
    domainColor: 'bg-emerald-100 text-emerald-800',
    desc: 'A modular solar drying technology designed to harness solar energy for efficient drying and preservation, supporting sustainable post-harvest processing in resource-constrained communities.',
    link: '/projects/therbel',
    accentColor: '#065F46',
    stack: ['Photothermal Materials', 'Passive Heat', 'Portable Deployment'],
    pastel: '#d1fae5',
    pastelDeep: '#a7f3d0',
    stripGradient: 'linear-gradient(180deg, #34d399, #065F46)',
  },
  {
    name: 'Mushroom Farming',
    domain: 'Agriculture and Food Systems',
    domainColor: 'bg-amber-100 text-amber-800',
    desc: 'A low-cost mushroom cultivation system designed with smallholder farmers to improve productivity, diversify livelihoods, and enhance nutritional outcomes.',
    link: '/projects',
    accentColor: '#92400E',
    stack: ['Low-cost Cultivation', 'Farmer Training', 'Bio Inputs'],
    pastel: '#fef3c7',
    pastelDeep: '#fde68a',
    stripGradient: 'linear-gradient(180deg, #fbbf24, #92400E)',
  },
  {
    name: 'Shrimp Farming',
    domain: 'Agriculture and Food Systems',
    domainColor: 'bg-orange-100 text-orange-800',
    desc: 'An automated shrimp feeding system developed with coastal farming communities to reduce feed wastage, improve farming efficiency, and increase yield.',
    link: '/projects/shrimpfeeder',
    accentColor: '#9A3412',
    stack: ['Embedded Systems', 'Automation', 'Sensor Hardware'],
    pastel: '#ffedd5',
    pastelDeep: '#fed7aa',
    stripGradient: 'linear-gradient(180deg, #fb923c, #9A3412)',
  },
  {
    name: 'VR Simulator',
    domain: 'Education and Livelihood',
    domainColor: 'bg-violet-100 text-violet-800',
    desc: 'A virtual reality training simulator co-designed with students and industry partners to enhance vocational skill development through immersive learning experiences.',
    stack: ['VR Training', 'Ophthalmology', 'Performance Analytics'],
    link: '/projects/vrsimulator',
    accentColor: '#5B21B6',
    pastel: '#ede9fe',
    pastelDeep: '#ddd6fe',
    stripGradient: 'linear-gradient(180deg, #a78bfa, #5B21B6)',
  },
];

const programmes = [
  {
    title: 'Diploma in Social Innovation',
    duration: 'Two years',
    credential: "Diploma in Social Innovation + Partner Master's degree from KI",
    eligibility: 'For UG and PG students from Kumaraguru Institutions',
    tag: 'Flagship',
    link: '/fellowship/social-innovation-fellowship',
    externalLink: 'https://reactfellowship.kumaraguru.in/',
    accentColor: '#F59E0B',
    cardBg: '#160e00',
    conicColors: '#f59e0b 0%, #f97316 22%, #fbbf24 50%, #ef4444 75%, #f59e0b 100%',
  },
  {
    title: 'Diploma in Social Entrepreneurship',
    duration: 'One year',
    credential: 'Diploma in Social Entrepreneurship',
    eligibility: 'Postgraduates and working professionals, anywhere in the world',
    tag: null,
    link: '/fellowship/social-entrepreneurship',
    accentColor: '#38BDF8',
    cardBg: '#001826',
    conicColors: '#38bdf8 0%, #0ea5e9 22%, #7dd3fc 50%, #6366f1 75%, #38bdf8 100%',
  },
  {
    title: 'Social Innovation Certification',
    duration: 'One semester',
    credential: 'Certification in Social Innovation',
    eligibility: 'Any current student at any institution.',
    tag: null,
    link: '/fellowship/social-innovation-certification',
    accentColor: '#A78BFA',
    cardBg: '#0c0020',
    conicColors: '#a78bfa 0%, #7c3aed 22%, #c4b5fd 50%, #ec4899 75%, #a78bfa 100%',
  },
  {
    title: 'Field Internship',
    duration: 'Variable duration',
    credential: 'Internship Certificate ',
    eligibility: 'For students and early-career professionals.',
    tag: 'Rolling',
    link: '/fellowship/field-internship',
    accentColor: '#34D399',
    cardBg: '#001a0e',
    conicColors: '#34d399 0%, #10b981 22%, #6ee7b7 50%, #06b6d4 75%, #34d399 100%',
  },
];

// ── SHARED HELPERS ────────────────────────────────────────────────────────────

// 3D tilt card hook
function use3DTilt() {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glare: { x: 50, y: 50 } });

  const onMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / (rect.height / 2)) * -12;
    const ry = ((e.clientX - cx) / (rect.width / 2)) * 12;
    const glareX = ((e.clientX - rect.left) / rect.width) * 100;
    const glareY = ((e.clientY - rect.top) / rect.height) * 100;
    setTilt({ x: rx, y: ry, glare: { x: glareX, y: glareY } });
  }, []);

  const onMouseLeave = useCallback(() => setTilt({ x: 0, y: 0, glare: { x: 50, y: 50 } }), []);

  return { ref, tilt, onMouseMove, onMouseLeave };
}

// ── SECTION COMPONENTS ────────────────────────────────────────────────────────

const BREATH_ANIMATION = {
  scale: [1, 1.022, 1],
  transition: { duration: 4.2, ease: 'easeInOut', repeat: Infinity },
};

/* ── S01: Hero ── */
function HeroSection() {
  const [shimmerReady, setShimmerReady] = useState(false);
  const breathControls = useAnimation();
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const breathingStartedRef = useRef(false);

  // cubic-bezier(0.22, 1, 0.36, 1) — smooth overshoot-free ease-out
  const E = [0.22, 1, 0.36, 1];

  // After the last line fully settles: start breathing + fire shimmer
  const onLine3Done = useCallback(() => {
    setShimmerReady(true);
    breathingStartedRef.current = true;
    breathControls.start(BREATH_ANIMATION);
  }, [breathControls]);

  // The breathing loop repeats forever once started — pause it while the hero
  // is scrolled out of view instead of letting it tick on the main thread for
  // the rest of the session, and resume the instant it's back in view.
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (!breathingStartedRef.current) return;
        if (self.isActive) breathControls.start(BREATH_ANIMATION);
        else breathControls.stop();
      },
    });

    return () => st.kill();
  }, [breathControls]);

  return (
    <section
      ref={heroRef}
      id="home-hero"
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center pt-24 sm:pt-15 pb-16"
      style={{ scrollSnapAlign: 'start' }}
    >
      {/* ── Background — completely untouched ── */}
      <motion.video
        ref={videoRef}
        src={Video} autoPlay loop muted playsInline preload="auto" fetchPriority="high"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.38 }}
        onAnimationComplete={() => { if (videoRef.current) videoRef.current.style.willChange = 'auto'; }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ willChange: 'transform, opacity', transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
      />
      <motion.div
        className="absolute inset-0 bg-gray-950"
        initial={{ opacity: 0 }} animate={{ opacity: 0.68 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65" />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}
      />

      {/* ── Text content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto">

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.1, ease: E }}
          className="text-xs sm:text-sm tracking-[0.28em] uppercase font-bold mt-6 mb-6"
          style={{ color: '#D97706' }}
        >
          {CENTRE_NAME} · Kumaraguru Institutions, Coimbatore
        </motion.p>

        {/* ── Heading ──────────────────────────────────────────────────────────
             Each span uses display:block so CSS transforms actually apply.
             (Browsers silently ignore translateY / scale on inline elements.)
             breathControls wraps all three lines in one breathing container.
             ──────────────────────────────────────────────────────────────── */}
        <div className="relative mb-8">
          <motion.div animate={breathControls} style={{ originX: '50%', originY: '50%' }}>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.08]"
              style={{ fontWeight: 900, letterSpacing: '-0.02em' }}
            >
              {/* LINE 1 */}
              <motion.span
                initial={{ opacity: 0, y: 80, scale: 0.45, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.95, delay: 0.3, ease: E }}
                style={{ display: 'block', textShadow: '0 4px 48px rgba(0,0,0,0.7)' }}
              >
                Where real problems meet
              </motion.span>

              {/* LINE 2 — orange + strong glow burst then fade */}
              <motion.span
                initial={{ opacity: 0, y: 80, scale: 0.45, filter: 'blur(12px)' }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                  textShadow: [
                    '0 0 0px   rgba(217,119,6,0)',
                    '0 0 60px  rgba(217,119,6,0.95)',
                    '0 0 0px   rgba(217,119,6,0)',
                  ],
                }}
                transition={{
                  opacity: { duration: 0.95, delay: 0.48, ease: E },
                  y: { duration: 0.95, delay: 0.48, ease: E },
                  scale: { duration: 0.95, delay: 0.48, ease: E },
                  filter: { duration: 0.95, delay: 0.48, ease: E },
                  textShadow: { duration: 2.6, delay: 0.48, ease: 'easeOut', times: [0, 0.28, 1] },
                }}
                style={{ display: 'block', color: '#D97706' }}
              >
                people willing
              </motion.span>

              {/* LINE 3 — fires breathing + shimmer when complete */}
              <motion.span
                initial={{ opacity: 0, y: 80, scale: 0.45, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.95, delay: 0.66, ease: E }}
                style={{ display: 'block', textShadow: '0 4px 48px rgba(0,0,0,0.7)' }}
                onAnimationComplete={onLine3Done}
              >
                to solve them.
              </motion.span>
            </h1>
          </motion.div>

          {/* One-shot cinematic glow sweep — fires once after reveal */}
          {shimmerReady && (
            <motion.div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              initial={{ x: '-120%' }}
              animate={{ x: '210%' }}
              transition={{ duration: 0.82, ease: E }}
              style={{
                background:
                  'linear-gradient(108deg, transparent 18%, rgba(255,255,255,0.14) 50%, transparent 82%)',
              }}
            />
          )}
        </div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 1.3, ease: E }}
          className="max-w-3xl text-base sm:text-lg text-white/70 leading-relaxed mb-12"
        >
          RIACT - Research Institute for Applied Collaborative Transformation - is a centre where learning happens through doing, innovation happens through collaboration, and lasting change begins by working alongside the people who live the problem.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 1.5, ease: E }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link to="/about">
            <button className="px-9 py-4 border-2 border-white/50 text-white font-bold text-sm uppercase tracking-widest rounded-full hover:border-amber-500 hover:text-amber-500 transition-all duration-300 hover:-translate-y-1">
              What is RIACT?
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* ── RIACT acronym items ── */
const reactPrinciples = [
  {
    letter: 'R',
    word: 'esearch',
    desc: 'Because the most meaningful innovations begin with rigorous inquiry into challenges where they exist in communities, industries, and everyday life.',
    Icon: Microscope,
  },
  {
    letter: 'I',
    word: 'nstitute',
    desc: 'Because solving complex problems requires a lasting home for the disciplined integration of science, technology, design, and systems thinking.',
    Icon: Building2,
  },
  {
    letter: 'A',
    word: 'pplied',
    desc: 'Because knowledge creates value only when it is translated into solutions that improve lives.',
    Icon: Lightbulb,
  },
  {
    letter: 'C',
    word: 'ollaborative',
    desc: 'Because lasting change is built through partnerships among communities, researchers, industry, government, and innovators.',
    Icon: Users,
  },
  {
    letter: 'T',
    word: 'ransformation',
    desc: 'Because our purpose is not simply to generate ideas, but to create measurable, lasting impact.',
    Icon: TrendingUp,
  },
];

/* Design tokens for the methodology section */
const M_ORANGE = '#F28C00';
const M_INK = '#1B1B1B';
const M_EASE = [0.22, 1, 0.36, 1];
const M_SHADOW_REST = '0 10px 30px rgba(0,0,0,0.08)';
const M_SHADOW_HOVER = '0 16px 38px rgba(0,0,0,0.11)';
const M_SHADOW_ACTIVE = '0 18px 45px rgba(0,0,0,0.14)';
const M_SURFACE = '#dee2e2';        // resting card — light theme gray
const M_SURFACE_ACTIVE = '#FFFFFF'; // selected card lifts to white

/* ── A single principle card: icon, title, always-visible 2-line description ── */
function PrincipleCard({ principle, index, isActive, onSelect }) {
  const { letter, word, desc, Icon } = principle;

  return (
    <motion.button
      type="button"
      onMouseEnter={() => onSelect(index)}
      onClick={() => onSelect(index)}
      aria-pressed={isActive}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      animate={{
        y: isActive ? -8 : 0,
        scale: isActive ? 1.03 : 1,
        boxShadow: isActive ? M_SHADOW_ACTIVE : M_SHADOW_REST,
        backgroundColor: isActive ? M_SURFACE_ACTIVE : M_SURFACE,
      }}
      variants={{
        hover: { y: -6, boxShadow: M_SHADOW_HOVER },
      }}
      transition={{
        opacity: { duration: 0.5, delay: index * 0.07, ease: M_EASE },
        boxShadow: { duration: 0.35, ease: M_EASE },
        backgroundColor: { duration: 0.35, ease: M_EASE },
        default: { type: 'spring', stiffness: 320, damping: 26, mass: 0.7 },
      }}
      className="group relative flex h-[248px] w-[280px] shrink-0 snap-start cursor-pointer flex-col items-start gap-3 overflow-hidden rounded-[18px] border border-gray-200/70 p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 md:w-auto md:shrink"
    >
      {/* left accent bar */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-full w-[3px] origin-center"
        style={{ backgroundColor: M_ORANGE }}
        animate={{ scaleY: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.35, ease: M_EASE }}
      />

      <motion.span
        aria-hidden
        className="flex h-11 w-11 items-center justify-center rounded-full"
        animate={{ backgroundColor: isActive ? M_ORANGE : '#F8F9FB' }}
        variants={{ hover: { rotate: 8 } }}
        transition={{ duration: 0.3, ease: M_EASE }}
      >
        <motion.span
          className="flex items-center justify-center"
          animate={{ color: isActive ? '#FFFFFF' : M_ORANGE }}
          transition={{ duration: 0.3, ease: M_EASE }}
        >
          <Icon size={20} strokeWidth={2} />
        </motion.span>
      </motion.span>

      <motion.h3
        className="text-[17px] font-bold leading-snug tracking-tight"
        animate={{ color: isActive ? M_INK : '#4B5563' }}
        transition={{ duration: 0.35, ease: M_EASE }}
      >
        <span style={{ color: M_ORANGE }}>{letter}</span>
        {word}
      </motion.h3>

      <motion.p
        className="text-[15px] leading-relaxed text-gray-500"
        animate={{ opacity: isActive ? 1 : 0.72 }}
        transition={{ duration: 0.35, ease: M_EASE }}
      >
        {desc}
      </motion.p>
    </motion.button>
  );
}

/* ── S02: What RIACT Is — interactive "principle ledger" + manifesto ──
   An auto-advancing editorial index: one principle is active at a time,
   its description expanding beneath a hairline rule with a ghost-letter
   watermark and a timed progress bar; pauses on hover or click. Paired
   with a refined light manifesto column. ── */
function WhatReactIsSection() {
  const STEP_MS = 3000;
  const count = reactPrinciples.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setActive((p) => (p + 1) % count), STEP_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  return (
    <section
      id="what-react-is"
      className="flex min-h-screen items-center bg-white px-6 py-24"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: M_EASE }}
          className="mb-4 flex items-center gap-3"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: M_EASE }}
            className="h-px w-8 origin-left"
            style={{ backgroundColor: M_ORANGE }}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            The Methodology
          </p>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05, ease: M_EASE }}
          className="mb-4 text-3xl font-black leading-tight md:text-4xl lg:text-5xl"
          style={{ letterSpacing: '-0.02em', color: M_INK }}
        >
          A field of action. A way of working.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: M_EASE }}
          className="mb-14 max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg"
        >
          Research Institute for Applied Collaborative Transformation. Every word is a principle.
        </motion.p>

        {/* Cards — one row on desktop, two rows on tablet, scroll carousel on mobile */}
        <div
          onMouseLeave={() => setPaused(false)}
          className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 pt-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-5"
        >
          {reactPrinciples.map((principle, i) => (
            <PrincipleCard
              key={principle.letter}
              principle={principle}
              index={i}
              isActive={i === active}
              onSelect={(idx) => { setActive(idx); setPaused(true); }}
            />
          ))}
        </div>

        {/* Information panel — animates on every selection change */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: M_EASE }}
          className="relative mt-6 overflow-hidden rounded-[22px] border border-gray-200/80 p-8 sm:p-10"
          style={{ backgroundColor: '#F8F9FB', boxShadow: M_SHADOW_REST }}
        >

          <p className="mb-8 text-[15px] leading-relaxed text-gray-500 sm:text-base">
            RIACT is a centre for real-world innovation that turns social challenges into opportunities for lasting change. By combining field-based learning, interdisciplinary collaboration, research, engineering, and venture creation, the centre builds solutions that are not only technically sound but socially relevant, economically sustainable, and capable of creating measurable impact.
          </p>

          <Link to="/about#methodology">
            <motion.span
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="group/cta inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold"
              style={{ color: M_ORANGE, boxShadow: '0 6px 18px rgba(0,0,0,0.06)' }}
            >
              About the RIACT methodology
              <ArrowRight
                size={16}
                style={{ color: M_ORANGE }}
                className="transition-transform duration-300 group-hover/cta:translate-x-1"
              />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── S06: For Partners ── */
function LogoTile({ name, logo, link, logoClassName = 'max-w-[78%]' }) {
  const Wrapper = link ? motion.a : motion.div;
  const linkProps = link ? { href: link, target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <Wrapper
      {...linkProps}
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`flex w-24 sm:w-28 shrink-0 flex-col items-center justify-center gap-2 px-2.5 py-2.5 text-center ${link ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="flex h-16 sm:h-20 items-center justify-center w-full">
        {logo ? (
          <img src={logo} alt={name} className={`max-h-full object-contain ${logoClassName}`} />
        ) : (
          <span className="text-xs font-semibold text-gray-500 leading-snug line-clamp-3">{name}</span>
        )}
      </div>
      {logo && (
        <span className="text-xs font-semibold text-gray-600 leading-snug line-clamp-2">{name}</span>
      )}
    </Wrapper>
  );
}

function PartnersSection() {
  return (
    <section
      id="for-partners"
      className="bg-white pt-28 pb-10 px-6 min-h-screen flex items-start"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-3"
            >
              For Organisations and Communities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl md:text-3xl font-black text-gray-950 mb-4 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              The centre works with partners who have real problems worth solving.
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ y: -2, boxShadow: '0 12px 24px rgba(0,0,0,0.16)' }}
                  whileTap={{ y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2 mt-2 px-7 py-3.5 bg-gray-950 text-white font-bold text-sm rounded-full hover:bg-amber-500 hover:text-black transition-colors duration-300 group"
                >
                  Partner with us
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 text-gray-700 text-sm leading-relaxed"
          >
            <p>
              RIACT works with organisations that understand social problems through lived experience and sustained engagement. Communities and field partners are not beneficiaries or project sites, they are equal collaborators in defining problems, validating ideas, testing solutions, and evaluating impact. This collaborative approach ensures that every initiative developed through the centre remains grounded in real-world needs and conditions.
            </p>
            <p>
              The centre partners with NGOs, civil society organisations, community groups, development practitioners, research institutions, and institutional funders working across its focus domains. Beyond its Programs, RIACT serves as a platform for collaboration, bringing together diverse stakeholders to advance social innovation through shared knowledge, research, and action.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 pt-5 border-t border-gray-100 grid md:grid-cols-2 gap-8"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-3">
              Collaborators
            </p>
            <div className="flex flex-wrap gap-3">
              {collaborators.map((item) => (
                <LogoTile key={item.name} name={item.name} logo={item.logo} link={item.link} />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-3">
              Partners
            </p>
            <div className="flex flex-wrap gap-3">
              {orgPartners.map((item) => (
                <LogoTile key={item.name} name={item.name} logo={item.logo} link={item.link} logoClassName={item.logoClassName} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── S07: Featured Projects — premium 3D rotating carousel ── */

const PROJECT_DOMAIN_ICON = {
  'Health and Wellbeing': HealthIcon,
  'Environment and Climate': EnvironmentIcon,
  'Agriculture and Food Systems': AgricultureIcon,
  'Culture and Creative Economy': CultureIcon,
  'Sustainable Communities': CommunityIcon,
  'Education and Livelihood': EducationIcon,
};

// True cylinder: 5 cards evenly spaced (360 / count) around a ring, all the same
// size. No card is stacked behind another — they're spread around the full circle.
function useCarouselGeometry() {
  const [geometry, setGeometry] = useState({ radius: 340, width: 260, height: 300, perspective: 1800, stagePad: 40 });

  useEffect(() => {
    function recompute() {
      const w = window.innerWidth;
      if (w < 640) {
        setGeometry({ radius: 165, width: 175, height: 230, perspective: 1050, stagePad: 20 });
      } else if (w < 1024) {
        setGeometry({ radius: 230, width: 190, height: 255, perspective: 1300, stagePad: 40 });
      } else {
        setGeometry({ radius: 340, width: 260, height: 300, perspective: 1800, stagePad: 40 });
      }
    }
    recompute();
    window.addEventListener('resize', recompute);
    return () => window.removeEventListener('resize', recompute);
  }, []);

  return geometry;
}

// Ring placement is a literal CSS transform string — rotateY(angle) translateZ(radius) —
// applied in that exact order, NOT through Framer's x/y/z/rotateY shorthand (which
// composes translate before rotate and collapses every card to the same point).
// `rotation` is a motion value derived from scroll progress, applied once on the
// shared parent stage, so the cards spin together as the page scrolls.
function ProjectCarousel3DCard({ p, angle, radius, width, height, rotation }) {
  const Icon = PROJECT_DOMAIN_ICON[p.domain] || AgricultureIcon;

  const facing = useTransform(rotation, (r) => Math.cos(((r + angle) * Math.PI) / 180));
  // Cards are invisible until they near the front (facing > 0.3), then fade in sharply.
  // At ±72° (facing ≈ 0.31) cards are nearly invisible; only the front card shows clearly.
  const opacity = useTransform(facing, [-1, 0.25, 0.65, 1], [0, 0, 1, 1], { clamp: true });
  const scale = useTransform(facing, [-1, 0.25, 0.65, 1], [0.55, 0.55, 0.9, 1], { clamp: true });
  const zIndex = useTransform(facing, (f) => Math.round(f * 100));
  const pointerEvents = useTransform(facing, (f) => (f > 0.6 ? 'auto' : 'none'));
  // Full project details only reveal once this card has rotated close to front-facing.
  const detailsOpacity = useTransform(facing, [0.65, 0.80], [0, 1], { clamp: true });

  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ scale, opacity, zIndex, borderRadius: 20, pointerEvents }}
      >
        <div
          className="relative w-full h-full rounded-[20px] overflow-hidden [backface-visibility:hidden]"
          style={{ WebkitBackfaceVisibility: 'hidden' }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '20px',
              background: `linear-gradient(150deg, ${p.pastel}, ${p.pastelDeep})`,
              overflow: 'hidden',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Background icon watermark */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.12 }}>
              <Icon className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>

            {/* Title always visible */}
            <div className="px-5 pt-5 pb-2" style={{ position: 'relative', zIndex: 2 }}>
              <h3
                className="text-gray-900 font-black"
                style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.4rem)', letterSpacing: '-0.01em', lineHeight: 1.2 }}
              >
                {p.name}
              </h3>
            </div>

            {/* Details — fade in as card reaches front; flex:1 fills remaining height */}
            <motion.div
              style={{ opacity: detailsOpacity, flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 2 }}
              className="px-5 pb-5"
            >
              <span
                className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold mb-2 mt-1 ${p.domainColor}`}
              >
                {p.domain}
              </span>
              <p className="text-gray-800 text-xs leading-relaxed" style={{ flex: 1 }}>{p.desc}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const { radius, width, height, perspective, stagePad } = useCarouselGeometry();
  const n = featuredProjects.length;
  const angleStep = 360 / n;

  // Step-function: each card occupies 1/n of scrollYProgress.
  // Hold for 88% of the segment, snap in the final 12% so each scroll = one card.
  const seg = 1 / n;
  const transitionFrac = 0.12; // 12% of each segment = transition; rest = hold
  const inputStops = [0];
  const outputStops = [0];
  for (let i = 0; i < n; i++) {
    const holdEnd = (i + 1) * seg - transitionFrac * seg;
    const snapEnd = (i + 1) * seg;
    inputStops.push(holdEnd, snapEnd);
    outputStops.push(i * angleStep, (i + 1) * angleStep);
  }
  const rawRotation = useTransform(scrollYProgress, inputStops, outputStops);
  // Stiff spring: snaps crisply to each card with no bounce
  const rotation = useSpring(rawRotation, { stiffness: 160, damping: 50, mass: 0.3 });

  // ── Swipe / drag navigation ───────────────────────────────────────────────
  const pointerStartX = useRef(null);

  const navigateCarousel = useCallback((direction) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const totalScrollable = section.scrollHeight - window.innerHeight;
    const stepSize = totalScrollable / n;
    const currentInSection = Math.max(0, window.scrollY - sectionTop);
    const currentStep = Math.round(currentInSection / stepSize);
    const targetStep = Math.min(Math.max(currentStep + direction, 0), n - 1);
    // Instant scroll — spring on rawRotation handles the smooth card revolution
    window.scrollTo(0, sectionTop + targetStep * stepSize);
  }, [n]);

  const handleMouseDown = useCallback((e) => { pointerStartX.current = e.clientX; }, []);
  const handleMouseUp = useCallback((e) => {
    if (pointerStartX.current === null) return;
    const delta = pointerStartX.current - e.clientX;
    pointerStartX.current = null;
    if (Math.abs(delta) < 40) return;
    navigateCarousel(delta > 0 ? 1 : -1);
  }, [navigateCarousel]);

  const handleTouchStart = useCallback((e) => { pointerStartX.current = e.touches[0].clientX; }, []);
  const handleTouchEnd = useCallback((e) => {
    if (pointerStartX.current === null) return;
    const delta = pointerStartX.current - e.changedTouches[0].clientX;
    pointerStartX.current = null;
    if (Math.abs(delta) < 40) return;
    navigateCarousel(delta > 0 ? 1 : -1);
  }, [navigateCarousel]);

  return (
    <section
      id="featured-projects"
      ref={sectionRef}
      className="relative bg-white"
      style={{ scrollSnapAlign: 'start', minHeight: '700vh' }}
    >
      {/* Mobile only: text in normal scroll flow so the card is fully visible when pinning */}
      <div className="sm:hidden px-6 pt-20 pb-8 bg-white relative z-10">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-2">
          Built Inside the Centre
        </p>
        <h2 className="text-2xl font-black text-gray-950 mb-2" style={{ letterSpacing: '-0.02em' }}>
          These are projects that became something more.
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          These projects reflect how RIACT transforms real-world challenges into practical, scalable solutions. Developed through interdisciplinary collaboration and the RIACT methodology, each innovation is grounded in field research, validated with users, and refined for real-world application.
        </p>
        <Link to="/projects">
          <span
            className="group/cta inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold"
            style={{ color: 'black', boxShadow: '0 6px 18px rgba(0,0,0,0.06)' }}
          >
            View Projects
            <ArrowRight size={16} style={{ color: 'black' }} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
          </span>
        </Link>
      </div>

      <div
        className="sticky top-0 min-h-screen flex flex-col justify-center px-6 pb-8 pt-16 sm:pt-20"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="max-w-6xl mx-auto w-full">

          {/* Desktop only: text inside the sticky container */}
          <div className="hidden sm:block">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-3">
              Built Inside the Centre
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-black text-gray-950 mb-2"
              style={{ letterSpacing: '-0.02em' }}
            >
              These are projects that became something more.
            </motion.h2>
            <p className="text-gray-600 text-base mb-3 max-w-2xl leading-relaxed">
              These projects reflect how RIACT transforms real-world challenges into practical, scalable solutions. Developed through interdisciplinary collaboration and the RIACT methodology, each innovation is grounded in field research, validated with users, and refined for real-world application.
            </p>
            <Link to="/projects">
              <motion.span
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                className="group/cta inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold mb-2"
                style={{ color: 'black', boxShadow: '0 6px 18px rgba(0,0,0,0.06)' }}
              >
                View Projects
                <ArrowRight size={16} style={{ color: 'black' }} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
              </motion.span>
            </Link>
          </div>

          {/* Carousel — both mobile and desktop */}
          <div className="relative mx-auto -mt-4 sm:-mt-6" style={{ perspective, height: height + stagePad, width: '100%' }}>
            <motion.div className="absolute inset-0" style={{ rotateY: rotation, transformStyle: 'preserve-3d' }}>
              {featuredProjects.map((p, i) => (
                <ProjectCarousel3DCard
                  key={p.name}
                  p={p}
                  angle={i * angleStep}
                  radius={radius}
                  width={width}
                  height={height}
                  rotation={rotation}
                />
              ))}
            </motion.div>

            {/* Left arrow — sits just left of the front card */}
            <button
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => navigateCarousel(-1)}
              aria-label="Previous project"
              style={{
                position: 'absolute',
                left: `calc(50% - ${width / 2 + 84}px)`,
                bottom: 12,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '2px solid #D1D5DB',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = '#111827'; e.currentTarget.style.background = '#F9FAFB'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.background = 'white'; }}
            >
              <ArrowRight size={18} color="#374151" style={{ transform: 'rotate(180deg)' }} />
            </button>

            {/* Right arrow — sits just right of the front card */}
            <button
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => navigateCarousel(1)}
              aria-label="Next project"
              style={{
                position: 'absolute',
                left: `calc(50% + ${width / 2 + 40}px)`,
                bottom: 12,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '2px solid #D1D5DB',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = '#111827'; e.currentTarget.style.background = '#F9FAFB'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.background = 'white'; }}
            >
              <ArrowRight size={18} color="#374151" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ── S08: Testimonials ── */

// Dark glass card used inside the scroll-driven zig-zag layout
function TestimonialDarkCard({ item }) {
  return (
    <div
      className="relative flex flex-col h-full rounded-2xl"
      style={{
        background: '#0a0a0b',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: 'clamp(20px, 2.4vw, 28px)',
        boxShadow: '0 24px 48px rgba(0,0,0,0.35)',
      }}
    >
      <p
        className="text-white/90 italic"
        style={{ flex: 1, fontSize: 'clamp(14px, 1.25vw, 18px)', lineHeight: 1.55 }}
      >
        "{item.quote}"
      </p>

      <div
        className="flex items-center justify-between gap-3 mt-4 pt-4"
        style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="flex-shrink-0 object-cover"
            style={{ width: 48, height: 48, borderRadius: 9 }}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-white text-[15px] leading-tight">{item.name}</p>
              <BadgeCheck size={14} className="flex-shrink-0 text-amber-500" />
            </div>
            <p className="text-[13px] text-white/50 leading-snug mt-0.5">{item.title}</p>
          </div>
        </div>

        <a
          href={item.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 text-white/40 hover:text-[#0A66C2] transition-colors duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <Linkedin size={18} />
        </a>
      </div>
    </div>
  );
}

// Static, non-animated fallback for prefers-reduced-motion
function StaticTestimonialsList({ testimonials }) {
  return (
    <div className="flex flex-col gap-5 max-w-xl mx-auto px-6">
      {testimonials.map((item, i) => (
        <TestimonialDarkCard key={i} item={item} />
      ))}
    </div>
  );
}

// Slot placement: alternating left / right / center / right / left, with
// variable heights + offsets to create overlap and rhythm between cards.
const TESTIMONIAL_SLOTS = [
  { justify: 'flex-start', minHeight: 'clamp(160px, 20vh, 240px)', marginTop: '0vh' },
  { justify: 'flex-end', minHeight: 'clamp(160px, 20vh, 240px)', marginTop: '3vh' },
  { justify: 'flex-start', minHeight: 'clamp(160px, 20vh, 240px)', marginTop: '3vh' },
  { justify: 'flex-end', minHeight: 'clamp(160px, 20vh, 240px)', marginTop: '3vh' },
  { justify: 'flex-start', minHeight: 'clamp(160px, 20vh, 240px)', marginTop: '3vh' },
];

const WATERMARK_PHRASE = 'Testimonials — Voices of RIACT — ';

function ScrollDrivenTestimonials({ testimonials }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const watermarkRef = useRef(null);
  const slotRefs = useRef([]);
  const cardRefs = useRef([]);
  const frostRefs = useRef([]);

  useLayoutEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // This marquee loops forever — pause it while the section is scrolled
      // out of view instead of ticking on the main thread for no visible
      // benefit, and resume from the same spot (not restart) once back in view.
      gsap.to(watermarkRef.current, {
        xPercent: -50,
        duration: 36,
        ease: 'none',
        repeat: -1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          toggleActions: 'play pause resume pause',
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: bgRef.current,
        pinSpacing: false,
        anticipatePin: 1,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
      });

      TESTIMONIAL_SLOTS.forEach((slot, i) => {
        const slotEl = slotRefs.current[i];
        const cardEl = cardRefs.current[i];
        const frostEl = frostRefs.current[i];
        if (!slotEl || !cardEl) return;

        const sign = slot.justify === 'flex-start' ? -1 : slot.justify === 'flex-end' ? 1 : 0;
        const enterRotateY = sign * (isMobile ? 0 : 6);
        const exitRotateY = -sign * (isMobile ? 0 : 4);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: slotEl,
            start: 'top 90%',
            end: 'bottom 18%',
            scrub: 0.8,
          },
        });

        tl.fromTo(
          cardEl,
          {
            y: 110,
            opacity: 1,
            scale: 0.94,
            rotateX: isMobile ? 8 : 14,
            rotateY: enterRotateY,
            transformPerspective: 1200,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            ease: 'power2.out',
          }
        ).to(cardEl, {
          y: -90,
          opacity: 0,
          scale: 0.96,
          rotateX: isMobile ? -6 : -10,
          rotateY: exitRotateY,
          ease: 'power2.in',
        });

        if (frostEl) {
          tl.to(frostEl, { opacity: 0, ease: 'power2.out' }, 0);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [testimonials]);

  return (
    <div ref={sectionRef} style={{ position: 'relative', isolation: 'isolate', background: '#fff' }}>
      {/* Pinned background layer with scrolling watermark */}
      <div ref={bgRef} style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
        <div
          ref={watermarkRef}
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            transform: 'translateY(-50%)',
            display: 'flex',
            whiteSpace: 'nowrap',
            fontWeight: 900,
            fontSize: 'clamp(4rem, 18vw, 13rem)',
            color: '#000',
            opacity: 0.05,
            letterSpacing: '-0.02em',
          }}
        >
          <span>{WATERMARK_PHRASE.repeat(4)}</span>
          <span>{WATERMARK_PHRASE.repeat(4)}</span>
        </div>
      </div>

      {/* Card overlay — scrolls over the pinned background */}
      <div style={{ position: 'relative', zIndex: 2, marginTop: '-100vh', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', paddingBottom: '10rem' }}>
          {testimonials.map((item, i) => {
            const slot = TESTIMONIAL_SLOTS[i % TESTIMONIAL_SLOTS.length];
            return (
              <div
                key={i}
                ref={(el) => (slotRefs.current[i] = el)}
                className="px-6"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: slot.justify,
                  minHeight: slot.minHeight,
                  marginTop: slot.marginTop,
                }}
              >
                <div
                  ref={(el) => (cardRefs.current[i] = el)}
                  style={{
                    position: 'relative',
                    width: 'min(460px, 90vw)',
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                    pointerEvents: 'auto',
                  }}
                >
                  <TestimonialDarkCard item={item} />
                  <div
                    ref={(el) => (frostRefs.current[i] = el)}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 16,
                      backdropFilter: 'blur(9px)',
                      WebkitBackdropFilter: 'blur(9px)',
                      pointerEvents: 'none',
                      maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%)',
                      WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

function RecognitionSection() {
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const cardRef = useRef(null);

  // Cursor position drives both the spotlight and the tilt. Springs keep the
  // card from snapping to the pointer.
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const spotlightX = useSpring(pointerX, { stiffness: 220, damping: 30 });
  const spotlightY = useSpring(pointerY, { stiffness: 220, damping: 30 });

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [4.5, -4.5]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-4.5, 4.5]), { stiffness: 180, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(circle 420px at ${useTransform(
    spotlightX,
    (v) => `${v * 100}%`
  )} ${useTransform(spotlightY, (v) => `${v * 100}%`)}, rgba(245,158,11,0.16), transparent 70%)`;

  const handlePointerMove = useCallback(
    (event) => {
      if (reducedMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      pointerX.set((event.clientX - rect.left) / rect.width);
      pointerY.set((event.clientY - rect.top) / rect.height);
    },
    [reducedMotion, pointerX, pointerY]
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }, [pointerX, pointerY]);

  const content = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.22 } },
  };
  const item = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
  };

  return (
    <section
      id="recognition"
      className="bg-gray-50 min-h-screen flex items-center py-20 px-6"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-4">
            Recognition
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-950 mb-4" style={{ letterSpacing: '-0.02em' }}>
            Verified beyond the centre.
          </h2>
          <p className="text-gray-600 text-base max-w-xl mx-auto leading-relaxed">
            The centre's work doesn't stay within its own walls. It is cited, compiled, and featured by
            external bodies working on the same problems.
          </p>
        </motion.div>

        {/* Perspective wrapper — keeps the tilt from distorting the shadow */}
        <div style={{ perspective: 1200 }}>
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={() =>
              window.open(
                'https://unfccc.int/sites/default/files/resource/YOUNGO-20251205_Youth-project-compilation-on%20food%2Cagriculture-and-climate-action.pdf',
                '_blank',
                'noopener,noreferrer'
              )
            }
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.open(
                  'https://unfccc.int/sites/default/files/resource/YOUNGO-20251205_Youth-project-compilation-on%20food%2Cagriculture-and-climate-action.pdf',
                  '_blank',
                  'noopener,noreferrer'
                );
              }
            }}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 56, scale: 0.94, filter: 'blur(10px)' }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.35 }}
            whileHover={reducedMotion ? undefined : { y: -8 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="group relative rounded-3xl cursor-pointer"
            style={{
              rotateX: reducedMotion ? 0 : rotateX,
              rotateY: reducedMotion ? 0 : rotateY,
              transformStyle: 'preserve-3d',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            {/* Rotating conic sheen, masked to a hairline ring = animated border */}
            <div className="pointer-events-none absolute -inset-px rounded-3xl overflow-hidden" aria-hidden="true">
              <div
                className="recognition-shimmer absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, rgba(251,191,36,0.9) 40deg, rgba(245,158,11,0.5) 80deg, transparent 130deg, transparent 360deg)',
                }}
              />
            </div>

            {/* Card body sits above the sheen, leaving only the 1px rim exposed */}
            <div
              className="relative rounded-3xl overflow-hidden border transition-colors duration-500 group-hover:border-amber-300/45"
              style={{
                background: 'linear-gradient(135deg, #0c0c0f 0%, #1a1a20 55%, #24242c 100%)',
                borderColor: 'rgba(251,191,36,0.28)',
              }}
            >
              {/* Aurora wash — slow, always-on ambient movement */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <div
                  className="recognition-aurora absolute -top-1/2 -left-1/4 h-[160%] w-[90%] rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(245,158,11,0.28), rgba(245,158,11,0.05) 55%, transparent 72%)',
                  }}
                />
                <div
                  className="recognition-aurora absolute -bottom-1/2 -right-1/4 h-[160%] w-[90%] rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(251,146,60,0.20), rgba(251,146,60,0.04) 55%, transparent 72%)',
                    animationDelay: '-7s',
                    animationDirection: 'reverse',
                  }}
                />
              </div>

              {/* Dot-grid world map texture — masked window stays fixed, dots drift on hover */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-3/4 hidden sm:block overflow-hidden"
                style={{
                  WebkitMaskImage: 'radial-gradient(ellipse 85% 90% at 78% 50%, black 25%, transparent 72%)',
                  maskImage: 'radial-gradient(ellipse 85% 90% at 78% 50%, black 25%, transparent 72%)',
                }}
                aria-hidden="true"
              >
                <div
                  className="recognition-dots absolute -inset-3"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(252,211,77,0.30) 1px, transparent 1.5px)',
                    backgroundSize: '16px 16px',
                  }}
                />
              </div>

              {/* Cursor spotlight */}
              {!reducedMotion && (
                <motion.div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: spotlight }}
                  aria-hidden="true"
                />
              )}

              {/* Shine sweep — one diagonal pass per hover */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <div
                  className="recognition-sweep absolute inset-y-0 -left-1/4 w-1/3"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(253,230,138,0.14), rgba(255,255,255,0.07), transparent)',
                  }}
                />
              </div>

              {/* Top hairline highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(252,211,77,0.5), transparent)',
                }}
                aria-hidden="true"
              />

              {/* Content */}
              <motion.div
                variants={content}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className="relative flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 px-6 sm:px-10 py-8 sm:py-10"
                style={{ translateZ: reducedMotion ? 0 : 40, transformStyle: 'preserve-3d' }}
              >
                {/* Icon with orbit + glow ring */}
                <motion.div variants={item} className="relative flex-shrink-0">
                  {/* Orbiting particle track */}
                  <div className="recognition-orbit pointer-events-none absolute -inset-2" aria-hidden="true">
                    <span
                      className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
                      style={{ background: '#fcd34d', boxShadow: '0 0 10px rgba(252,211,77,0.9)' }}
                    />
                  </div>

                  <motion.div
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    variants={{
                      rest: { background: 'rgba(245,158,11,0.10)', borderColor: 'rgba(251,191,36,0.42)', scale: 1 },
                      hover: { background: 'rgba(245,158,11,0.20)', borderColor: 'rgba(252,211,77,0.7)', scale: 1.08 },
                    }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="relative flex h-16 w-16 items-center justify-center rounded-full cursor-default"
                    style={{ borderWidth: 1, borderStyle: 'solid' }}
                  >
                    {/* Breathing glow */}
                    <motion.span
                      className="pointer-events-none absolute inset-0 rounded-full"
                      animate={
                        reducedMotion
                          ? { boxShadow: '0 0 26px rgba(245,158,11,0.40)' }
                          : {
                              boxShadow: [
                                '0 0 22px rgba(245,158,11,0.32)',
                                '0 0 40px rgba(245,158,11,0.58)',
                                '0 0 22px rgba(245,158,11,0.32)',
                              ],
                            }
                      }
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                      aria-hidden="true"
                    />
                    {/* Expanding ping ring on hover */}
                    <motion.span
                      className="pointer-events-none absolute inset-0 rounded-full border"
                      style={{ borderColor: 'rgba(252,211,77,0.6)' }}
                      variants={{
                        rest: { scale: 1, opacity: 0 },
                        hover: { scale: 1.45, opacity: [0, 0.7, 0] },
                      }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      aria-hidden="true"
                    />
                    <motion.div
                      variants={{ rest: { rotate: 0 }, hover: { rotate: 18 } }}
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    >
                      <Globe className="h-7 w-7" style={{ color: '#fcd34d' }} />
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Label + text */}
                <div className="flex-1 min-w-0">
                  <motion.div variants={item}>
                    <motion.span
                      initial={{ background: 'rgba(245,158,11,0.16)', borderColor: 'rgba(251,191,36,0.35)' }}
                      whileHover={{
                        background: 'rgba(245,158,11,0.28)',
                        borderColor: 'rgba(252,211,77,0.65)',
                        y: -2,
                      }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-4 cursor-default"
                      style={{ color: '#fde68a', borderWidth: 1, borderStyle: 'solid' }}
                    >
                      {/* Live status dot */}
                      <motion.span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: '#fbbf24' }}
                        animate={reducedMotion ? {} : { opacity: [1, 0.35, 1], scale: [1, 0.82, 1] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        aria-hidden="true"
                      />
                      Global Recognition
                    </motion.span>
                  </motion.div>

                  <motion.p variants={item} className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                    The centre's work is featured in
                    the YOUNGO Youth Project Compilation on Food, Agriculture and Climate Action (Vol. 1, 2025),
                    published by the official Youth Constituency of the United Nations Framework Convention on Climate Change.
                  </motion.p>
                </div>

                {/* Divider — draws itself in */}
                <motion.div
                  variants={{
                    hidden: { scaleY: 0, opacity: 0 },
                    visible: { scaleY: 1, opacity: 1, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
                  }}
                  className="hidden sm:block w-px self-stretch origin-center"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent, rgba(251,191,36,0.40), transparent)',
                  }}
                  aria-hidden="true"
                />

                {/* Badges */}
                <div className="flex items-center gap-2.5 flex-shrink-0 flex-wrap">
                  {['YOUNGO', 'UNFCCC', '2025'].map((label) => (
                    <motion.span
                      key={label}
                      variants={{
                        hidden: { opacity: 0, y: 10, scale: 0.9 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 380, damping: 24 },
                        },
                      }}
                      whileHover={{
                        background: 'rgba(245,158,11,0.24)',
                        borderColor: 'rgba(252,211,77,0.6)',
                        scale: 1.06,
                        y: -2,
                        boxShadow: '0 6px 18px rgba(245,158,11,0.28)',
                      }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="inline-flex items-center text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-default"
                      style={{
                        color: '#fde68a',
                        background: 'rgba(245,158,11,0.12)',
                        borderColor: 'rgba(251,191,36,0.30)',
                        borderWidth: 1,
                        borderStyle: 'solid',
                      }}
                    >
                      {label}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  return (
    <section id="testimonials" className="bg-white" style={{ scrollSnapAlign: 'start' }}>
      <div className="max-w-6xl mx-auto px-6 pt-24 sm:pt-28 pb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-4">
          From the People Inside It
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-gray-950" style={{ letterSpacing: '-0.02em' }}>
          From the people who have been inside it.
        </h2>
        <p className="text-gray-600 text-base mt-3 max-w-xl leading-relaxed">
          Fellows, mentors, and community members on what the work looks like from where they stand.
        </p>
      </div>

      {reducedMotion ? (
        <div className="pb-14">
          <StaticTestimonialsList testimonials={testimonials} />
        </div>
      ) : (
        <ScrollDrivenTestimonials testimonials={testimonials} />
      )}
    </section>
  );
}

/* ── S09: Programmes in Brief ── */
function ProgrammeCard({ prog, i }) {
  const { ref, tilt, onMouseMove, onMouseLeave } = use3DTilt();
  const isHovered = Boolean(tilt.x || tilt.y);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.07, y: -8, zIndex: 10 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
        transition: 'box-shadow 0.35s ease',
        boxShadow: isHovered
          ? `0 24px 48px rgba(0,0,0,0.5), 0 0 32px ${prog.accentColor}40`
          : `0 4px 24px ${prog.accentColor}18`,
        minHeight: 280,
      }}
      className="relative rounded-2xl overflow-hidden"
    >
      {/* Rotating conic gradient — clipped by overflow:hidden to create the glowing border */}
      <div
        className="prog-border-anim"
        style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          top: '-50%',
          left: '-50%',
          background: `conic-gradient(from 0deg at 50% 50%, ${prog.conicColors})`,
          filter: 'blur(3px) brightness(1.4)',
          zIndex: 0,
        }}
      />

      {/* Inner mask — hides the rotating gradient except at the border edge */}
      <div
        style={{
          position: 'absolute',
          inset: '5px',
          borderRadius: '11px',
          background: prog.cardBg,
          zIndex: 1,
        }}
      />

      {/* Glare on hover */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${tilt.glare.x}% ${tilt.glare.y}%, rgba(255,255,255,0.1) 0%, transparent 55%)`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s',
          zIndex: 12,
        }}
      />

      {/* Flip wrapper — rotates on the Y-axis on hover to reveal the back face */}
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
          transform: isHovered ? 'rotateY(180deg)' : 'rotateY(0deg)',
          zIndex: 2,
          minHeight: 280,
        }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-6"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            pointerEvents: isHovered ? 'none' : 'auto',
          }}
        >
          {prog.tag && (
            <span
              className="absolute top-4 right-4 px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-full font-bold"
              style={{ background: `${prog.accentColor}25`, color: prog.accentColor }}
            >
              {prog.tag}
            </span>
          )}

          <div>
            <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5">{prog.duration}</p>
            <div className="flex items-center min-h-[2.75rem] mb-1.5">
              <h3 className="text-white font-black text-lg leading-snug line-clamp-2" style={{ letterSpacing: '-0.01em' }}>
                {prog.title}
              </h3>
            </div>
            <div className="flex items-center min-h-[3rem] mb-1">
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">{prog.credential}</p>
            </div>
            <div className="flex items-center min-h-[2rem]">
              <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">{prog.eligibility}</p>
            </div>
          </div>
        </div>

        {/* Back face — CTA only */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            pointerEvents: isHovered ? 'auto' : 'none',
          }}
        >
          {prog.externalLink ? (
            <a href={prog.externalLink} target="_blank" rel="noopener noreferrer" className="w-full">
              <button
                className="w-full text-center text-xs font-bold text-white/80 hover:text-white border border-white/20 hover:border-white/60 rounded-lg py-2.5 transition-all duration-200 hover:bg-white/5"
                style={{ borderColor: `${prog.accentColor}40` }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = prog.accentColor)}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = `${prog.accentColor}40`)}
              >
                Know more →
              </button>
            </a>
          ) : (
            <Link to={prog.link} className="w-full">
              <button
                className="w-full text-center text-xs font-bold text-white/80 hover:text-white border border-white/20 hover:border-white/60 rounded-lg py-2.5 transition-all duration-200 hover:bg-white/5"
                style={{ borderColor: `${prog.accentColor}40` }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = prog.accentColor)}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = `${prog.accentColor}40`)}
              >
                Know more →
              </button>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProgrammesSection() {
  return (
    <section
      id="programmes"
      className="bg-gray-950 py-20 px-6 relative overflow-hidden min-h-screen flex items-center"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 80% 50%, #a78bfa 0%, transparent 50%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-500 font-semibold mb-4">
          Entry Points
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-black text-white mb-4"
          style={{ letterSpacing: '-0.02em' }}
        >
          Four ways to work through RIACT.
        </motion.h2>
        <p className="text-gray-400 text-base mb-12 max-w-2xl leading-relaxed">
          Every Program at this centre is built on the RIACT methodology, applying the same field immersion, the same proprietary frameworks, and the same standard of real-world output. What changes is duration, credential, and where you are in your journey.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {programmes.map((prog, i) => (
            <ProgrammeCard key={prog.title} prog={prog} i={i} />
          ))}
        </div>

        {/* ── Become Part of RIACT — closing card within the same section ── */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden mt-16"
        >
          {/* Rotating conic gradient border — muted, low-brightness */}
          <div
            className="prog-border-anim"
            style={{
              position: 'absolute', width: '200%', height: '200%',
              top: '-50%', left: '-50%',
              background: 'conic-gradient(from 0deg at 50% 50%, #78350f 0%, #57534e 15%, #92400e 32%, #44403c 52%, #7c5522 72%, #78350f 100%)',
              filter: 'blur(2px) brightness(0.85)',
              zIndex: 0,
            }}
          />
          {/* Inner mask */}
          <div style={{ position: 'absolute', inset: '5px', borderRadius: '11px', background: '#12100c', zIndex: 1 }} />
          {/* Content — stacked on mobile, single row on sm+ */}
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 px-5 sm:px-8 py-5" style={{ zIndex: 2 }}>
            {/* Icon + label — shown as a row on mobile, icon-only on desktop */}
            <div className="flex items-center gap-3 sm:block">
              <div style={{ fontSize: '1.8rem', lineHeight: 1, flexShrink: 0 }}>🧭</div>
              <span className="sm:hidden text-xs tracking-[0.18em] uppercase font-bold" style={{ color: '#c9a26a' }}>
                Your Next Step
              </span>
            </div>
            {/* Main text — full width on mobile */}
            <div className="flex-1 min-w-0">
              <p className="text-gray-300 font-medium leading-relaxed text-sm sm:leading-snug" style={{ fontSize: 'clamp(0.85rem, 1.2vw, 0.98rem)' }}>
                <span className="hidden sm:inline text-xs tracking-[0.18em] uppercase font-bold mr-5" style={{ color: '#c9a26a' }}>Become Part of RIACT</span>
                Every journey begins with the right starting point. Explore the four programmes and discover the pathway that best aligns with your interests, goals, and stage of experience.
              </p>
            </div>
            {/* CTA */}
            <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
              <Link to="/programmes">
                <button
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full text-black transition-colors hover:brightness-110"
                  style={{ background: '#E07B00' }}
                >
                  Explore Programs
                  <ArrowRight size={13} />
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── ROOT EXPORT ───────────────────────────────────────────────────────────────

export default function HomeLanding() {
  // Apply scroll snap to the html element while on this page
  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollSnapType = 'y proximity';
    html.style.scrollBehavior = 'smooth';
    return () => {
      html.style.scrollSnapType = '';
      html.style.scrollBehavior = '';
    };
  }, []);

  return (
    <main>
      <HeroSection />
      <WhatReactIsSection />
      <ProjectsSection />
      <RecognitionSection />
      <PartnersSection />
      <ProgrammesSection />
      <TestimonialsSection />
    </main>
  );
}
