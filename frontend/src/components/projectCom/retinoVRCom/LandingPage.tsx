import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Activity,
  Layers,
  Sparkles,
  Brain,
  Gauge,
  Headset,
  Microscope,
  LineChart,
  Shield,
  Globe,
  Mail,
  Phone,
  Building2,
  Plus,
  Minus,
  Linkedin,
  Play,
} from "lucide-react";
import heroVr from "@/assets/product-hero.png";
import productHero1 from "@/assets/product-hero1.png";
import worldMap from "@/assets/world-map.jpg";
import impactBg from "@/assets/impact-bg.jpg";
import brathikanPhoto from "@/assets/brathikan.jpeg";
import krisnanPhoto from "@/assets/krisnan.jpeg";
import vikashiniPhoto from "@/assets/vikashini.jpeg";
import vishalPhoto from "@/assets/vishal.jpeg";

/* ============================================================== */
/*  Utilities                                                       */
/* ============================================================== */

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
} as const;

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function CountUp({
  to,
  suffix = "",
  duration = 2,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);
  const display =
    to >= 1000 ? Math.round(val).toLocaleString() : to % 1 === 0 ? Math.round(val) : val.toFixed(1);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function MagneticButton({
  children,
  variant = "primary",
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <motion.button
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setPos({
          x: (e.clientX - r.left - r.width / 2) * 0.25,
          y: (e.clientY - r.top - r.height / 2) * 0.25,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      onClick={onClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`group relative inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-colors ${variant === "primary"
          ? "bg-[var(--cyan-glow)] text-white hover:bg-foreground glow-cyan"
          : "border border-border text-foreground hover:border-[var(--cyan-glow)] hover:text-[var(--cyan-glow)]"
        } ${className}`}
    >
      {children}
    </motion.button>
  );
}

/* ============================================================== */
/*  Nav                                                             */
/* ============================================================== */

type PageKey = "Home" | "product" | "team" | "faq";

function Nav({ activePage, setActivePage }: { activePage: PageKey; setActivePage: (p: PageKey) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links: { label: string; key: PageKey | "contact" }[] = [
    { label: "Home", key: "Home" },
    { label: "Product", key: "product" },
    { label: "Team", key: "team" },
    { label: "FAQ", key: "faq" },
    { label: "Contact Us", key: "contact" },
  ];
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3 backdrop-blur-xl bg-background/80" : "py-6"}`}
      style={{ borderBottom: '1px solid #2F2F2F' }}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between relative">
        <button onClick={() => { setActivePage("Home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2 text-foreground">
          <div className="size-8 rounded-md bg-gradient-to-br from-[var(--cyan-glow)] to-[var(--vr-blue)] flex items-center justify-center">
            <Eye className="size-4 text-white" />
          </div>
          <span className="font-display text-xl tracking-tight">
            Retino<span className="text-[var(--cyan-glow)]">VR</span>
          </span>
        </button>
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-9 text-sm text-muted-foreground">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => {
                if (l.key === "contact") {
                  scrollToId("contact");
                } else {
                  setActivePage(l.key);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`hover:text-foreground transition-colors relative group ${activePage === l.key ? "text-foreground" : ""}`}
            >
              {l.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-[var(--cyan-glow)] transition-all duration-300 ${activePage === l.key ? "w-full" : "w-0 group-hover:w-full"}`} />
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ============================================================== */
/*  Hero                                                            */
/* ============================================================== */

function Hero({ onNavigateProduct }: { onNavigateProduct: (section: "product" | "features") => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [-50, -110]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative flex items-center overflow-hidden pt-24 pb-10" style={{ borderBottom: '1px solid #2F2F2F', minHeight: 'calc(100vh - 64px)' }}>
      {/* ambient bg */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bg-[var(--vr-blue)]/8 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--cyan-glow)]/5 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(107,123,92,0.04),transparent_50%)]" />
        <Particles />
      </div>

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center w-full">
        <motion.div
          style={{ y: useTransform(scrollY, [0, 600], [0, -60]) }}
          className="lg:col-span-5"
        >
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary px-4 py-1.5 text-[11px] tracking-[0.25em] text-[var(--cyan-glow)] uppercase">
              <span className="size-1.5 rounded-full bg-[var(--cyan-glow)] animate-pulse" />
              The Future of Ophthalmology Education
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className="font-display mt-6 text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.95] tracking-tight text-foreground">
              Train Smarter.
              <br />
              Diagnose <em className="text-gradient not-italic">Confidently.</em>
              <br />
              Transform Eye Care.
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Retinoscopy is the foundation of refraction — yet most residents complete training
              with only a handful of supervised attempts. Our VR Retinoscopy Training Simulator
              gives every learner unlimited, realistic practice in a fully immersive virtual clinic.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton onClick={() => onNavigateProduct("product")}>
                Explore the Simulator <ArrowRight className="size-4" />
              </MagneticButton>
              <MagneticButton variant="ghost" onClick={() => onNavigateProduct("features")}>
                Main Features
              </MagneticButton>
            </div>
          </Reveal>
        </motion.div>

        {/* Right visual */}
        <motion.div
          style={{ y, opacity }}
          className="lg:col-span-7 relative flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 20 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="relative w-full flex items-center justify-center"
          >
            <div className="float-slow relative w-full aspect-[16/10] rounded-3xl overflow-hidden glass-strong ring-1 ring-border/40 shadow-[0_0_80px_-20px_rgba(107,123,92,0.15)] flex items-center justify-center p-6 md:p-8" style={{ border: '1px solid #2F2F2F' }}>
              <img
                src={heroVr}
                alt="VR Retinoscopy headset render"
                className="w-full h-full object-contain brightness-110 drop-shadow-[0_15px_30px_rgba(107,123,92,0.15)]"
                style={{ border: '1px solid #A8A8A8', borderRadius: '1rem' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] uppercase text-muted-foreground/60 flex flex-col items-center gap-3">
        Scroll
        <div className="h-10 w-px bg-gradient-to-b from-[var(--cyan-glow)] to-transparent" />
      </div>
    </section>
  );
}

function Particles() {
  const dots = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {dots.map((_, i) => (
        <motion.span
          key={i}
          className="absolute size-1 rounded-full bg-[var(--cyan-glow)]/40"
          style={{ top: `${(i * 53) % 100}%`, left: `${(i * 37) % 100}%` }}
          animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -20, 0] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
    </div>
  );
}

/* ============================================================== */
/*  Discover (light)                                                */
/* ============================================================== */

const STATS = [
  { value: "5–10", label: "Supervised Attempts Per Posting" },
  { value: "40–50", label: "Repeatable Practice Sessions" },
  { value: "20–30%", label: "Improvement in Procedural Skills" },
  { value: "2.2B", label: "People Living with Vision Impairment" },
];

function Discover() {
  return (
    <section id="Home" className="light-section relative py-12 overflow-hidden" style={{ borderBottom: '1px solid #A8A8A8' }}>
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--vr-blue)]">
            The Challenge
          </div>
          <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-foreground">
            A Critical Skill.
            <br />
            <em className="not-italic text-[var(--vr-blue)]">Too Little</em> Practice.
          </h2>
          <div className="mt-5 space-y-3 text-muted-foreground text-base leading-relaxed max-w-xl">
            <p>
              Retinoscopy remains the gold standard for objective refraction, yet most ophthalmology
              residents graduate with only a handful of supervised attempts — often five to ten
              across an entire posting.
            </p>
            <p>
              Real patients, ethical limits, and unpredictable clinic flow make deliberate practice
              nearly impossible. The result: a generation of clinicians who lack confidence in the
              very skill that prevents avoidable blindness.
            </p>
            <p>
              At the same time, 2.2 billion people live with vision impairment globally — at least 1
              billion of those cases could have been prevented or are yet to be addressed.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-secondary" style={{ border: '1px solid #2F2F2F' }}>
            <img
              src={worldMap}
              alt="Global vision impairment map"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background/40 to-transparent" />

            <div className="absolute inset-0 grid grid-cols-2 gap-4 p-6">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                  className={`glass rounded-2xl p-5 self-${i % 2 === 0 ? "start" : "end"}`}
                  style={{ alignSelf: i % 2 === 0 ? "start" : "end" }}
                >
                  <div className="font-display text-3xl md:text-4xl text-foreground">{s.value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Comparison                                                      */
/* ============================================================== */

const COMPARISON = [
  { a: "Limited to 5–10 supervised cases per posting", b: "Unlimited repeatable cases on demand" },
  { a: "Dependent on real-patient availability", b: "Always-on virtual clinic, any time" },
  { a: "Subjective, supervisor-dependent feedback", b: "Objective, instant performance analytics" },
  {
    a: "Risk of patient discomfort during learning",
    b: "Zero-risk environment for skill acquisition",
  },
  { a: "Inconsistent case mix", b: "Curated library of refractive errors & pathologies" },
  { a: "Hard to track progress over time", b: "Longitudinal dashboards & program-level insights" },
];

function Comparison() {
  return (
    <section className="relative py-12 overflow-hidden" style={{ borderBottom: '1px solid #2F2F2F' }}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
              Why It's Different
            </div>
            <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-foreground">
              A new standard for
              <br />
              <em className="not-italic text-gradient">deliberate practice.</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="glass rounded-3xl p-7 h-full" style={{ border: '1px solid #A8A8A8' }}>
              <div className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground/60">
                Traditional Training
              </div>
              <h3 className="font-display text-3xl mt-3 text-foreground">The Old Way</h3>
              <div className="mt-8 divide-y divide-border">
                {COMPARISON.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="py-4 text-muted-foreground text-[15px] flex gap-3"
                  >
                    <Minus className="size-4 mt-1 text-muted-foreground/40 shrink-0" />
                    {c.a}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-strong rounded-3xl p-7 h-full relative overflow-hidden" style={{ border: '1px solid #A8A8A8' }}>
              <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[var(--cyan-glow)]/10 blur-3xl" />
              <div className="text-[11px] uppercase tracking-[0.25em] text-[var(--cyan-glow)]">
                VR Retinoscopy Simulator
              </div>
              <h3 className="font-display text-3xl mt-3 text-foreground">The New Standard</h3>
              <div className="mt-8 divide-y divide-border relative">
                {COMPARISON.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="py-4 text-foreground text-[15px] flex gap-3"
                  >
                    <Plus className="size-4 mt-1 text-[var(--cyan-glow)] shrink-0" />
                    {c.b}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Product                                                         */
/* ============================================================== */

const PRACTICE_CALLOUTS = [
  {
    top: "18%",
    left: "55%",
    icon: Headset,
    label: "Guided Learning",
    text: "Guided learning experience for skill development.",
  },
  {
    top: "42%",
    left: "20%",
    icon: Eye,
    label: "Refractive Cases",
    text: "Multiple refractive conditions and difficulty levels.",
  },
  {
    top: "65%",
    left: "70%",
    icon: Microscope,
    label: "Unlimited Practice",
    text: "Unlimited repeat practice to master techniques.",
  },
  {
    top: "82%",
    left: "30%",
    icon: Activity,
    label: "Real-Time Feedback",
    text: "Real-time feedback and assistance during practice.",
  },
  {
    top: "30%",
    left: "82%",
    icon: LineChart,
    label: "Build Confidence",
    text: "Build confidence before clinical patient exposure.",
  },
];

const ASSESSMENT_CALLOUTS = [
  {
    top: "18%",
    left: "55%",
    icon: Headset,
    label: "Independent Exam",
    text: "Independent examination environment without guidance.",
  },
  {
    top: "42%",
    left: "20%",
    icon: Eye,
    label: "No Guidance",
    text: "No real-time guidance to test true competency.",
  },
  {
    top: "65%",
    left: "70%",
    icon: Microscope,
    label: "Objective Evaluation",
    text: "Objective performance evaluation based on technique.",
  },
  {
    top: "82%",
    left: "30%",
    icon: Activity,
    label: "Automated Scoring",
    text: "Automated scoring and analytics reports.",
  },
  {
    top: "30%",
    left: "82%",
    icon: LineChart,
    label: "Detailed Feedback",
    text: "Detailed feedback for students and instructors.",
  },
];

function Product() {
  const [activeMode, setActiveMode] = useState<"practice" | "assessment">("practice");
  const [active, setActive] = useState(0);

  const currentCallouts = activeMode === "practice" ? PRACTICE_CALLOUTS : ASSESSMENT_CALLOUTS;

  return (
    <section id="product" className="relative py-12 overflow-hidden bg-secondary" style={{ borderBottom: '1px solid #A8A8A8' }}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[var(--vr-blue)]/5 blur-[180px]" />
      </div>
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
              The Product
            </div>
            <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-foreground">
              The VR Retinoscopy
              <br />
              <em className="not-italic text-gradient">Training Simulator.</em>
            </h2>

            {/* Mode Switcher Tabs */}
            <div className="relative flex gap-1.5 p-1.5 bg-secondary border border-border rounded-2xl mt-8 max-w-md w-full">
              <button
                onClick={() => {
                  setActiveMode("practice");
                  setActive(0);
                }}
                className={`relative z-10 flex-1 py-3 text-center text-sm font-semibold tracking-wider uppercase rounded-xl transition-colors duration-300 cursor-pointer ${activeMode === "practice"
                    ? "text-white"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {activeMode === "practice" && (
                  <motion.div
                    layoutId="activeModeBackground"
                    className="absolute inset-0 bg-[var(--cyan-glow)] rounded-xl shadow-[0_4px_12px_rgba(107,123,92,0.2)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-20">Practice Mode</span>
              </button>
              <button
                onClick={() => {
                  setActiveMode("assessment");
                  setActive(0);
                }}
                className={`relative z-10 flex-1 py-3 text-center text-sm font-semibold tracking-wider uppercase rounded-xl transition-colors duration-300 cursor-pointer ${activeMode === "assessment"
                    ? "text-white"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {activeMode === "assessment" && (
                  <motion.div
                    layoutId="activeModeBackground"
                    className="absolute inset-0 bg-[var(--cyan-glow)] rounded-xl shadow-[0_4px_12px_rgba(107,123,92,0.2)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-20">Assessment Mode</span>
              </button>
            </div>

            <div className="mt-8 text-xs font-medium uppercase tracking-wider text-[var(--cyan-glow)]">
              {activeMode === "practice"
                ? "Learn at Your Own Pace"
                : "Evaluate Clinical Competency"}
            </div>

            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
              {activeMode === "practice"
                ? "Designed for skill development, Practice Mode allows students to perform retinoscopy in a guided, low-pressure environment. Users can choose from multiple virtual patient cases with varying refractive conditions and difficulty levels, repeat examinations as often as needed, and receive real-time guidance to understand reflex movements and correct examination techniques."
                : "Assessment Mode simulates an independent clinical examination where students perform retinoscopy without guidance. The system objectively evaluates performance based on examination technique, accuracy, efficiency, and clinical decision-making, providing detailed reports that help educators track progress and identify areas for improvement."}
            </p>
          </Reveal>

          <div className="mt-6 space-y-1.5">
            {currentCallouts.map((c, i) => {
              const Icon = c.icon;
              const isActive = i === active;
              return (
                <button
                  key={i}
                  onMouseEnter={() => setActive(i)}
                  className={`w-full text-left flex items-center gap-4 rounded-2xl p-4 transition-all border ${isActive
                      ? "glass-strong border-[var(--cyan-glow)]/50"
                      : "border-transparent hover:bg-secondary/40"
                    }`}
                >
                  <div
                    className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${isActive ? "bg-[var(--cyan-glow)] text-white" : "bg-secondary text-muted-foreground"}`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="text-foreground font-medium">{c.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.2} className="lg:col-span-7">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-strong flex items-center justify-center" style={{ border: '1px solid #A8A8A8' }}>
            <div className="relative w-[70%] h-[70%] rounded-2xl overflow-hidden" style={{ border: '1px solid #2F2F2F' }}>
              <img
                src={productHero1}
                alt="VR simulator product"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/50 to-transparent" />
              {currentCallouts.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="absolute"
                  style={{ top: c.top, left: c.left }}
                >
                  <div className="relative">
                    {active === i && <div className="ring-pulse" />}
                    <div
                      className={`relative size-3 rounded-full transition-all ${active === i ? "bg-[var(--cyan-glow)] glow-cyan scale-150" : "bg-foreground/40"}`}
                    />
                  </div>
                </button>
              ))}
              <motion.div
                key={`${activeMode}-${active}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5"
              >
                <div className="text-[10px] uppercase tracking-widest text-[var(--cyan-glow)]">
                  {activeMode === "practice" ? "Practice Highlight" : "Assessment Highlight"}{" "}
                  {String(active + 1).padStart(2, "0")}
                </div>
                <div className="font-display text-2xl text-foreground mt-1">
                  {currentCallouts[active].label}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {currentCallouts[active].text}
                </div>
              </motion.div>
            </div>
          </div>

          {/* CTA — See How It Works */}
          <motion.a
            href="https://youtu.be/CegyC1WRC_I"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-5 flex items-center gap-4 rounded-2xl border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/5 px-6 py-4 group transition-all duration-300 hover:border-[var(--cyan-glow)]/70 hover:bg-[var(--cyan-glow)]/10 cursor-pointer"
          >
            {/* Play ring */}
            <div className="relative shrink-0 size-11 rounded-full border border-[var(--cyan-glow)]/40 bg-[var(--cyan-glow)]/10 flex items-center justify-center group-hover:bg-[var(--cyan-glow)]/20 transition-colors duration-300">
              <div className="absolute inset-0 rounded-full bg-[var(--cyan-glow)]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Play className="relative size-4 text-[var(--cyan-glow)] fill-[var(--cyan-glow)] translate-x-px" />
            </div>
            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="text-foreground font-medium text-sm tracking-wide">See How It Works</div>
              <div className="text-[11px] text-muted-foreground mt-0.5 tracking-wider uppercase">Watch the demo</div>
            </div>
            {/* Arrow */}
            <ArrowRight className="size-4 text-[var(--cyan-glow)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Features                                                        */
/* ============================================================== */

const FEATURES = [
  {
    icon: Headset,
    title: "Immersive VR Clinic",
    text: "Step inside a photorealistic ophthalmology exam room rendered for full presence.",
  },
  {
    icon: Eye,
    title: "Realistic Reflex Simulation",
    text: "Physics-accurate red reflex movement responds to your every motion.",
  },
  {
    icon: Layers,
    title: "Lens Neutralization",
    text: "Full trial-lens workflow with haptic feedback at the click of a lens.",
  },
  {
    icon: Activity,
    title: "Immediate Feedback",
    text: "Every case ends with accuracy, working distance, and technique scoring.",
  },
  {
    icon: LineChart,
    title: "Performance Analytics",
    text: "Longitudinal dashboards reveal trends across residents and programs.",
  },
  {
    icon: Brain,
    title: "Adaptive Case Library",
    text: "Hundreds of curated refractive errors, from simple myopia to complex astigmatism.",
  },
  {
    icon: Shield,
    title: "Zero-Risk Practice",
    text: "Make mistakes freely — no patient discomfort, no clinical consequences.",
  },
  {
    icon: Gauge,
    title: "Repeatable Drills",
    text: "Replay the same case until the workflow becomes second nature.",
  },
  {
    icon: Sparkles,
    title: "Faculty Mode",
    text: "Educators design custom curricula and review resident performance at a glance.",
  },
];

function Features() {
  return (
    <section id="features" className="relative py-12" style={{ borderBottom: '1px solid #2F2F2F' }}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
              Features
            </div>
            <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-foreground">
              Engineered for <em className="not-italic text-gradient">mastery.</em>
            </h2>
            <p className="mt-4 text-muted-foreground text-base">
              Every detail of the simulator is designed to compress years of clinical exposure into
              focused, repeatable sessions.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.7 }}
                whileHover={{ y: -6 }}
                className="group relative glass rounded-3xl p-5 overflow-hidden transition-all hover:border-[var(--cyan-glow)]/50"
                style={{ border: '1px solid #A8A8A8' }}
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[var(--cyan-glow)]/0 group-hover:bg-[var(--cyan-glow)]/10 blur-3xl transition-all duration-700" />
                <div className="relative">
                  <div className="size-12 rounded-2xl bg-gradient-to-br from-[var(--cyan-glow)]/10 to-[var(--vr-blue)]/5 border border-[var(--cyan-glow)]/20 flex items-center justify-center">
                    <Icon className="size-5 text-[var(--cyan-glow)]" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mt-4">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{f.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Vision & Mission                                                */
/* ============================================================== */

function VisionMission() {
  return (
    <section id="vision" className="light-section relative py-12 overflow-hidden" style={{ borderBottom: '1px solid #A8A8A8' }}>
      <svg
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,50 Q25,20 50,50 T100,50"
          stroke="var(--vr-blue)"
          strokeWidth="0.2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 3 }}
        />
      </svg>
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 md:gap-16 relative">
        <Reveal>
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--vr-blue)]">Vision</div>
          <h3 className="font-display mt-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.05] text-foreground">
            A world where every clinician is{" "}
            <em className="not-italic text-[var(--vr-blue)]">confident</em> in retinoscopy.
          </h3>
          <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-md">
            We envision an era of ophthalmology education where competence is not constrained by
            patient access or geography — where every learner, from a rural training center to a
            global institute, has the tools to master refraction.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--vr-blue)]">
            Mission
          </div>
          <h3 className="font-display mt-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.05] text-foreground">
            Make deliberate practice{" "}
            <em className="not-italic text-[var(--vr-blue)]">accessible</em>, measurable, and
            limitless.
          </h3>
          <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-md">
            We build immersive simulation tools that turn scarce clinical opportunities into
            infinite learning sessions — generating the objective data educators need to shape the
            next generation of eye-care professionals.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Impact                                                          */
/* ============================================================== */

function Impact() {
  return (
    <section id="impact" className="relative py-14 overflow-hidden" style={{ borderBottom: '1px solid #2F2F2F' }}>
      <div className="absolute inset-0 -z-10">
        <img
          src={impactBg}
          alt=""
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] text-foreground">
            Building Competence Today.
            <br />
            <em className="not-italic text-gradient">Reducing Preventable Blindness</em> Tomorrow.
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-3 gap-8">
          {[
            { v: 45, suf: "", label: "Practice Sessions", sub: "per resident, per term" },
            { v: 25, suf: "%", label: "Skill Improvement", sub: "in procedural accuracy" },
            { v: 1, suf: "B+", label: "Preventable Cases", sub: "of vision impairment worldwide" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.15}>
              <div className="relative">
                <div className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-gradient">
                  <CountUp to={s.v} suffix={s.suf} />
                </div>
                <div className="mt-3 text-foreground font-medium">{s.label}</div>
                <div className="text-sm text-muted-foreground">{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  FAQ                                                             */
/* ============================================================== */

const FAQS = [
  {
    q: "Who is the simulator designed for?",
    a: "Ophthalmology residents, optometry students, and clinical educators who want a safe, repeatable environment to build retinoscopy expertise.",
  },
  {
    q: "What hardware do I need?",
    a: "The platform runs on standard consumer-grade VR headsets. Institutions can deploy a single headset or scale across an entire training cohort.",
  },
  {
    q: "How realistic is the reflex behavior?",
    a: "Our simulation model is built on validated optical physics — the red reflex moves, brightens, and reverses exactly as it would in a real eye across the full range of refractive errors.",
  },
  {
    q: "Can educators track resident performance?",
    a: "Yes. Faculty Mode provides longitudinal dashboards covering accuracy, working distance, completion time, and progression across the curriculum.",
  },
  {
    q: "Does it replace real-patient training?",
    a: "No. The simulator complements supervised clinical training by giving residents the pre-clinical reps they need to make their patient encounters far more productive.",
  },
  {
    q: "Is the platform validated?",
    a: "We are actively partnering with academic institutions to publish validation studies measuring transfer of skill from VR to real clinical settings.",
  },
  {
    q: "How do institutions get access?",
    a: "Reach out via the contact section below. We work with programs to design pilots, set up curricula, and deploy at scale.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-12 bg-secondary" style={{ borderBottom: '1px solid #A8A8A8' }}>
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="text-center mb-10">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
              Questions
            </div>
            <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-foreground">
              Everything you
              <br />
              <em className="not-italic text-gradient">might wonder.</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className={`w-full text-left glass rounded-2xl px-7 py-6 transition-all ${open === i ? "border-[var(--cyan-glow)]/50 glass-strong" : ""}`}
                style={{ border: '1px solid #A8A8A8' }}
              >
                <div className="flex items-center justify-between gap-6">
                  <h3 className="font-display text-xl md:text-2xl text-foreground">{f.q}</h3>
                  <div
                    className={`size-9 rounded-full border border-border flex items-center justify-center shrink-0 transition-transform ${open === i ? "rotate-45 bg-[var(--cyan-glow)] border-[var(--cyan-glow)] text-white" : "text-foreground"}`}
                  >
                    <Plus className="size-4" />
                  </div>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-5 text-muted-foreground leading-relaxed max-w-3xl">{f.a}</p>
                </motion.div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Team & Blog placeholders                                        */
/* ============================================================== */

const TEAM_MEMBERS = [
  {
    name: "Vishal D",
    role: "Computer Science Engineer",
    photo: vishalPhoto,
    bio: "Focused on system integration and technical implementation, including sensor communication, real-time data processing, hardware-software synchronization, and performance tracking mechanisms to ensure seamless interaction between the physical retinoscope and virtual environment.",
    linkedin: "https://www.linkedin.com/in/vishal-d-600845385/",
  },
  {
    name: "Vikasini S",
    role: "Computer Science Engineer",
    photo: vikashiniPhoto,
    bio: "Focused on the development of the virtual simulation environment, including VR interaction workflows, retinal reflex simulation logic, user interface implementation, and integration of assessment features to support an immersive training experience.",
    linkedin:
      "https://www.linkedin.com/in/vikasini-s-162814331?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Krisnan",
    role: "Mechanical Engineer",
    photo: krisnanPhoto,
    bio: "Contributed to the mechanical design and development of the project, providing guidance on system workflow, physical setup, component integration, and the design considerations required for implementing the sensor-enabled retinoscope interface.",
    linkedin:
      "https://www.linkedin.com/in/krisnan?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Brathikan",
    role: "Innovation Expert",
    photo: brathikanPhoto,
    bio: "Provided innovation guidance throughout the project lifecycle, supporting concept development, iterative improvements, solution refinement, and strategic decision-making. Contributed to evaluating design alternatives, validating implementation approaches, and ensuring the solution evolved through continuous iteration and improvement.",
    linkedin:
      "https://www.linkedin.com/in/brathikan?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

function Team() {
  return (
    <section id="team" className="relative py-12" style={{ borderBottom: '1px solid #2F2F2F' }}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
                The Team
              </div>
              <h2 className="font-display mt-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.05] text-foreground">
                Clinicians. Engineers. <em className="not-italic text-gradient">Educators.</em>
              </h2>
            </div>
            <div className="text-muted-foreground text-sm">
              Meet the multidisciplinary team driving the future of ophthalmic training.
            </div>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.08}>
              <div className="glass hover:glass-strong rounded-3xl p-5 flex flex-col h-full relative overflow-hidden group hover:border-[var(--cyan-glow)]/50 hover:shadow-[0_10px_35px_-5px_rgba(107,123,92,0.15)] transition-all duration-500" style={{ border: '1px solid #A8A8A8' }}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-secondary" style={{ border: '1px solid #2F2F2F' }}>
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                </div>
                <div className="flex flex-col flex-grow">
                  <h3 className="text-foreground font-display text-2xl tracking-tight group-hover:text-[var(--cyan-glow)] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <span className="text-[var(--cyan-glow)]/90 text-xs font-medium uppercase tracking-[0.15em] mt-1 mb-4 block">
                    {member.role}
                  </span>
                  <p className="text-muted-foreground text-sm leading-relaxed font-sans flex-grow mb-5">
                    {member.bio}
                  </p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-[var(--cyan-glow)] hover:text-foreground transition-colors duration-300 w-fit mt-auto"
                  >
                    <Linkedin className="size-3.5" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Contact / Footer                                                */
/* ============================================================== */

function Contact() {
  return (
    <section
      id="contact"
      className="relative pt-14 pb-10 overflow-hidden bg-[#1F2420] text-white"
      style={{ borderTop: '1px solid #2F2F2F' }}
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-[var(--vr-blue)]/10 blur-[160px]" />
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="text-center">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--cyan-glow)]">
              Get in Touch
            </div>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,5vw,4.5rem)] leading-[1] text-white">
              Let's Improve
              <br />
              <em className="not-italic text-[var(--primary)]">Vision Care</em> Together.
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/60 text-base">
              Whether you're an institution, educator, or clinician — we'd love to design a pilot
              with your program.
            </p>
            <div className="mt-7 flex justify-center">
              <MagneticButton
                onClick={() => {
                  window.location.href = "mailto:info.vrsimulator@gmail.com";
                }}
              >
                Contact Us <ArrowRight className="size-4" />
              </MagneticButton>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-3 gap-5">
          {[
            { icon: Mail, label: "Email", value: "info.vrsimulator@gmail.com" },
            { icon: Phone, label: "Phone", value: "+91 90037 93999" },
            { icon: Building2, label: "Institution", value: "Kumaraguru College of Technology" },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.label} className="glass rounded-2xl p-7" style={{ border: '1px solid #2F2F2F' }}>
                <div className="size-10 rounded-xl bg-[var(--cyan-glow)]/10 border border-[var(--cyan-glow)]/20 flex items-center justify-center">
                  <Icon className="size-4 text-[var(--cyan-glow)]" />
                </div>
                <div className="mt-4 text-[10px] uppercase tracking-widest text-[#5E5E5E]">
                  {c.label}
                </div>
                <div className="mt-1 text-[#1F1F1F]">{c.value}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/40">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-md bg-gradient-to-br from-[var(--cyan-glow)] to-[var(--vr-blue)] flex items-center justify-center">
              <Eye className="size-3 text-[#1F2420]" />
            </div>
            <span>© {new Date().getFullYear()} RetinoVR. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span className="flex items-center gap-1.5">
              <Globe className="size-3" /> Global
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== */
/*  Page                                                            */
/* ============================================================== */

export default function LandingPage() {
  const [activePage, setActivePage] = useState<PageKey>("Home");

  return (
    <main className="bg-background text-foreground min-h-screen">
      <Nav activePage={activePage} setActivePage={setActivePage} />

      {activePage === "Home" && (
        <>
          <Hero onNavigateProduct={(section) => {
            setActivePage("product");
            window.scrollTo({ top: 0, behavior: "smooth" });
            setTimeout(() => scrollToId(section), 100);
          }} />
          <VisionMission />
          <Impact />
          <Discover />
          <Comparison />
        </>
      )}

      {activePage === "product" && (
        <>
          <div className="pt-24" />
          <Product />
          <Features />
        </>
      )}

      {activePage === "team" && (
        <>
          <div className="pt-24" />
          <Team />
        </>
      )}

      {activePage === "faq" && (
        <>
          <div className="pt-24" />
          <FAQ />
        </>
      )}

      <Contact />
    </main>
  );
}
