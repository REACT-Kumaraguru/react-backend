import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap, Layers, Wind, Compass, Sun, Gauge, Box, Shield, Briefcase, User, Mail, Phone, Building, Linkedin } from "lucide-react";

import { Nav } from "./components/Nav";
import { ThermalParticles } from "./components/ThermalParticles";
import { Reveal } from "./components/Reveal";
import { SectionLabel } from "./components/SectionLabel";

const heroRoll = "/therbel-assets/hero-roll.jpg";
const explodedLayers = "/therbel-assets/exploded-layers.jpg";
const thermalCompare = "/therbel-assets/thermal-compare.jpg";
const appDrying = "/therbel-assets/app-drying.jpg";
const appFisheries = "/therbel-assets/app-fisheries.jpg";
const appRural = "/therbel-assets/app-rural.jpg";
const appProcess = "/therbel-assets/app-process.jpg";
const deployment = "/therbel-assets/deployment.jpg";
const founderLab = "/therbel-assets/founder-lab.jpg";
const finalCta = "/therbel-assets/final-cta.jpg";

const beeviPhoto = "/therbel-assets/people/beevi.jpeg";
const brathikanPhoto = "/therbel-assets/people/brathikan.jpeg";
const krisnanPhoto = "/therbel-assets/people/krisnan.jpeg";

export default function TherbelApp() {
  return (
    <main id="top" className="therbel-page relative min-h-screen bg-background text-foreground noise">
      <Nav />
      <Hero />
      <Problem />
      <Breakthrough />
      <HowItWorks />
      <Performance />
      <Comparison />
      <Applications />
      <Deployment />
      <Timeline />
      <Attributes />
      <Market />
      <Vision />
      <Founder />
      <Team />
      <FinalCTA />
      <ContactUs />
      <Footer />
    </main>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} className="relative isolate min-h-screen overflow-hidden pt-32">
      {/* ambient glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 70% 30%, oklch(0.65 0.16 50 / 0.18), transparent 60%), radial-gradient(50% 60% at 20% 70%, oklch(0.78 0.13 80 / 0.10), transparent 60%)",
        }}
      />
      <ThermalParticles count={50} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <motion.div className="lg:col-span-6 relative z-10" style={{ y, opacity }}>
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.32em] text-primary backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Portable Thermal Infrastructure
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
              THERMAL <br />
              INFRASTRUCTURE. <br />
              <span className="text-gradient-gold">UNROLLED.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Therbel transforms sunlight into deployable heat through a flexible photothermal
              platform engineered for drying, food preservation and low-temperature process heat.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <ul className="mt-8 space-y-2 text-sm text-foreground/80">
              {["No rigid collectors.", "No heavy installations.", "No electrical input."].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-px w-6 bg-primary/60" />
                  {t}
                </li>
              ))}
              <li className="flex items-center gap-3 pt-2 font-display text-base font-semibold text-primary">
                <span className="h-px w-6 bg-primary" />
                Just roll, deploy and generate heat.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#how"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:gold-glow"
              >
                <span className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 animate-shimmer" />
                See How It Works
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#applications"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground/90 transition-all hover:border-primary/60 hover:text-primary"
              >
                Explore Applications
              </a>
            </div>
          </Reveal>
        </motion.div>

        {/* Right: floating roll */}
        <motion.div className="relative lg:col-span-6 z-0" style={{ scale }}>
          <Reveal delay={0.15}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-10 -z-10 rounded-full opacity-80"
                style={{
                  background:
                    "radial-gradient(closest-side, oklch(0.65 0.16 50 / 0.45), transparent 70%)",
                }}
              />
              <motion.div
                animate={{ y: [0, -14, 0], rotate: [0, 0.4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-square max-w-md lg:max-w-lg mx-auto overflow-hidden rounded-3xl border border-border glass-strong thermal-glow"
              >
                <img
                  src={heroRoll}
                  alt="Therbel rollable thermal sheet partially unrolled with copper edge glow"
                  className="h-full w-full object-cover"
                  width={1024}
                  height={1024}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              </motion.div>

              {/* HUD chips */}
              <div className="absolute -bottom-6 left-6 hidden gap-2 sm:flex">
                <Chip label="Δ T" value="+33°C" />
                <Chip label="Mass" value="0.9 kg/m²" />
                <Chip label="Input" value="0 W" />
              </div>
            </div>
          </Reveal>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        Scroll
      </div>
    </section>
  );
}

function Chip({ label, value }) {
  return (
    <div className="rounded-xl border border-border bg-surface/70 px-3 py-2 backdrop-blur-lg">
      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="font-display text-sm font-semibold text-primary">{value}</div>
    </div>
  );
}

/* ---------------- PROBLEM ---------------- */

function Problem() {
  const stats = [
    {
      title: "Post-Harvest Losses",
      stat: "40%",
      copy: "Up to forty percent losses observed across some agricultural value chains.",
    },
    {
      title: "Energy Poverty",
      stat: "1.2B",
      copy: "Thermal energy remains inaccessible across vast rural and off-grid regions.",
    },
    {
      title: "Infrastructure Gap",
      stat: "98%",
      copy: "Most thermal systems remain fixed, heavy, and capital intensive to deploy.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-32">
      <WorldMap />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, transparent, oklch(0.16 0 0) 50%, transparent)" }}
      />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>The Problem</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-4xl font-display text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-6xl">
            One-third of food produced is lost before it reaches the market.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/40 p-8 backdrop-blur transition-all hover:border-primary/40 hover:bg-surface/70">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="font-display text-6xl font-extrabold text-gradient-gold">{s.stat}</div>
                <div className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-foreground/80">
                  {s.title}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorldMap() {
  // dot grid simulating world map
  const dots = [];
  for (let i = 0; i < 30; i++) {
    for (let j = 0; j < 60; j++) {
      // crude landmass shape via noise-ish pattern
      const x = j / 60;
      const y = i / 30;
      const land =
        (Math.sin(x * 12 + y * 8) + Math.cos(y * 14 - x * 6)) * 0.5 > 0.35 &&
        Math.random() > 0.35;
      if (land) {
        dots.push({ x: j * (100 / 60), y: i * (100 / 30), o: 0.2 + Math.random() * 0.6 });
      }
    }
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-40">
      <svg viewBox="0 0 100 50" className="h-full w-full max-w-6xl">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="0.18" fill="oklch(0.78 0.13 80)" opacity={d.o} />
        ))}
      </svg>
    </div>
  );
}

/* ---------------- BREAKTHROUGH ---------------- */

function Breakthrough() {
  const layers = [
    { n: "01", name: "Transparent Upper Membrane", desc: "Semi-transparent protective film." },
    { n: "02", name: "Thermal Propagation Region", desc: "Engineered conductive matrix." },
    { n: "03", name: "Radiative Control Layer", desc: "Iridescent emissivity tuning." },
    { n: "04", name: "Selective Absorber", desc: "Broadband photothermal capture." },
    { n: "05", name: "Reflective Boundary", desc: "Metallic mirror, loss containment." },
  ];

  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>The Breakthrough</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
                Meet <span className="text-gradient-gold">Therbel™</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-xl text-foreground/80">A Flexible Thermal Sheet.</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Five precision-engineered material layers collaborate to capture sunlight,
                propagate energy through a tuned matrix, and contain heat with the integrity of
                an aerospace-grade composite.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <ul className="mt-10 space-y-3">
                {layers.map((l) => (
                  <li
                    key={l.n}
                    className="group flex items-start gap-4 rounded-xl border border-transparent p-3 transition-all hover:border-border hover:bg-surface/40"
                  >
                    <span className="mt-0.5 font-display text-xs text-primary/80">{l.n}</span>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{l.name}</div>
                      <div className="text-xs text-muted-foreground">{l.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-16 -z-10 rounded-full opacity-70"
                  style={{
                    background:
                      "radial-gradient(closest-side, oklch(0.78 0.13 80 / 0.25), transparent 70%)",
                  }}
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  className="relative overflow-hidden rounded-3xl border border-border glass-strong"
                >
                  <img
                    src={explodedLayers}
                    alt="Exploded view of Therbel's five-layer thermal architecture"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={1280}
                    height={1280}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent" />
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */

function HowItWorks() {
  const cards = [
    {
      icon: Sun,
      title: "Capture",
      copy: "Therbel absorbs sunlight across a broad range of operating conditions.",
    },
    {
      icon: Layers,
      title: "Retain",
      copy: "The engineered architecture suppresses thermal losses across every interface.",
    },
    {
      icon: Gauge,
      title: "Self-Regulate",
      copy: "Passive thermal regulation activates automatically — no sensors, no controls.",
    },
  ];

  return (
    <section id="how" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>How It Works</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Three principles. <span className="text-gradient-gold">Zero moving parts.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-surface/70 to-surface/30 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:thermal-glow">
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(closest-side, oklch(0.65 0.16 50 / 0.4), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Step 0{i + 1}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold">{c.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.copy}</p>

                  <div className="mt-10 h-24 overflow-hidden rounded-xl border border-border bg-background/50">
                    <Animation index={i} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Animation({ index }) {
  if (index === 0) {
    return (
      <div className="relative h-full w-full">
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary"
            style={{ left: `${(i * 7) % 100}%`, top: "-4px" }}
            animate={{ y: ["0%", "120%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
        <div className="absolute inset-x-2 bottom-2 h-1 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.65 0.16 50 / 0.5), oklch(0.78 0.13 80 / 0.5), transparent)",
            backgroundSize: "200% 100%",
            filter: "blur(8px)",
          }}
        />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-x-2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            style={{ top: `${25 + i * 25}%` }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="relative flex h-full items-center justify-center">
      <motion.div
        className="h-14 w-14 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.13 80 / 0.9), oklch(0.65 0.16 50 / 0.3) 60%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ---------------- PERFORMANCE ---------------- */

function Performance() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Thermal Performance</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Engineered For <span className="text-gradient-gold">Heat Retention.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Side-by-side thermal imaging under identical solar exposure. Therbel sustains nearly
            double the surface temperature of open conditions, repeatably.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <ThermalPanel label="Open Exposure" temp="40°C" image={thermalCompare} clip="left" />
            <ThermalPanel label="With Therbel" temp="73°C" image={thermalCompare} clip="right" highlight />
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <Metric label="Δ Surface Temp" value="+33°C" />
            <Metric label="Energy Input" value="Solar only" />
            <Metric label="Mass" value="< 1 kg/m²" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ThermalPanel({ label, temp, image, clip, highlight = false }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${highlight ? "border-primary/50 thermal-glow" : "border-border"
        } bg-surface/40`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={`${label} thermal map`}
          loading="lazy"
          className="absolute h-full w-[200%] max-w-none object-cover"
          style={{ left: clip === "left" ? "0%" : "-100%" }}
          width={1536}
          height={896}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        {/* Measurement HUD */}
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-warm/70" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-warm/20" />
          <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-warm/20" />
        </div>
      </div>
      <div className="flex items-end justify-between p-6">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
          <div className={`mt-1 font-display text-4xl font-extrabold ${highlight ? "text-gradient-gold" : "text-foreground"}`}>
            {temp}
          </div>
        </div>
        <div className="text-right text-[10px] uppercase tracking-widest text-muted-foreground">
          Sample · 240s
          <br />
          AM 1.5G · Ambient 24°C
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/40 p-6">
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl font-bold text-foreground">{value}</div>
    </div>
  );
}

/* ---------------- COMPARISON ---------------- */

function Comparison() {
  const rows = [
    ["Rigid collectors", "Flexible sheet"],
    ["Heavy installation", "Roll-and-deploy"],
    ["Fixed geometry", "Conformable"],
    ["Complex systems", "Passive operation"],
    ["Difficult transport", "Portable"],
  ];

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel>Why Therbel Is Different</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            A category change, not an iteration.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-border glass">
            <div className="grid grid-cols-2 border-b border-border bg-surface/50 px-8 py-5 text-[10px] uppercase tracking-[0.3em]">
              <div className="text-muted-foreground">Traditional Solar Thermal</div>
              <div className="text-primary">Therbel</div>
            </div>
            {rows.map(([a, b], i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="grid grid-cols-2 items-center border-t border-border/40 px-8 py-6 transition-colors hover:bg-surface/40"
              >
                <div className="text-muted-foreground line-through decoration-destructive/60">{a}</div>
                <div className="font-display text-base font-semibold text-foreground">{b}</div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- APPLICATIONS ---------------- */

function Applications() {
  const apps = [
    { title: "Agricultural Drying", desc: "Fruits, herbs, spices and seeds inside a deployable thermal tunnel.", image: appDrying },
    { title: "Fisheries", desc: "Portable drying infrastructure near coastal processing operations.", image: appFisheries },
    { title: "Rural Enterprises", desc: "Heat generation across off-grid and remote locations.", image: appRural },
    { title: "Process Heat", desc: "Low-temperature industrial process heat applications.", image: appProcess },
  ];

  return (
    <section id="applications" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Applications</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            One platform. <span className="text-gradient-gold">Many surfaces of impact.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {apps.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="group relative h-[460px] overflow-hidden rounded-2xl border border-border bg-surface/40">
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  width={1024}
                  height={1280}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-primary">
                    0{i + 1} · Application
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold">{a.title}</h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">{a.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- DEPLOYMENT ---------------- */

function Deployment() {
  const stages = [
    { n: "01", label: "Rolled", desc: "Compact transport state." },
    { n: "02", label: "Unrolled", desc: "Surface deployment." },
    { n: "03", label: "Tunnel", desc: "Structural drying enclosure." },
  ];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Deployment</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Roll. Unroll. <span className="text-gradient-gold">Become infrastructure.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mt-16 overflow-hidden rounded-3xl border border-border glass-strong">
            <img
              src={deployment}
              alt="Therbel deployment configurations from rolled to tunnel"
              loading="lazy"
              className="h-full w-full object-cover"
              width={1536}
              height={896}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {stages.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface/40 p-6">
                <span className="font-display text-3xl font-extrabold text-gradient-gold">{s.n}</span>
                <div>
                  <div className="font-display text-base font-semibold">{s.label}</div>
                  <div className="text-xs text-muted-foreground">{s.desc}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TIMELINE / R&D ---------------- */

function Timeline() {
  const steps = [
    { n: "01", title: "EM Simulation", desc: "Electromagnetic modelling of layer response." },
    { n: "02", title: "Prototype Fabrication", desc: "Laboratory-built sheet samples." },
    { n: "03", title: "Controlled Experiment", desc: "Performance under calibrated heat sources." },
    { n: "04", title: "Validation", desc: "Side-by-side drying benchmarks." },
    { n: "05", title: "Iteration", desc: "Refined geometries and material stacks." },
    { n: "06", title: "Optimized Therbel", desc: "Production-grade flexible sheet." },
  ];
  return (
    <section id="technology" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Research & Development</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Built Through <span className="text-gradient-gold">Scientific Iteration.</span>
          </h2>
        </Reveal>

        <div className="mt-16 overflow-x-auto pb-4">
          <div className="relative flex min-w-[900px] gap-4">
            {/* timeline rail */}
            <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06} className="relative flex-1">
                <div className="flex justify-center">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-background font-display text-sm font-bold text-primary gold-glow">
                    {s.n}
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-border bg-surface/40 p-5 text-center">
                  <div className="font-display text-sm font-semibold">{s.title}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ATTRIBUTES ---------------- */

function Attributes() {
  const items = [
    { icon: Wind, title: "Lightweight", desc: "Rollable architecture." },
    { icon: Box, title: "Modular", desc: "Scalable deployment." },
    { icon: Sun, title: "Off-Grid", desc: "Powered directly by sunlight." },
    { icon: Zap, title: "Passive", desc: "No sensors. No motors. No active controls." },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Key Attributes</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Designed for <span className="text-gradient-gold">reality.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/30 p-8 transition-all hover:border-primary/40">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-all group-hover:gold-glow">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- MARKET ---------------- */

function Market() {
  const markets = ["Agriculture", "Food Processing", "Fisheries", "Industrial Heat", "Water Heating"];
  return (
    <section className="relative overflow-hidden py-32">
      <WorldMap />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Market Opportunity</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            A Massive <span className="text-gradient-gold">Global Opportunity.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            Therbel addresses thermal energy demand across five global verticals representing
            trillions in cumulative infrastructure and consumption.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {markets.map((m, i) => (
            <Reveal key={m} delay={i * 0.05}>
              <div className="relative overflow-hidden rounded-xl border border-border bg-surface/50 p-5 backdrop-blur">
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Vertical</div>
                <div className="mt-2 font-display text-base font-semibold">{m}</div>
                <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-primary animate-pulse-thermal" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- VISION ---------------- */

function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden py-40">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 50%, oklch(0.65 0.16 50 / 0.18), transparent 65%)",
        }}
      />
      <ThermalParticles count={30} />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <SectionLabel>
            <span className="mx-auto">Vision</span>
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-[1] tracking-tight text-balance">
            Reimagining <span className="text-gradient-gold">Thermal Infrastructure.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mx-auto mt-10 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              For over a century, thermal systems have been designed as permanent installations —
              heavy, fixed, capital intensive.
            </p>
            <p className="text-foreground/90">
              Therbel introduces a fundamentally different approach.
            </p>
            <p>
              Thermal infrastructure that is portable, scalable and deployable wherever heat is
              needed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FOUNDER ---------------- */

function Founder() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>Origin</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
                Why We Built <span className="text-gradient-gold">Therbel.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Therbel was forged in the lab through years of patient material science — sketches,
                failed prototypes, iterative refinement and quiet conviction that thermal
                infrastructure deserved to be reinvented.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary/80">
                <Compass className="h-4 w-4" /> Founded by material scientists
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="grid grid-cols-6 gap-4">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="col-span-4 overflow-hidden rounded-2xl border border-border glass-strong"
                >
                  <img
                    src={founderLab}
                    alt="Researcher inspecting a Therbel prototype in the lab"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                    width={1280}
                    height={960}
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="col-span-2 overflow-hidden rounded-2xl border border-border glass"
                >
                  <img
                    src={heroRoll}
                    alt="Therbel prototype roll"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                    width={600}
                    height={800}
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="col-span-3 overflow-hidden rounded-2xl border border-border glass"
                >
                  <img
                    src={explodedLayers}
                    alt="Material architecture study"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                    width={800}
                    height={600}
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
                  className="col-span-3 overflow-hidden rounded-2xl border border-border glass"
                >
                  <img
                    src={appDrying}
                    alt="Drying experiment"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                    width={800}
                    height={600}
                  />
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- TEAM ---------------- */

const teamMembers = [
  {
    name: "Rukaiya Beevi M",
    role: "Founder",
    icon: Shield,
    photo: beeviPhoto,
    summary:
      "Building next-generation sustainable technologies through innovation in photonics, energy systems, and applied engineering. Driven by curiosity and a passion for meaningful impact, she leads the company's vision of transforming scientific discoveries into real-world solutions.",
    linkedin: "https://www.linkedin.com/in/rukaiyabeevi/",
  },
  {
    name: "Brathikan V M",
    role: "Co-Founder & Chief Innovation Officer",
    icon: Briefcase,
    photo: brathikanPhoto,
    summary:
      "Leading innovation at the intersection of engineering, sustainability, and technology development. Known for his systems-level thinking and multidisciplinary expertise, he drives the creation of transformative solutions that turn ambitious ideas into lasting impact.",
    linkedin: "https://www.linkedin.com/in/brathikan/",
  },
  {
    name: "Krisnan K",
    role: "Co-Founder & Mechanical Systems Engineer",
    icon: User,
    photo: krisnanPhoto,
    summary:
      "Driving the realization of technology from concept to deployment through engineering excellence and product development. Combining deep expertise in mechanical systems with a strong execution mindset, he ensures innovations are built to perform reliably in the real world.",
    linkedin: "https://www.linkedin.com/in/krisnan/",
  },
];

function Team() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 -translate-y-1/2 opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.65 0.16 50 / 0.45), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal>
            <SectionLabel>Our People</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Meet The <span className="text-gradient-gold">Team.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-base text-muted-foreground sm:text-lg">
              We are a group of material scientists, engineering innovators, and systems builders
              dedicated to unrolling the future of portable thermal infrastructure.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {teamMembers.map((member, index) => {
            const Icon = member.icon;
            return (
              <Reveal key={member.name} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative flex flex-col h-full overflow-hidden rounded-3xl border border-border bg-surface/40 p-6 backdrop-blur-md glass transition-colors duration-300 hover:border-primary/40 hover:bg-surface/60 group"
                >
                  {/* Glowing highlight indicator */}
                  <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Photo Area */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-background/50 transition-all duration-300 group-hover:border-primary/20">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      width={400}
                      height={533}
                    />
                    {/* Subtle gradient overlay to mesh with the background */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Member Details */}
                  <div className="mt-6 flex-grow flex flex-col">
                    <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-primary">
                      <Icon className="h-3.5 w-3.5 opacity-80" />
                      {member.role}
                    </div>

                    <h3 className="mt-3 text-xl font-bold font-display text-white group-hover:text-primary transition-colors duration-300">
                      {member.name}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground/90 flex-grow font-sans">
                      {member.summary}
                    </p>

                    {member.linkedin && (
                      <div className="mt-6 pt-4 border-t border-border/30 flex items-center">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          <Linkedin className="h-4 w-4 text-primary/80 transition-colors group-hover:text-primary" />
                          <span>LinkedIn</span>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FINAL CTA ---------------- */

function FinalCTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden py-40">
      <img
        src={finalCta}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
        width={1536}
        height={1024}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 60%, transparent, oklch(0.12 0 0) 75%)",
        }}
      />
      <ThermalParticles count={50} />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
            THE FUTURE OF HEAT <br />
            COMES ON A <span className="text-gradient-gold">ROLL.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-base text-muted-foreground">
            Building the next generation of deployable thermal infrastructure.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:partner@therbel.com"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-all hover:gold-glow"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONTACT US ---------------- */

function ContactUs() {
  return (
    <section id="contact-us" className="relative border-t border-border/40 py-24 overflow-hidden bg-surface/20">
      {/* Ambient warm glow */}
      <div
        aria-hidden
        className="absolute left-1/3 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.13 80 / 0.35), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>Connect</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl mt-4">
                Contact <span className="text-gradient-gold">Us.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                For inquiries, academic partnership discussions, or technical queries, please connect with us directly or reach out through our host institution.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="flex flex-col gap-6">

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur glass transition-all hover:border-primary/30 group">
                  <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/25">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Email</h4>
                    <a href="mailto:info.therbel@kct.ac.in" className="mt-1 block text-base font-semibold text-foreground hover:text-primary transition-colors">
                      info.therbel@kct.ac.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur glass transition-all hover:border-primary/30 group">
                  <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/25">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Phone Number</h4>
                    <a href="tel:+919840281491" className="mt-1 block text-base font-semibold text-foreground hover:text-primary transition-colors">
                      +91 9840281491
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur glass transition-all hover:border-primary/30 group">
                  <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/25">
                    <Building className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Institution</h4>
                    <p className="mt-1 text-base font-semibold text-foreground">
                      Kumaraguru College of Technology
                    </p>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.3em]">
          <span className="h-2 w-2 rounded-full bg-primary" />
          THERBEL
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          © {new Date().getFullYear()} Therbel — Portable Thermal Infrastructure
        </div>
      </div>
    </footer>
  );
}
