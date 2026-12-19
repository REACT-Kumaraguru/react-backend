import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Scale, ShieldCheck, Quote } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { FadeUp } from '../components/AboutCom/FadeUp';
import { RotatingText } from '../components/AboutCom/RotatingText';
import '../components/AboutCom/about.css';
import brathikanImg from '../assets/people/brathikan-vm.png';
import { usePageMeta } from '../lib/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

/* ── Data (unchanged) ── */
const methodologyItems = [
  {
    label: 'Research',
    body: 'The field is the classroom. The process begins with research that understands problems from within the communities where they exist, engaging directly with real-world challenges and the people who experience them.',
  },
  {
    label: 'Institute',
    body: 'RIACT is an institute in the fullest sense: a lasting home for the disciplined application of knowledge to build something that functions. A social worker who builds an NGO that endures is building institutions. A manager who creates a model that sustains a community cooperative is engineering systems. At RIACT, this way of thinking belongs to every discipline.',
  },
  {
    label: 'Applied',
    body: 'Knowledge that cannot act on a real problem remains incomplete. Every framework, learning experience, mentorship interaction, and research effort at RIACT exists in service of creating solutions that are built, tested, and refined in the field.',
  },
  {
    label: 'Collaborative',
    body: 'The communities who experience challenges are co-creators in shaping solutions. RIACT brings together diverse disciplines, expertise, and perspectives to build solutions through collective intelligence and shared ownership.',
  },
  {
    label: 'Transformation',
    body: 'The measure of RIACT’s work is whether it creates meaningful change for the people and communities it serves. Everything else is a process towards that outcome.',
  },
];

const frameworks = [
  {
    title: 'Domain Intelligence Framework',
    body: 'Nine structured lenses applied to every problem before anything is built. They surface what most practitioners miss: who benefits from the problem remaining unsolved, why previous solutions failed at scale, exactly where intervention can change things. It enables rigorous problem diagnosis before action begins. The frameworks are being published openly for anyone to use.',
  },
  {
    title: 'CALIBRATE Community Assessment',
    body: 'Before any intervention begins, every community is assessed through eighteen structured questions covering readiness, trust, infrastructure, governance, and existing interventions. A solution is designed only when the community is prepared to receive it and the conditions for meaningful collaboration have been established.',
  },
  {
    title: 'MMD Classification',
    body: 'Every solution need is classified as a material gap, a method gap or a design gap. Naming the gap first shows what kind of solution the problem calls for.',
  },
];


/* ── Sub-components ── */
const SectionLabel = ({ children, tone = 'light' }) => (
  <p
    className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${
      tone === 'dark' ? 'text-[#FFB4AA]' : 'text-[#E76758]'
    }`}
  >
    {children}
  </p>
);

const CtaRow = ({ dark = false }) => (
  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
    <Link
      to="/programmes"
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.025] ${
        dark
          ? 'bg-white text-[#0F2A44] hover:bg-white/90'
          : 'bg-[#0F2A44] text-white hover:bg-[#153a5d]'
      }`}
      style={{ willChange: 'transform' }}
    >
      Join RIACT
      <ArrowRight className="about-arrow-icon h-5 w-5" aria-hidden="true" />
    </Link>
    
  </div>
);

/* ── Spring heading wrapper ── */
const SpringHeading = ({ children, as: Tag = 'h2', className = '', delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref} className="about-heading-clip">
      <motion.div
        initial={{ opacity: 0, y: 140 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ type: 'spring', damping: 60, stiffness: 350, mass: 1, delay }}
        style={{ willChange: 'transform, opacity' }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    </div>
  );
};

/* ── Methodology stacked-card reveal ── */
const MethodologyStack = () => {
  const sectionRef = useRef(null);
  const cardsRef   = useRef([]);
  const N = methodologyItems.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const cards   = cardsRef.current.filter(Boolean);
    if (prefersReduced || !section || cards.length < N) return;

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 48,
          scale: 0.94,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 55%',
            scrub: 0.5,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="methodology"
      className="relative bg-white px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[2fr_3fr] lg:gap-16 lg:items-start">
        {/* Heading — sticky on desktop while cards spread into view on the right */}
        <div className="mb-12 lg:mb-0 lg:sticky lg:top-28">
          <SectionLabel>The Methodology</SectionLabel>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            Every word in RIACT is a commitment.
          </h2>
          <p className="mt-5 text-xl leading-relaxed text-slate-600">
            Research. Institute. Applied. Collaborative. Transformation.
          </p>
        </div>

        {/* Cards — each reveals individually as user scrolls */}
        <div className="space-y-5">
          {methodologyItems.map((item, i) => (
            <div
              key={item.label}
              ref={el => cardsRef.current[i] = el}
              className="about-pipeline-card rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 shadow-md"
            >
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E76758]">
                {String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-[#0F2A44]">{item.label}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


/* ── Frameworks — tilt + spotlight hover cards ── */
const FRAMEWORK_ICONS = [Compass, Scale, ShieldCheck];

const FrameworkCard = ({ framework, index }) => {
  const cardRef = useRef(null);
  const Icon = FRAMEWORK_ICONS[index] ?? Compass;
  const prefersReducedRef = useRef(false);

  useEffect(() => {
    prefersReducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const onMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || prefersReducedRef.current) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.setProperty('--spot-x', `${px}%`);
    el.style.setProperty('--spot-y', `${py}%`);
    gsap.to(el, {
      rotateX: -ny * 7,
      rotateY: nx * 7,
      y: -6,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: true,
    });
  };

  const onMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, { rotateX: 0, rotateY: 0, y: 0, duration: 0.5, ease: 'power3.out', overwrite: true });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="about-framework-card h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <span className="about-framework-spotlight" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between">
        <span className="about-framework-icon flex h-11 w-11 items-center justify-center rounded-xl">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="about-framework-number text-4xl font-black leading-none select-none">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="relative z-10 mt-5 text-lg font-semibold leading-tight text-[#0F2A44]">
        {framework.title}
      </h3>
      <p className="relative z-10 mt-3 text-sm leading-relaxed text-slate-600">{framework.body}</p>
    </article>
  );
};

/* ══════════════════════════════════════════════════
   Main export
   ══════════════════════════════════════════════════ */
export const About = () => {
  usePageMeta({
    name: 'About',
    path: '/about',
    description:
      'How RIACT works: choosing the right problem before building a solution, the frameworks behind it, and its home at Kumaraguru Institutions, Coimbatore.',
  });
  const heroRef       = useRef(null);
  const heroTextRef   = useRef(null);

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.075,
      syncTouch: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 0.9,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);

    return () => {
      lenis.destroy();
      window.removeEventListener('resize', refresh);
      window.removeEventListener('load', refresh);
    };
  }, []);

  /* ── Hero page-load reveal (GSAP stagger) ── */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = heroTextRef.current?.querySelectorAll('.about-hero-el');
      if (!targets?.length) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: 26, filter: 'blur(10px)', willChange: 'transform, opacity, filter' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.1,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* ── Mouse parallax on hero ── */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let active = true;
    const textEl = heroTextRef.current;

    const onMove = (e) => {
      if (!active || !textEl) return;
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      gsap.to(textEl, { x: px * -8, y: py * -5, duration: 0.55, ease: 'power3.out' });
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      active = false;
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <main className="about-page min-h-screen bg-[#F5F7FA] text-slate-950">

      {/* ── HERO ── */}
      <section ref={heroRef} className="about-hero-section relative overflow-hidden bg-white px-6 pb-20 pt-32 sm:pb-24 sm:pt-40">
        {/* Decorative background — soft brand-colour glow, sits behind the text */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <motion.div
            className="absolute -top-24 -right-24 h-96 w-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(231,103,88,0.16) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(15,42,68,0.08) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(#0F2A44 1px, transparent 1px), linear-gradient(90deg, #0F2A44 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div ref={heroTextRef} style={{ willChange: 'transform' }}>
            <div className="about-hero-el">
              <SectionLabel>RIACT · Kumaraguru Institutions, Coimbatore</SectionLabel>
            </div>

            <h1 className="about-hero-el mt-6 max-w-5xl text-[clamp(1.75rem,7vw,3rem)] font-semibold leading-[1.08] tracking-tight text-[#0F2A44] sm:text-6xl sm:leading-[1.02] lg:text-7xl">
              <span className="block">India has the problems.</span>
              <span className="block text-[#E76758]">
                We build the{' '}
                <span className="inline-flex items-baseline whitespace-nowrap">
                  <RotatingText />.
                </span>
              </span>
            </h1>

            <p className="about-hero-el mt-8 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              RIACT is the institute where people, purpose and innovation come together to create lasting impact.
            </p>

            <div className="about-hero-el">
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      {/* ── MESSAGE FROM THE FOUNDER ── */}
      <section
        className="relative overflow-hidden px-6 pb-10 pt-10 sm:pb-16 sm:pt-20"
        style={{ background: 'linear-gradient(135deg, #0F2A44 0%, #163a5c 55%, #1c4a73 100%)' }}
      >
        <Quote
          className="pointer-events-none absolute -top-4 left-4 h-28 w-28 text-white/10 sm:left-8 sm:h-40 sm:w-40"
          strokeWidth={0}
          fill="currentColor"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-stretch">
          <div>
            <FadeUp>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                The Founder&apos;s Vision
              </h2>
            </FadeUp>

            <FadeUp delay={0.14}>
              <div className="mt-10 space-y-2.5 text-justify text-sm leading-snug text-white/75 sm:text-[18px]">
                <p className="relative transition-all duration-300 hover:translate-x-1 hover:text-white">
                  <span className="absolute -left-3 top-0 -translate-y-1/4 font-serif text-4xl font-bold text-[#E76758] sm:-left-8 sm:text-5xl">&ldquo;</span>
                  RIACT stands for social innovation, practised through entrepreneurship, genuine competence, and
                  the discipline of making good work visible to those who need to find it.
                </p>
                <p className="transition-all duration-300 hover:translate-x-1 hover:text-white">
                  We began with a simple observation. What a community shows you carries meaning, and that meaning
                  deepens with time spent in the field. We ask our students to earn that understanding fully before
                  they build.
                </p>
                <p className="transition-all duration-300 hover:translate-x-1 hover:text-white">
                  This conviction runs through three arms. RIACT Academics gives it a credentialed home, guiding
                  students from field understanding to research, invention, and venture. RIACT Circle gives it an
                  open home, welcoming anyone who brings real rigour to a real problem. RIACT Fellowship extends
                  it further, recognising social innovation already proving itself across India and the world.
                </p>
                <p className="transition-all duration-300 hover:translate-x-1 hover:text-white">
                  Three arms, one conviction: the finest solutions come from people who understood a problem
                  completely before they shaped an answer.
                </p>
                <p className="transition-all duration-300 hover:translate-x-1 hover:text-white">
                  I studied mechanical engineering at KCT, and later, as a Chevening Scholar, systems thinking at
                  Edinburgh. RIACT is where both have found their purpose.
                </p>
                <p className="transition-all duration-300 hover:translate-x-1 hover:text-white">
                  If you already carry this understanding, I would like to meet you.
                  <span className="ml-1 align-[-0.15em] font-serif text-4xl font-bold text-[#E76758] sm:text-5xl">&rdquo;</span>
                </p>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.2}>
            <div className="group relative mx-auto mt-6 w-full max-w-md lg:mx-0 lg:ml-auto lg:mt-25">
              <img
                src={brathikanImg}
                alt="Brathikan, Founding Head, RIACT"
                className="w-full scale-150 translate-y-[43px] transition-transform duration-300 ease-out group-hover:scale-[1.6]"
              />
              <div className="absolute -bottom-10 left-1/2 z-10 w-max -translate-x-1/2 text-center">
                <p className="text-lg font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">Brathikan</p>
                <p className="text-sm font-medium text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">Founding Head, RIACT</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── THE BELIEF ── */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <FadeUp>
              <SectionLabel>The Belief</SectionLabel>
            </FadeUp>
            <SpringHeading
              as="h2"
              className="mt-5 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl"
              delay={0.05}
            >
              Social problems are untapped opportunities. 
            </SpringHeading>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-slate-700">
            
            <FadeUp delay={0.08}>
              <p className="about-belief-p">
                Social problems are not just challenges to be addressed, they are opportunities for meaningful innovation. A real need that remains unsolved at scale represents a gap waiting for a sustainable solution.
              </p>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="about-belief-p">
                Farmers need better ways to reduce post-harvest losses. Patients need healthcare that is accessible and reliable. Families seek education that creates lasting outcomes. When solutions deliver real value, people adopt them, communities benefit, and impact can grow beyond external support.
              </p>
            </FadeUp>
            <FadeUp delay={0.24}>
              <p className="about-belief-p">
                At RIACT, we believe that many of India's most pressing challenges can be solved through innovations that are both socially impactful and economically sustainable. Rather than depending solely on grants, we focus on solutions that create value, sustain themselves, and continue to serve communities long after they are introduced.
              </p>
            </FadeUp>
            <FadeUp delay={0.32}>
              <blockquote className="about-blockquote border-l-4 border-[#E76758] pl-5 text-2xl font-semibold leading-snug text-[#0F2A44]">
                &ldquo;The ventures outlast the people who build them. That is the standard.&rdquo;
              </blockquote>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY (stacked card reveal) ── */}
      <MethodologyStack />

      {/* ── FRAMEWORKS ── */}
      <section className="bg-white px-6 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <FadeUp>
              <SectionLabel>The Frameworks</SectionLabel>
            </FadeUp>
            <SpringHeading
              as="h2"
              className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl"
              delay={0.05}
            >
              Three frameworks. One rigorous process.
            </SpringHeading>
            <FadeUp delay={0.1}>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                The RIACT methodology is a set of tools that give every student a repeatable,
                disciplined process regardless of domain, background or prior field experience.
              </p>
            </FadeUp>
          </div>

          <div
            className="about-framework-grid mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3"
            style={{ perspective: '1400px' }}
          >
            {frameworks.map((framework, i) => (
              <FadeUp key={framework.title} delay={i * 0.08} className="h-full">
                <FrameworkCard framework={framework} index={i} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTITUTION ── */}
      <section className="about-institution-section relative overflow-hidden px-6 py-16 sm:py-20">
        <span className="about-institution-blob about-institution-blob--1" aria-hidden="true" />
        <span className="about-institution-blob about-institution-blob--2" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <FadeUp>
              <SectionLabel>The Institution</SectionLabel>
            </FadeUp>
            <SpringHeading
              as="h2"
              className="mt-5 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl"
              delay={0.05}
            >
              Rooted at Kumaraguru Institutions, Coimbatore.
            </SpringHeading>
            <FadeUp delay={0.1}>
              <p className="mt-5 text-xl leading-relaxed text-slate-600">
                One of India&apos;s leading private institutions for engineering, management, and liberal arts.
              </p>
            </FadeUp>

          </div>
          <div className="space-y-6 text-lg leading-relaxed text-slate-700">
            <FadeUp delay={0}>
              <p className="about-institution-p">
                RIACT operates within Kumaraguru Institutions, based in Coimbatore, Tamil Nadu. The institute
                draws on its laboratories, fabrication facilities, academic mentors, and decades of industry and civil
                society relationships built across the region and beyond.
              </p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="about-institution-p">
                Kumaraguru Institutions has held one position consistently: education prepares students to contribute to
                society as well as to find employment. The RIACT methodology is the most direct expression of that position: a structured system that
                places students inside real problems and expects them to contribute meaningfully to their solution.
              </p>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="about-institution-p">
                The programmes at RIACT are academically accredited through partner Master&apos;s degrees across
                three academic units within Kumaraguru Institutions.
              </p>
            </FadeUp>
            <FadeUp delay={0.24}>
              <a
                href="https://kct.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="about-institution-link group inline-flex items-center gap-2 rounded-full border border-[#E76758]/30 bg-white px-6 py-3 text-base font-semibold text-[#E76758]"
              >
                Visit Kumaraguru Institutions
                <ArrowRight className="about-arrow-icon h-4 w-4" aria-hidden="true" />
              </a>
            </FadeUp>
          </div>
        </div>
      </section>

    </main>
  );
};
