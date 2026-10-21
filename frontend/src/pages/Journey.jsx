import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Globe, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   DATA  (unchanged)
───────────────────────────────────────────── */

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

const domains = [
  {
    title: 'Agriculture and Food Systems',
    desc: 'Smallholder farming, supply chains, food security, postharvest loss, agricultural markets.',
    Icon: AgricultureIcon,
    accent: '#B76E3B',
    tagBg: '#FBF3EC',
    tagBorder: 'rgba(183,110,59,0.35)',
  },
  {
    title: 'Health and Wellbeing',
    desc: 'Primary care access, diagnostics, maternal health, mental health, community health systems.',
    Icon: HealthIcon,
    accent: '#B33F62',
    tagBg: '#FBF0F3',
    tagBorder: 'rgba(179,63,98,0.35)',
  },
  {
    title: 'Environment and Climate',
    desc: 'Water, waste, energy, climate adaptation, ecological restoration, urban sustainability.',
    Icon: EnvironmentIcon,
    accent: '#2F6F5E',
    tagBg: '#EEF6F3',
    tagBorder: 'rgba(47,111,94,0.35)',
  },
  {
    title: 'Culture and Creative Economy',
    desc: 'Indigenous knowledge, craft, performing arts, creative livelihoods, cultural heritage.',
    Icon: CultureIcon,
    accent: '#6B4E9C',
    tagBg: '#F4F0FA',
    tagBorder: 'rgba(107,78,156,0.35)',
  },
  {
    title: 'Sustainable Communities',
    desc: 'Housing, infrastructure, governance, mobility, civic systems, community resilience.',
    Icon: CommunityIcon,
    accent: '#35618C',
    tagBg: '#EEF3F8',
    tagBorder: 'rgba(53,97,140,0.35)',
  },
  {
    title: 'Education and Livelihood',
    desc: 'Learning access, vocational pathways, skills systems, income security, economic mobility.',
    Icon: EducationIcon,
    accent: '#8C7A2E',
    tagBg: '#F8F5E9',
    tagBorder: 'rgba(140,122,46,0.35)',
  },
];

const frameworks = [
  {
    id: 'dif',
    name: 'Domain Intelligence Framework',
    description:
      'Nine structured lenses applied to every problem before anything is built. They surface what most practitioners miss, including who benefits from the problem remaining unsolved, why previous solutions failed at scale, where the genuine leverage point lies, and what kind of intervention can realistically change things. A fellow who has worked through all nine lenses can diagnose a problem. The specific lenses are proprietary to the centre and are not disclosed externally.',
    active: 'Phase 0 and Phase 1',
  },
  {
    id: 'mmd',
    name: 'MMD Build Classification',
    description:
      'Every solution built at the centre is classified as Material, Method, or Design, mapped directly to the Indian Patents Act. Material is a substance, compound, or formulation that is physically distinct and novel. Method is a process, protocol, or sequence that produces a repeatable outcome. Design is a device, system, software, or architecture that integrates components into a functioning whole. This classification is determined before building begins and anchors the entire IP strategy.',
    active: 'Phase 2 onward',
  },
  {
    id: 'calibrate',
    name: 'CALIBRATE Community Assessment',
    description:
      'Eighteen structured questions are assessed before any fellow enters a community with a proposed solution, covering readiness, trust, infrastructure, governance, and the existing intervention landscape. A solution does not arrive until the community is ready to receive it and the fellow has earned the social permission to work there.',
    active: 'Phase 1 and Phase 3',
  },
];

const phaseCards = [
  { number: 0, id: 'phase-0', designation: 'Civic Fellow', duration: '14 Days', focus: 'Community Immersion' },
  { number: 1, id: 'phase-1', designation: 'Researcher', duration: 'Months 1 to 3', focus: 'Problem Validation' },
  { number: 2, id: 'phase-2', designation: 'Engineer', duration: 'Months 4 to 6', focus: 'Proof of Concept' },
  { number: 3, id: 'phase-3', designation: 'Builder', duration: 'Months 7 to 9', focus: 'Minimum Viable Product' },
  { number: 4, id: 'phase-4', designation: 'Venture Founder', duration: 'Months 10 to 12', focus: 'Venture Registration' },
];

const phases = [
  {
    id: 'phase-0',
    number: 0,
    tag: 'PHASE 0  ·  14 DAYS',
    designation: 'Civic Fellow',
    subtitle: 'Community Immersion',
    paragraphs: [
      'Every REACT journey begins in the field. Before research, frameworks, or solution development, fellows spend fourteen days immersed in the communities they will eventually build with and for.',
      'Through structured engagement across five reality tracks in the Coimbatore region, they observe, listen, and develop a first-hand understanding of the people, systems, and challenges that shape everyday life.',
      'The five reality tracks are smallholder agriculture, water and sanitation infrastructure, government school systems, primary health access, and informal labour.',
      'The purpose of this phase is to replace assumptions with lived understanding. By engaging directly with communities, fellows identify meaningful problems and build the foundation for every stage that follows.',
    ],
    coursesLabel: 'Course in this phase',
    courses: [
      {
        name: 'Civic Fellow Immersion',
        description:
          'Structured field observation across all five reality tracks using the Domain Intelligence Framework, culminating in Domain Intelligence Cards for each domain.',
      },
    ],
    gateLabel: 'Gate outputs - all three required to advance',
    gates: [
      'Field Paper - A publication-ready, evidence-based paper grounded in field immersion and supported by original insights.',
      'Short Documentary - A compelling documentary with a clear narrative, created with informed consent from all participants. ',
      'Validated Problem Shortlist - A set of at least three field-validated problems, each with the potential to become a viable venture.',
    ],
  },
  {
    id: 'phase-1',
    number: 1,
    tag: 'PHASE 1  ·  MONTHS 1 TO 3',
    designation: 'Researcher',
    subtitle: 'Problem Validation',
    paragraphs: [
      'The problem identified during Community Immersion is rigorously tested and validated. Fellows examine national data, study existing solutions, and engage directly with the people experiencing the challenge. Using the complete Domain Intelligence Framework and the first application of CALIBRATE, they develop a systemic understanding of the problem before designing any intervention.',
    ],
    coursesLabel: 'Courses in this phase',
    courses: [
      {
        name: 'Social Problem Intelligence',
        description:
          'Research-driven problem definition, root cause analysis, stakeholder mapping, and publication-standard research writing.',
      },
      {
        name: 'Applied Engineering Fundamentals',
        description:
          'Hands-on engineering experiences that build practical problem-solving capabilities across physical and digital systems, regardless of academic discipline.',
      },
      {
        name: 'Technology Gap Analysis',
        description:
          'A comprehensive review of existing solutions to identify technological gaps across materials, methods, or access.',
      },
      {
        name: 'Expertise Development I',
        description:
          "Domain-specific learning that strengthens knowledge within the fellow's chosen impact area and supports deeper problem understanding.",
      },
    ],
    gateLabel: 'Gate outputs',
    gates: [
      'Research Report - An 8 to 12 pages mentor-reviewed report developed to publication standards.',
      'Technology Gap Analysis - A comprehensive analysis documenting the existing solution landscape and identified innovation opportunities.',
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    tag: 'PHASE 2  ·  MONTHS 4 TO 6',
    designation: 'Engineer',
    subtitle: 'Proof of Concept',
    paragraphs: [
      'Ideas begin to take shape as working solutions. Fellows use institutional laboratories, workshops, and fabrication facilities to develop and refine their first proof of concept. Every build is informed by field insights, with communities remaining active contributors throughout the development process. Alongside technical development, intellectual property strategies are developed and filings are prepared.',
    ],
    coursesLabel: 'Courses in this phase',
    courses: [
      {
        name: 'Proof of Concept Development',
        description:
          'Develop, test, and refine a proof of concept through iterative build–test cycles, supported by institutional infrastructure and documented to IP-compatible standards.',
      },
      {
        name: 'Intellectual Property Strategy',
        description:
          'Develop an intellectual property strategy through patent landscape analysis, IP classification, trade secret evaluation, and preparation for provisional patent filing under the Indian Patents Act.',
      },
      {
        name: 'Expertise Development II',
        description:
          'Deepen domain expertise by building a comprehensive understanding of existing interventions, field partners, and technical approaches within the chosen impact area.',
      },
      {
        name: 'Expertise Development III',
        description:
          "Apply domain expertise to the fellow's specific problem and solution, guided by practitioners with relevant field and technical experience.",
      },
    ],
    gateLabel: 'Gate outputs',
    gates: [
      'Working Proof of Concept - A functional proof of concept supported by documented results from at least two complete build–test–iterate cycles.',
      'Intellectual Property Outcome - A provisional patent filing or a formally documented trade secret strategy.',
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    tag: 'PHASE 3  ·  MONTHS 7 TO 9',
    designation: 'Builder',
    subtitle: 'Minimum Viable Product',
    paragraphs: [
      'The proof of concept evolves into a minimum viable product. Fellows develop, test, and refine their solution with real users in real-world conditions, using continuous feedback to improve its usability, effectiveness, and readiness for implementation. CALIBRATE is applied again to assess community readiness before every field intervention, ensuring the solution is tested with purpose and responsibility.',
    ],
    coursesLabel: 'Courses in this phase',
    courses: [
      {
        name: 'Product Development and Scale',
        description:
          'Develop and refine a minimum viable product through user testing, affinity mapping, design for manufacturing, and unit economics across multiple production scenarios.',
      },
      {
        name: 'Grant Writing and Advocacy',
        description:
          'Prepare competitive grant applications, develop a measurable Theory of Change, and communicate impact to the standards expected by investors and funding agencies.',
      },
      {
        name: 'Expertise Development IV',
        description:
          'Advance domain expertise by examining best practices, scalable models, and existing solutions relevant to the product or service being developed.',
      },
      {
        name: 'Expertise Development V',
        description:
          'Understand the venture landscape by analysing key players, identifying remaining gaps, and positioning the venture within the broader ecosystem.',
      },
    ],
    gateLabel: 'Gate outputs',
    gates: [
      'User-Tested MVP - A validated MVP or prototype tested with a minimum of five users, supported by documented observations and a comparison between Version 1 and Version 2.',
      'Unit Cost Model - A production cost model across three scenarios: 10, 100, and 1,000 units.',
      'Grant Application - A completed application submitted to at least one live funding scheme, with submission documentation.',
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    tag: 'PHASE 4  ·  MONTHS 10 TO 12',
    designation: 'Venture Founder',
    subtitle: 'Venture Registration',
    paragraphs: [
      'The solution becomes a venture. Fellows develop the business model, prepare an investor-ready pitch, and present their work at Demo Day before investors, industry leaders, faculty, partners, and community representatives.',
      'The venture is formally registered during the final semester as a company, LLP, or NGO, built around the REACT project and the community it was created to serve. Registration marks the transition from a project to a venture, while the Social Impact Report verifies the change created for the community.',
    ],
    coursesLabel: 'Courses in this phase',
    courses: [
      {
        name: 'Venture Architecture',
        description:
          'Develop the venture through entity registration, business model design, revenue planning, equity structuring, go-to-market strategy, and DPIIT Startup Recognition.',
      },
      {
        name: 'Financial Modelling and Economics',
        description:
          'Build a three-year financial model covering funding scenarios, cap table mechanics, and unit economics to support long-term sustainability.',
      },
      {
        name: 'Communication and Brand Strategy',
        description:
          "Develop the venture's identity through a professional pitch deck, brand strategy, origin story, Demo Day preparation, and SDG alignment documentation.",
      },
    ],
    gateLabel: 'Gate outputs',
    gates: [
      'Investor Pitch Deck - A ten-slide pitch presented at the public Demo Day and reviewed by the cohort and external experts.',
      'Registered Venture - A company, LLP, or NGO formally registered and submitted to the REACT Programme Office during the final semester.',
      'Social Impact Report - A 2,000-3,000-word report with verified evidence of measurable impact, validated by the partner community or organisation.',
    ],
  },
];

const ventureTypes = [
  {
    name: 'Commercial Venture',
    definition:
      'A market-facing entity that solves a problem through a product or service and is financially self-sustaining. It grows because it earns. It earns because it works.',
    registeredAs: 'Startup - private limited, LLP, or sole proprietorship',
    examples: ['AgriTech product', 'Health diagnostic device', 'Artisan marketplace platform'],
  },
  {
    name: 'Social Venture',
    definition:
      'A community-facing organisation that addresses a problem through coordinated action, services, or advocacy. Social impact is the primary metric. Earned revenue sustains the mission.',
    registeredAs: 'NGO · Section 8 Company · Self-Help Group · Cooperative',
    examples: ['Community health program', 'Farmer cooperative', 'Livelihood collective'],
  },
  {
    name: 'Civic Venture',
    definition:
      'A systemic intervention that organises people around a structural problem to create durable public change.',
    registeredAs: 'Movement · Residents Association · Think Tank · Policy Institute · Collective',
    examples: ['Urban governance coalition', 'District-level water forum', 'Cultural preservation body'],
  },
];

const gateColumns = [
  {
    title: 'What a gate assesses',
    body: 'Whether the fellow produced the required work to the required standard. The question is always the same: is this real enough to build on?',
  },
  {
    title: 'What happens when a gate is passed',
    body: 'The fellow earns their new designation and advances to the next phase. Written mentor feedback documents what was strong and what to carry forward.',
  },
  {
    title: 'What happens when resubmission is required',
    body: 'A structured seven-day revision window with written feedback on exactly what is missing. A resubmission reviewed by the same panel. If further work is required, a direct conversation with the Program Director. A fellow is never removed without that conversation.',
  },
];

const weeklyAnchors = [
  {
    name: 'Mentor Review',
    description:
      'One-on-one with the assigned domain mentor. Progress, blockers, next steps. The highest-leverage hour of the week. Three unexcused absences trigger a formal notice. Five trigger a probationary review.',
  },
  {
    name: 'Documentation Log',
    description:
      'A brief structured weekly submission - what was accomplished, what was learned, what is blocked, what the next week requires. Filed on the program platform. Builds the documentation discipline that every researcher and founder needs before they need it.',
  },
  {
    name: 'Cohort Share',
    description:
      'A five-minute update to the full cohort every week. What was built, what was tested, what the next milestone is. Creates the culture of shared progress that makes a cohort more than a collection of individuals working in parallel.',
  },
];

const portfolioLayers = [
  {
    number: 1,
    name: 'Identity',
    content: 'Domain specialisation, problem statement, venture type, one-page fellow profile.',
  },
  {
    number: 2,
    name: 'Evidence of Thinking',
    content: 'Field paper from the Civic Fellow phase, research report, technology gap analysis.',
  },
  {
    number: 3,
    name: 'Evidence of Building',
    content: 'Proof of concept documentation, IP filing record, MVP or prototype evidence, user testing feedback, iteration records.',
  },
  {
    number: 4,
    name: 'Evidence of Venturing',
    content: 'Business model, grant proposal, pitch deck, venture documentation, impact report.',
  },
  {
    number: 5,
    name: 'Evidence of Leadership',
    content: 'Gate assessment records and written mentor evaluations at each phase transition.',
  },
  {
    number: 6,
    name: 'Community Voice',
    content: "Statements from field partners and community members who witnessed the fellow's work and can speak to its impact.",
  },
  {
    number: 7,
    name: 'Recognition',
    content: 'Competition results, pitching records, module certifications, domain specialisation credential.',
  },
  {
    number: 8,
    name: 'The Fellow Statement',
    content: 'A 500-word personal reflection written at graduation - what the fellow believed at entry, what the field changed, what comes next. Sealed at graduation and never edited.',
  },
];

const cohortTypes = [
  {
    label: 'Freshly directed',
    description:
      'Graduates who arrive with clear intent. They know what they want to build. REACT provides the structure, the field access, and the institutional backing to make that intent real. Their ambition drives the cohort forward.',
  },
  {
    label: 'Field-experienced',
    description:
      'Practitioners who carry intelligence no classroom produces. From NGO work, government implementation, community practice, development research. Their presence grounds the cohort in consequence. They know what a problem actually resists.',
  },
];

const domainKeywords = [
  'Three Frameworks', 'The Identity Arc', 'The Five Phases in Full', 'Three Venture Types', 'The Gate System',
  'Weekly Rhythm', 'The REACT Portfolio', 'The Cohort', 
];

/* ─────────────────────────────────────────────
   UTILITY: smooth-scroll to element
───────────────────────────────────────────── */
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 88;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/* ─────────────────────────────────────────────
   FADE-UP (GSAP ScrollTrigger reusable wrapper)
───────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28, willChange: 'transform, opacity' },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
          clearProps: 'willChange',
        }
      );
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(el, { opacity: 1, y: 0 });
    });
    return () => mm.revert();
  }, [delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

// Like FadeUp, but plays in AND reverses back out as the element leaves the
// viewport in either scroll direction — used where items should not just
// appear once and stay, but fly in/out as the user scrolls past them.
function FlyInOut({ children, delay = 0, className = '', as: Tag = 'div', direction = 'left' }) {
  const ref = useRef(null);
  const fromX = direction === 'right' ? 60 : -60;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { opacity: 0, x: fromX, willChange: 'transform, opacity' },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 90px',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        }
      );
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(el, { opacity: 1, x: 0 });
    });
    return () => mm.revert();
  }, [delay, fromX]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ─────────────────────────────────────────────
   SECTION HEADING (Framer Motion spring + useInView)
───────────────────────────────────────────── */
function SectionHeading({ eyebrow, eyebrowColor = '#E05C3A', title, subtitle, dark = false, children }) {
  const ref = useRef(null);
  const headingRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const headingSpring = {
    type: 'spring',
    damping: 60,
    stiffness: 350,
    mass: 1,
  };

  return (
    <div ref={ref}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...headingSpring, delay: 0.05 }}
          style={{ fontFamily: 'Arial, sans-serif', letterSpacing: '0.15em', color: eyebrowColor }}
          className="text-xs uppercase font-semibold mb-4 tracking-widest"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        ref={headingRef}
        initial={{ opacity: 0, y: 140 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        onAnimationComplete={() => { if (headingRef.current) headingRef.current.style.willChange = 'auto'; }}
        transition={{ ...headingSpring, delay: 0.1 }}
        className={`text-3xl md:text-4xl font-bold mb-4 leading-tight ${dark ? 'text-white' : 'text-[#1a2c4e]'}`}
        style={{ willChange: 'transform, opacity' }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...headingSpring, delay: 0.18 }}
          className={`text-base md:text-lg max-w-3xl mb-16 leading-relaxed ${dark ? 'text-white/55' : 'text-[#1a2c4e]/65'}`}
        >
          {subtitle}
        </motion.p>
      )}
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   ROTATING TEXT (Framer Motion character animation)
───────────────────────────────────────────── */
function RotatingText({ words, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  const word = words[index];

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={index}
        layout
        className={className}
        style={{ display: 'inline-flex', overflow: 'hidden', verticalAlign: 'bottom' }}
      >
        {word.split('').map((char, i) => {
          const staggerDelay = (word.length - 1 - i) * 0.025;
          return (
            <motion.span
              key={i}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-120%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 400, delay: staggerDelay }}
              style={{ display: 'inline-block', willChange: 'transform, opacity' }}
            >
              {char === ' ' ? ' ' : char}
            </motion.span>
          );
        })}
      </motion.span>
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────
   STATUS BADGE (animated pulse indicator)
───────────────────────────────────────────── */
function StatusBadge({ children }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E05C3A]/30 bg-[#E05C3A]/5 mb-10"
      style={{ fontFamily: 'Arial, sans-serif', letterSpacing: '0.12em' }}
    >
      {/* Pulse indicator */}
      <span className="relative inline-flex items-center justify-center w-3 h-3">
        <span
          className="journey-pulse-ring absolute inline-block w-3 h-3 rounded-full bg-[#E05C3A]"
          style={{ opacity: 0.5 }}
        />
        <span
          className="journey-pulse-dot relative inline-block w-1.5 h-1.5 rounded-full bg-[#E05C3A]"
        />
      </span>
      <span className="text-xs uppercase font-semibold text-[#E05C3A]">
        {children}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   DOMAIN MARQUEE
───────────────────────────────────────────── */
function DomainMarquee() {
  const doubled = [...domainKeywords, ...domainKeywords];
  return (
    <div
      className="relative overflow-hidden py-5"
      style={{
        maskImage: 'linear-gradient(to right, white 0px, transparent 0px, transparent calc(100% - 80px), white 100%), linear-gradient(to right, #fff 0%, transparent 80px), linear-gradient(to left, #fff 0%, transparent 80px)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0px, white 80px, white calc(100% - 80px), transparent 100%)',
      }}
    >
      <div className="journey-marquee-inner gap-0" style={{ width: 'max-content' }}>
        {doubled.map((word, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-6 py-2 text-xs font-semibold uppercase tracking-widest text-[#1a2c4e]/40 whitespace-nowrap"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            {word}
            <span className="inline-block w-1 h-1 rounded-full bg-[#E05C3A]/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION WRAPPER
───────────────────────────────────────────── */
function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`py-24 px-6 md:px-12 lg:px-20 ${className}`}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA BUTTON (enhanced with Framer Motion)
───────────────────────────────────────────── */
function CTAButton({ to, variant = 'primary', children }) {
  const base =
    'inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#E05C3A]/60 cursor-pointer';
  const styles =
    variant === 'primary'
      ? 'bg-[#E05C3A] text-white shadow-lg'
      : 'border border-[#1a2c4e] text-[#1a2c4e]';

  return (
    <motion.div
      whileHover={{
        y: -2,
        scale: 1.035,
        boxShadow:
          variant === 'primary'
            ? '0 12px 30px rgba(224,92,58,0.30), 0 1px 0 rgba(255,255,255,0.95) inset'
            : '0 12px 30px rgba(0,0,0,0.13)',
      }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ display: 'inline-block' }}
    >
      <Link to={to} className={`${base} ${styles}`}>
        {children}
        <motion.span
          className="inline-flex"
          whileHover={{ x: 2, y: -2 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowRight size={15} />
        </motion.span>
      </Link>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PHASE CARD — every card sits in the normal
   document flow (no pin, no scrub, no hijacked
   wheel events), so all of its content is always
   fully visible with zero inner scrolling. A
   large ghost numeral marks its place in the
   sequence and the whole card lifts on hover.
───────────────────────────────────────────── */
function PhaseCardInner({ phase }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="phase-card relative overflow-hidden rounded-[28px] bg-white p-6 md:p-9"
    >
      {/* Ghost numeral — a quiet marker of sequence */}
      <span className="phase-card-ghost" aria-hidden="true">{phase.number}</span>

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Left — phase identity + description */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div
                className="text-xs font-bold text-[#E05C3A] mb-1.5"
                style={{ fontFamily: 'Arial, sans-serif', letterSpacing: '0.15em' }}
              >
                {phase.tag}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1a2c4e] leading-tight">
                {phase.designation}
              </h3>
              <p className="text-[#1a2c4e]/55 text-sm mt-1 font-medium">{phase.subtitle}</p>
            </div>
            <div
              className="flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white text-base"
              style={{ background: 'linear-gradient(135deg, #1a2c4e 0%, #2d4a7a 100%)' }}
            >
              {phase.number}
            </div>
          </div>
          <div className="space-y-3">
            {phase.paragraphs.map((para, pi) => (
              <p key={pi} className="text-[#1a2c4e]/70 leading-relaxed text-[0.85rem]">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right — courses + gate outputs */}
        <div>
          <div className="mb-5">
            <div
              className="text-xs font-bold uppercase tracking-widest text-[#1a2c4e]/40 mb-3"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              {phase.coursesLabel}
            </div>
            <div className="space-y-2.5">
              {phase.courses.map((course, ci) => (
                <div
                  key={ci}
                  className="flex gap-3 p-3 rounded-xl bg-[#f8f6f3] border border-black/5 transition-all duration-300 hover:shadow-sm hover:-translate-y-0.5"
                >
                  <div
                    className="flex-shrink-0 w-5 h-5 rounded-full mt-0.5 flex items-center justify-center"
                    style={{ background: '#E05C3A' }}
                  >
                    <span className="text-white text-[9px] font-bold">{ci + 1}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1a2c4e] text-sm mb-0.5">{course.name}</p>
                    <p className="text-[#1a2c4e]/60 text-xs leading-relaxed">{course.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl p-4 border-l-4"
            style={{ background: 'rgba(26,44,78,0.03)', borderColor: '#E05C3A' }}
          >
            <div
              className="text-xs font-bold uppercase tracking-widest text-[#E05C3A] mb-3"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              {phase.gateLabel}
            </div>
            <ul className="space-y-2">
              {phase.gates.map((gate, gi) => (
                <li key={gi} className="flex gap-2.5 text-[0.83rem] text-[#1a2c4e]/75 leading-relaxed">
                  <span className="flex-shrink-0 text-[#E05C3A] font-bold mt-0.5">→</span>
                  {gate}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   FIVE PHASES SECTION — a plain vertical timeline.
   Every card is placed one after another in normal
   document flow; the page's own scroll carries the
   user past them (no pin, no scrub, no synthetic
   scroll height, no wheel hijacking). A slim
   connecting line + numbered dot on desktop ties
   the sequence together visually.
───────────────────────────────────────────── */
const FivePhasesSection = React.memo(function FivePhasesSection({ phases }) {
  return (
    <section id="section-03" className="bg-[#f8f6f3] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="The Five Phases in Full"
          title="Every phase. Every course. Every gate."
        />
        <div className="phase-timeline relative mt-10 md:mt-14">
          <div className="phase-timeline-line" aria-hidden="true" />
          <div className="space-y-8 md:space-y-10">
            {phases.map((phase) => (
              <div key={phase.id} id={phase.id} className="phase-timeline-item relative scroll-mt-24">
                <span className="phase-timeline-dot" aria-hidden="true" />
                <PhaseCardInner phase={phase} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

/* ─────────────────────────────────────────────
   VENTURE CARD (hover: white → navy, text adapts)
───────────────────────────────────────────── */
function VentureCard({ vt, delay = 0, noFade = false }) {
  const [hovered, setHovered] = useState(false);

  const card = (
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -10, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="venture-card rounded-2xl p-8 flex flex-col cursor-pointer h-full"
        style={{
          background: hovered ? '#1a2c4e' : '#fff',
          border: hovered ? '1px solid #1a2c4e' : '1px solid rgba(0,0,0,0.08)',
          boxShadow: hovered
            ? '0 24px 56px rgba(26,44,78,0.28), 0 4px 12px rgba(0,0,0,0.10)'
            : '0 2px 8px rgba(0,0,0,0.04)',
          transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {/* z-index: 1 keeps content above the ::before / ::after corner elements */}
        <div className="flex flex-col flex-1" style={{ position: 'relative', zIndex: 1 }}>
          <h3
            className="text-xl font-bold mb-4"
            style={{ color: hovered ? '#fff' : '#1a2c4e', transition: 'color 0.35s ease' }}
          >
            {vt.name}
          </h3>
          <p
            className="text-sm leading-relaxed mb-6 flex-1"
            style={{
              color: hovered ? 'rgba(255,255,255,0.72)' : 'rgba(26,44,78,0.65)',
              transition: 'color 0.35s ease',
            }}
          >
            {vt.definition}
          </p>
          <div className="space-y-3">
            <div>
              <span
                className="text-[10px] font-bold uppercase tracking-widest text-[#E05C3A]"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                Registered as
              </span>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: hovered ? 'rgba(255,255,255,0.82)' : 'rgba(26,44,78,0.70)',
                  transition: 'color 0.35s ease',
                }}
              >
                {vt.registeredAs}
              </p>
            </div>
            <div>
              <span
                className="text-[10px] font-bold uppercase tracking-widest text-[#E05C3A]"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                Examples
              </span>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: hovered ? 'rgba(255,255,255,0.65)' : 'rgba(26,44,78,0.60)',
                  transition: 'color 0.35s ease',
                }}
              >
                {vt.examples.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
  );

  if (noFade) return card;
  return <FadeUp delay={delay} className="h-full">{card}</FadeUp>;
}

/* ─────────────────────────────────────────────
   VENTURE CARDS GRID — fan/rotate entry animation
   Cards start fanned from center and unfold to grid.
───────────────────────────────────────────── */
const FAN_INIT = [
  { rotate: -13, x: 30,  y: 18, scale: 0.87, opacity: 0 },
  { rotate:   0, x:  0,  y: 50, scale: 0.90, opacity: 0 },
  { rotate:  13, x: -30, y: 18, scale: 0.87, opacity: 0 },
];

const VentureCardsGrid = React.memo(function VentureCardsGrid({ ventureTypes }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {ventureTypes.map((vt, i) => (
        <motion.div
          key={i}
          className="h-full"
          style={{ transformOrigin: 'center bottom' }}
          animate={
            inView
              ? { rotate: 0, x: 0, y: 0, scale: 1, opacity: 1 }
              : FAN_INIT[i]
          }
          transition={{
            type: 'spring',
            stiffness: 65,
            damping: 18,
            /* expand: left → center → right stagger
               fold:   right → center → left           */
            delay: inView ? i * 0.09 : (2 - i) * 0.05,
          }}
        >
          <VentureCard vt={vt} noFade />
        </motion.div>
      ))}
    </div>
  );
});

/* ─────────────────────────────────────────────
   COHORT CARDS GRID — split-apart entry animation
   Both cards start merged at center and tear apart.
───────────────────────────────────────────── */
const SPLIT_INIT = [
  { x: '52%',  scale: 0.92, opacity: 0 },
  { x: '-52%', scale: 0.92, opacity: 0 },
];

const CohortCardsGrid = React.memo(function CohortCardsGrid({ cohortTypes }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cohortTypes.map((ct, i) => (
        <motion.div
          key={i}
          animate={
            inView
              ? { x: 0, scale: 1, opacity: 1 }
              : SPLIT_INIT[i]
          }
          transition={{
            type: 'spring',
            stiffness: 58,
            damping: 18,
            delay: inView ? i * 0.08 : (1 - i) * 0.05,
          }}
        >
          <motion.div
            whileHover={{ y: -4, scale: 1.012 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="rounded-2xl p-10 border border-black/5 h-full cursor-default"
            style={{
              background: i === 0 ? '#fff' : '#1a2c4e',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="inline-flex px-3 py-1 rounded-full text-xs font-bold mb-6"
              style={{
                fontFamily: 'Arial, sans-serif',
                letterSpacing: '0.1em',
                background: i === 0 ? 'rgba(224,92,58,0.1)' : 'rgba(224,92,58,0.2)',
                color: '#E05C3A',
              }}
            >
              {ct.label}
            </motion.div>
            <p className={`text-base leading-relaxed ${i === 0 ? 'text-[#1a2c4e]/70' : 'text-white/70'}`}>
              {ct.description}
            </p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
});

/* ─────────────────────────────────────────────
   CONTACT LINKS (same behaviour as Programmes page)
───────────────────────────────────────────── */
const contactItems = [
  {
    label: 'reactfellowship.kumaraguru.in',
    href: 'https://reactfellowship.kumaraguru.in',
    Icon: Globe,
    action: 'link',
  },
  {
    label: 'info.react@kumaraguru.in',
    href: 'mailto:info.react@kumaraguru.in',
    Icon: Mail,
    action: 'copy',
    copyText: 'info.react@kumaraguru.in',
  },
];

function ContactLink({ item }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(e) {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(item.copyText);
    } catch {
      const el = document.createElement('textarea');
      el.value = item.copyText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2800);
  }

  const base =
    'inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/20 hover:scale-105 active:scale-95 backdrop-blur-sm cursor-pointer';

  if (item.action === 'link') {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={base}>
        <item.Icon className="h-4 w-4 opacity-75" aria-hidden="true" />
        <span>{item.label}</span>
        <ExternalLink className="h-3 w-3 opacity-45" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button onClick={handleCopy} className={base} aria-label={`Copy ${item.label} to clipboard`}>
      {copied ? (
        <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      ) : (
        <item.Icon className="h-4 w-4 opacity-75" aria-hidden="true" />
      )}
      <span className="transition-all">
        {copied ? 'Copied to clipboard!' : item.label}
      </span>
      {!copied && <Copy className="h-3 w-3 opacity-45" aria-hidden="true" />}
    </button>
  );
}

/* ─────────────────────────────────────────────
   WEEKLY RHYTHM CARDS  (stack → expand animation)
───────────────────────────────────────────── */
const WEEKLY_RHYTHM_CONTAINER_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const WEEKLY_RHYTHM_CARD_VARIANTS = {
  hidden: (i) => ({
    x: i === 0 ? 0 : `${-i * 100}%`,
    scale: 1 - i * 0.05,
    opacity: 1 - i * 0.2,
  }),
  visible: {
    x: '0%',
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 60, damping: 20 },
  },
};

const WeeklyRhythmCards = React.memo(function WeeklyRhythmCards({ anchors }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      variants={WEEKLY_RHYTHM_CONTAINER_VARIANTS}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {anchors.map((anchor, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={WEEKLY_RHYTHM_CARD_VARIANTS}
          whileHover={{
            y: -4,
            scale: 1.018,
            borderColor: 'rgba(224,92,58,0.5)',
            background: 'rgba(255,255,255,0.06)',
            transition: { type: 'spring', stiffness: 260, damping: 20 },
          }}
          className="rounded-2xl p-8 border border-white/8 group h-full"
          style={{
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-2 h-8 rounded-full" style={{ background: '#E05C3A' }} />
            <h3 className="text-base font-bold text-white">{anchor.name}</h3>
          </div>
          <p className="text-white/55 text-sm leading-relaxed">{anchor.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
});

/* In the stacked (out-of-view) state each card is translated toward the
   centre column (index 2).  The x offset as a % of the card's own width
   is derived from: step = colWidth + gap ≈ colWidth * 1.07  →  107 % per step.
   Hoisted to module scope so it's a stable array shared across renders
   instead of a new array literal being allocated on every render. */
const PHASE_ARC_STACKED = [
  { x: '214%',  scale: 0.88, opacity: 0.50, zIndex: 1 },
  { x: '107%',  scale: 0.93, opacity: 0.72, zIndex: 2 },
  { x: '0%',    scale: 1.00, opacity: 1.00, zIndex: 5 },
  { x: '-107%', scale: 0.93, opacity: 0.72, zIndex: 2 },
  { x: '-214%', scale: 0.88, opacity: 0.50, zIndex: 1 },
];
const PHASE_ARC_ELEVATIONS = ['lg:mt-6', 'lg:mt-3', 'lg:mt-0', 'lg:mt-3', 'lg:mt-6'];

/* ─────────────────────────────────────────────
   PHASE ARC CARDS — stacked → expanded on scroll
───────────────────────────────────────────── */
const PhaseArcCards = React.memo(function PhaseArcCards({ cards, activePhaseCard, setActivePhaseCard }) {
  const gridRef = useRef(null);
  const inView  = useInView(gridRef, { once: false, amount: 0.35 });

  const [isLg, setIsLg] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );
  useEffect(() => {
    const mq      = window.matchMedia('(min-width: 1024px)');
    const handler = (e) => setIsLg(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => {
        const isActive       = activePhaseCard === i;
        const distFromCenter = Math.abs(i - 2);

        return (
          <motion.button
            key={card.id}
            id={`arc-card-${card.number}`}
            onClick={() => {
              setActivePhaseCard(isActive ? null : i);
              scrollTo(card.id);
            }}
            aria-label={`Go to Phase ${card.number}: ${card.designation}`}
            /* Desktop: start stacked, animate to grid on enter, stack back on leave */
            initial={
              isLg
                ? { x: PHASE_ARC_STACKED[i].x, scale: PHASE_ARC_STACKED[i].scale, opacity: PHASE_ARC_STACKED[i].opacity, zIndex: PHASE_ARC_STACKED[i].zIndex }
                : { opacity: 0, y: 24 }
            }
            animate={
              isLg
                ? inView
                  ? { x: '0%', scale: 1, opacity: 1, zIndex: 1 }
                  : { x: PHASE_ARC_STACKED[i].x, scale: PHASE_ARC_STACKED[i].scale, opacity: PHASE_ARC_STACKED[i].opacity, zIndex: PHASE_ARC_STACKED[i].zIndex }
                : { opacity: 1, y: 0 }
            }
            transition={
              isLg
                ? {
                    type: 'spring',
                    stiffness: 60,
                    damping: 18,
                    /* expand: centre first then outward; collapse: outer first */
                    delay: inView
                      ? distFromCenter * 0.09
                      : (2 - distFromCenter) * 0.05,
                  }
                : { type: 'spring', stiffness: 150, damping: 24, mass: 0.9, delay: i * 0.07 }
            }
            whileHover={{ y: -6, scale: 1.03, boxShadow: '0 20px 40px rgba(26,44,78,0.22)' }}
            whileTap={{ scale: 0.97 }}
            className={`
              group text-left rounded-2xl p-6 border transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E05C3A]/50
              ${PHASE_ARC_ELEVATIONS[i]}
              ${isActive
                ? 'bg-[#1a2c4e] border-[#1a2c4e] shadow-xl text-white'
                : 'bg-[#f8f6f3] border-black/5 hover:bg-[#1a2c4e] hover:border-[#1a2c4e] hover:text-white'
              }
            `}
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
              position: 'relative',
            }}
          >
            <div
              className="text-xs font-bold mb-4 text-[#E05C3A]"
              style={{ fontFamily: 'Arial, sans-serif', letterSpacing: '0.1em' }}
            >
              PHASE {card.number}
            </div>
            <div className={`text-lg font-bold mb-1 leading-snug ${isActive ? 'text-white' : 'text-[#1a2c4e] group-hover:text-white'}`}>
              {card.designation}
            </div>
            <div
              className={`text-xs mb-3 ${isActive ? 'text-white/60' : 'text-[#1a2c4e]/50 group-hover:text-white/60'}`}
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              {card.duration}
            </div>
            <div
              className={`text-xs font-semibold uppercase tracking-wider ${isActive ? 'text-white/70' : 'text-[#1a2c4e]/60 group-hover:text-white/70'}`}
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              {card.focus}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
});

/* ─────────────────────────────────────────────
   FRAMEWORK CARDS GRID
   Cards converge (stacked) when outside the
   viewport and expand to grid when scrolled in.
   Reverses back on scroll-out (once: false).
───────────────────────────────────────────── */
const FW_HOVER_SHADOWS = [
  '0 22px 50px rgba(59,130,246,0.42), 0 -14px 34px rgba(59,130,246,0.28), 18px 0 34px rgba(59,130,246,0.28), -18px 0 34px rgba(59,130,246,0.28)',
  '0 22px 50px rgba(224,92,58,0.45), 0 -14px 34px rgba(224,92,58,0.30), 18px 0 34px rgba(224,92,58,0.30), -18px 0 34px rgba(224,92,58,0.30)',
  '0 22px 50px rgba(139,92,246,0.42), 0 -14px 34px rgba(139,92,246,0.28), 18px 0 34px rgba(139,92,246,0.28), -18px 0 34px rgba(139,92,246,0.28)',
];

/* Converged (stacked) positions for 3 cards.
   Cards 0 & 2 are offset ≈ 1 col-width toward the centre card.
   107 % ≈ col-width + gap relative to the card itself.             */
const FW_STACKED = [
  { x: '107%',  scale: 0.90, opacity: 0.55, zIndex: 1 },
  { x: '0%',    scale: 1.00, opacity: 1.00, zIndex: 3 },
  { x: '-107%', scale: 0.90, opacity: 0.55, zIndex: 1 },
];

/* ─────────────────────────────────────────────
   DOMAIN CARD — six impact domains, "Where Fellows Work"
───────────────────────────────────────────── */
function DomainCard({ d, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="bg-white rounded-2xl p-8 border border-black/5 shadow-sm flex flex-col h-full"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
        style={{ background: d.tagBg }}
      >
        <d.Icon className="w-5 h-5" />
      </div>

      <h3 className="text-lg font-bold text-[#1a2c4e] mb-3 leading-snug">{d.title}</h3>
      <p className="text-[#1a2c4e]/65 text-sm leading-relaxed flex-1">{d.desc}</p>
    </motion.div>
  );
}

const FrameworkCardsGrid = React.memo(function FrameworkCardsGrid({ frameworks }) {
  const gridRef = useRef(null);
  const inView  = useInView(gridRef, { once: false, amount: 0.3 });

  const [isMd, setIsMd] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
  );
  useEffect(() => {
    const mq      = window.matchMedia('(min-width: 768px)');
    const handler = (e) => setIsMd(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      style={{ perspective: '1400px' }}
    >
      {frameworks.map((fw, i) => {
        const dist = Math.abs(i - 1); // 0 = centre card, 1 = side cards

        return (
          <motion.div
            key={fw.id}
            className="h-full"
            style={{ position: 'relative' }}
            initial={
              isMd
                ? { x: FW_STACKED[i].x, scale: FW_STACKED[i].scale, opacity: FW_STACKED[i].opacity, zIndex: FW_STACKED[i].zIndex }
                : { opacity: 0, y: 24 }
            }
            animate={
              isMd
                ? inView
                  ? { x: '0%', scale: 1, opacity: 1, zIndex: 1 }
                  : { x: FW_STACKED[i].x, scale: FW_STACKED[i].scale, opacity: FW_STACKED[i].opacity, zIndex: FW_STACKED[i].zIndex }
                : { opacity: 1, y: 0 }
            }
            transition={
              isMd
                ? {
                    type: 'spring',
                    stiffness: 60,
                    damping: 18,
                    /* expand:   centre card first, sides follow */
                    /* converge: sides retract first, centre last */
                    delay: inView ? dist * 0.10 : (1 - dist) * 0.06,
                  }
                : { type: 'spring', stiffness: 150, damping: 24, mass: 0.9, delay: i * 0.08 }
            }
          >
            <motion.div
              whileHover={{ y: -8, scale: 1.03, boxShadow: FW_HOVER_SHADOWS[i] }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="bg-white rounded-2xl p-8 border border-black/5 shadow-sm flex flex-col cursor-pointer h-full"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transformStyle: 'preserve-3d',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(224,92,58,0.1)' }}
              >
                <span className="text-[#E05C3A] font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-lg font-bold text-[#1a2c4e] mb-3 leading-snug">{fw.name}</h3>
              <p className="text-[#1a2c4e]/65 text-sm leading-relaxed flex-1">{fw.description}</p>
              <div className="mt-6 pt-5 border-t border-black/5">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ fontFamily: 'Arial, sans-serif', color: '#E05C3A' }}
                >
                  Active in:
                </span>
                <p className="text-[#1a2c4e] text-sm font-medium mt-0.5">{fw.active}</p>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
});

/* ─────────────────────────────────────────────
   GATE COLUMNS GRID — directional clip-path reveal
   useInView + animate is more reliable than whileInView+initial
   because initial always clips the content on mount.
───────────────────────────────────────────── */
const GATE_CLIP_FROM = [
  'inset(0 100% 0 0)',  // panel 0: sweeps left → right
  'inset(0 0 100% 0)',  // panel 1: sweeps top  → bottom
  'inset(0 0 0 100%)',  // panel 2: sweeps right → left
];

const GateColumnsGrid = React.memo(function GateColumnsGrid({ gateColumns }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.15 });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden"
    >
      {gateColumns.map((col, i) => (
        <motion.div
          key={i}
          animate={
            inView
              ? { clipPath: 'inset(0 0 0 0)', opacity: 1 }
              : { clipPath: GATE_CLIP_FROM[i], opacity: 0.4 }
          }
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
            delay: inView ? i * 0.14 : (2 - i) * 0.06,
          }}
        >
          <motion.div
            whileHover={{ scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="bg-[#1e3460] p-8 md:p-10 h-full cursor-default"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-6"
              style={{ background: 'rgba(224,92,58,0.2)' }}
            >
              <span className="text-[#E05C3A] font-bold text-xs">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="text-base font-bold text-white mb-4 leading-snug">{col.title}</h3>
            <p className="text-white/60 text-sm leading-relaxed">{col.body}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
});

/* ─────────────────────────────────────────────
   JOURNEY PAGE
───────────────────────────────────────────── */
export function Journey() {
  const [activePhaseCard, setActivePhaseCard] = useState(null);

  const heroRef     = useRef(null);
  const heroTextRef = useRef(null);
  const heroH1Ref    = useRef(null);
  const heroSubRef   = useRef(null);
  const heroCtaRef   = useRef(null);
  const closingHeadingRef = useRef(null);

  /* ── Lenis smooth scrolling ── */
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

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    function onResize() { ScrollTrigger.refresh(); }
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
    };
  }, []);

  /* Hero reveal: handled inline via Framer Motion animate on each hero element. */

  /* ── Hero: Mouse parallax ── */
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const textEl = heroTextRef.current;
      if (!textEl) return;

      let inHero = true;
      const heroST = ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        // The parallax tween only ever runs while the hero is on screen, so
        // only keep this element's compositor layer promoted for that window
        // instead of for the rest of the page's life.
        onToggle: (self) => {
          inHero = self.isActive;
          textEl.style.willChange = inHero ? 'transform' : 'auto';
        },
      });

      function onMouseMove(e) {
        if (!inHero) return;
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        gsap.to(textEl, { x: px * -8, y: py * -5, duration: 0.55, ease: 'power3.out' });
      }

      window.addEventListener('mousemove', onMouseMove);
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        heroST.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      style={{ fontFamily: "'Poppins', 'Arial', sans-serif" }}
      className="bg-white text-[#1a2c4e]"
    >
      {/* ═══════════════════════════════════
          SECTION 00  ·  HERO
      ═══════════════════════════════════ */}
      <section
        ref={heroRef}
        id="journey-hero"
        className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden"
      >
        {/* Background radial */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 60% 30%, rgba(224,92,58,0.07) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 10% 80%, rgba(26,44,78,0.05) 0%, transparent 60%)',
          }}
        />
        {/* Grid lines */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(26,44,78,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(26,44,78,0.04) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Gradient overlay bottom fade */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(255,255,255,0.9), transparent)',
          }}
        />

        <div ref={heroTextRef} className="relative z-10 max-w-5xl" style={{ willChange: 'transform' }}>
          {/* Eyebrow with status badge */}
          <motion.div
            initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <StatusBadge>Diploma in Social Entrepreneurship</StatusBadge>
          </motion.div>

          {/* Headline with rotating text */}
          <motion.h1
            ref={heroH1Ref}
            initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            onAnimationComplete={() => { if (heroH1Ref.current) heroH1Ref.current.style.willChange = 'auto'; }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a2c4e] leading-[1.05] mb-10"
            style={{ letterSpacing: '-0.02em', willChange: 'transform, opacity, filter' }}
          >
            A year.<br />
            <span className="text-[#E05C3A]">The structure that turns</span>
            <br className="hidden md:block" />
            <span>a student into a </span>
            <RotatingText
              words={['Researcher.', 'Engineer.', 'Builder.', 'Founder.']}
              className="text-[#E05C3A]"
            />
          </motion.h1>

          {/* Sub-heading lines */}
          <motion.div
            ref={heroSubRef}
            initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            onAnimationComplete={() => { if (heroSubRef.current) heroSubRef.current.style.willChange = 'auto'; }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.26 }}
            className="mb-12 space-y-3 max-w-2xl"
            style={{ willChange: 'transform, opacity, filter' }}
          >
            {[
              'Five phases. Three proprietary frameworks. Domain expertise built course by course.',
              'A gate at the end of every phase, bringing real assessment, real standards, and real consequences.',
              'A year that produces a researcher, a builder, a founder, and a venture that continues after graduation.',
            ].map((line, i) => (
              <p
                key={i}
                className="text-[#1a2c4e]/70 text-base md:text-lg leading-relaxed"
                style={{ borderLeft: '2px solid rgba(224,92,58,0.3)', paddingLeft: '1rem' }}
              >
                {line}
              </p>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            ref={heroCtaRef}
            initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            onAnimationComplete={() => { if (heroCtaRef.current) heroCtaRef.current.style.willChange = 'auto'; }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
            className="flex flex-wrap gap-4"
            style={{ willChange: 'transform, opacity, filter' }}
          >
            <CTAButton to="/apply" variant="primary">
              Apply Now
            </CTAButton>
            <CTAButton to="/programmes" variant="secondary">
              See the Programs
            </CTAButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          onClick={() => scrollTo('section-01')}
          aria-label="Scroll to next section"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronDown size={22} className="text-[#1a2c4e] animate-bounce" />
        </motion.button>
      </section>

      {/* Domain marquee strip */}
      <div className="bg-[#f8f6f3] border-y border-black/5">
        <DomainMarquee />
      </div>

      {/* ═══════════════════════════════════
          SECTION 00B  ·  SIX IMPACT DOMAINS
      ═══════════════════════════════════ */}
      <Section id="section-00b" className="bg-gray-50">
        <SectionHeading
          eyebrow="Where Fellows Work"
          title="Six domains. Real communities. Real-world challenges."
          subtitle="Every fellow chooses one domain at entry and works within it for the full duration of their program. The domain shapes everything, including the problem they work on, the field partner they are placed with, the mentor network they access, and the venture they build."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((d, i) => (
            <DomainCard key={d.title} d={d} i={i} />
          ))}
        </div>
      </Section>

      {/* ═══════════════════════════════════
          SECTION 01  ·  THREE FRAMEWORKS
      ═══════════════════════════════════ */}
      <Section id="section-01" className="bg-[#f8f6f3]">
        <SectionHeading
          eyebrow="Three Frameworks"
          title={<>Three frameworks.<br />The methodology made operational.</>}
          subtitle="The REACT methodology is built on three proprietary frameworks that run through the program from the first day of field immersion to the final venture registration. Every fellow uses all three. They are what separates a REACT-trained problem solver from everyone else."
        />

        <FrameworkCardsGrid frameworks={frameworks} />
      </Section>

      {/* ═══════════════════════════════════
          SECTION 02  ·  IDENTITY ARC
      ═══════════════════════════════════ */}
      <Section id="section-02" className="bg-white">
        <SectionHeading
          eyebrow="The Identity Arc"
          title="Five phases. Five identities. One arc."
          subtitle="Across a year, fellows do more than complete tasks. They earn designations that mark a real shift in capability. Each phase has its own focus, its own courses, its own outputs, and its own gate. The arc moves from unlearning to founding."
        />

        {/* Phase cards arc — stacked → expanded scroll animation */}
        <PhaseArcCards
          cards={phaseCards}
          activePhaseCard={activePhaseCard}
          setActivePhaseCard={setActivePhaseCard}
        />
      </Section>

      {/* ═══════════════════════════════════
          SECTION 03  ·  FIVE PHASES IN FULL
      ═══════════════════════════════════ */}
      <FivePhasesSection phases={phases} />

      {/* ═══════════════════════════════════
          SECTION 04  ·  THREE VENTURE TYPES
      ═══════════════════════════════════ */}
      <Section id="section-04" className="bg-white">
        <SectionHeading
          eyebrow="Three Venture Types"
          title="Every venture is one of three types."
          subtitle="The venture type emerges from the nature of the problem and the fellow's chosen approach to creating lasting change. All three are built with equal rigour. All three are expected to demonstrate, with measurable evidence, that the problem they address is genuinely better because the fellow worked on it."
        />

        <VentureCardsGrid ventureTypes={ventureTypes} />

        {/* Credential line */}
        <FadeUp>
          <div
            className="rounded-2xl p-8 border border-[#E05C3A]/20"
            style={{ background: 'rgba(224,92,58,0.04)' }}
          >
            <p className="text-sm text-[#1a2c4e]/60 mb-2 font-medium">Credential line</p>
            <p className="text-[#1a2c4e] text-base md:text-lg leading-relaxed text-justify [text-align-last:center]">
              A fellow's complete credential reads:{' '}
              <strong>Domain · Build Classification · Venture Type.</strong>{' '}
              For example:{' '}
              <span className="text-[#E05C3A] font-semibold">Health and Wellbeing · Method · Social Venture.</span>{' '}
              One line that communicates the depth of the problem understood, the nature of what was built, and the ambition of the outcome created.
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* ═══════════════════════════════════
          SECTION 05  ·  THE GATE SYSTEM
      ═══════════════════════════════════ */}
      <Section id="section-05" className="bg-[#1a2c4e]">
        <SectionHeading
          eyebrow="The Gate System"
          eyebrowColor="#E05C3A"
          dark
          title="Gates are real. Advancement is earned."
          subtitle="Every phase ends with a gate, a panel review of demonstrated work against a published standard, conducted by the fellow's assigned mentor and at least one external reviewer with no stake in being lenient."
        />

        <GateColumnsGrid gateColumns={gateColumns} />
      </Section>

      {/* ═══════════════════════════════════
          SECTION 06  ·  WEEKLY RHYTHM
      ═══════════════════════════════════ */}
      <Section id="section-06" className="bg-[#0f1e38]">
        <div>
          <SectionHeading
            eyebrow="Weekly Rhythm"
            eyebrowColor="#E05C3A"
            dark
            title="Three anchors. Every week. Every phase."
            subtitle="Phases change. Problems evolve. Three structures run through every week of the program without exception. They are the connective tissue of the program, maintaining momentum, accountability, and communication consistent across a year."
          />

          <WeeklyRhythmCards anchors={weeklyAnchors} />
        </div>
      </Section>

      {/* ═══════════════════════════════════
          SECTION 07  ·  REACT PORTFOLIO
      ═══════════════════════════════════ */}
      <Section id="section-07" className="bg-white">
        <SectionHeading
          eyebrow="The REACT Portfolio"
          title={<>The portfolio grows with the fellow.<br className="hidden md:block" /> It does not stop at graduation.</>}
          subtitle="Every fellow builds a REACT Portfolio across the full program, a structured, verified, living record of what the fellow produced, what the field taught them, and what they went on to do. Presented as a bound physical document at graduation and as a verified digital record with a permanent URL."
        />

        <div className="space-y-px">
          {portfolioLayers.map((layer, i) => (
            <FlyInOut key={i} delay={i * 0.04} direction={i % 2 === 0 ? 'left' : 'right'}>
              <motion.div
                whileHover={{ x: 6, backgroundColor: '#f8f6f3' }}
                transition={{ duration: 0.25 }}
                className="group flex gap-6 md:gap-10 items-start p-6 md:p-8 rounded-xl border border-transparent hover:border-black/6 transition-colors duration-300 cursor-default"
              >
                <div className="flex-shrink-0 flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white"
                    style={{ background: 'linear-gradient(135deg, #1a2c4e 0%, #2d4a7a 100%)' }}
                  >
                    {layer.number}
                  </motion.div>
                  {i < portfolioLayers.length - 1 && (
                    <div className="w-px flex-1 bg-black/8 mt-2 min-h-[20px]" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="font-bold text-[#1a2c4e] text-base mb-1">
                    <span className="text-[#E05C3A] mr-2">·</span>
                    {layer.name}
                  </h3>
                  <p className="text-[#1a2c4e]/60 text-sm leading-relaxed">{layer.content}</p>
                </div>
              </motion.div>
            </FlyInOut>
          ))}
        </div>

        <FadeUp>
          <div className="mt-10 rounded-2xl p-6 border border-[#1a2c4e]/10 bg-[#f8f6f3]">
            <p className="text-[#1a2c4e] text-base leading-relaxed font-medium">
              When a fellow publishes a paper, wins a competition, or registers a venture after leaving the program, it is added to the record. The Portfolio grows with the person.
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* ═══════════════════════════════════
          SECTION 08  ·  THE COHORT
      ═══════════════════════════════════ */}
      <Section id="section-08" className="bg-[#f8f6f3]">
        <SectionHeading
          eyebrow="The Cohort"
          title="The cohort is the program's most powerful resource."
          subtitle="Every cohort is assembled with deliberate diversity across disciplines, domains, and backgrounds, so that the fellow working on agricultural market access and the fellow working on primary health diagnostics are learning from each other across a year."
        />

        <CohortCardsGrid cohortTypes={cohortTypes} />
      </Section>

      {/* ═══════════════════════════════════
          SECTION 09  ·  CLOSING CTA
      ═══════════════════════════════════ */}
      <section
        id="section-09"
        className="relative py-28 px-6 md:px-12 lg:px-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f1e38 0%, #1a2c4e 50%, #0f1e38 100%)' }}
      >
        {/* Background glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(224,92,58,0.12) 0%, transparent 70%)',
          }}
        />
        {/* Gradient overlay top */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(15,30,56,0.4) 0%, transparent 30%, transparent 70%, rgba(15,30,56,0.4) 100%)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <FadeUp>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 60, stiffness: 350, mass: 1, delay: 0.05 }}
              style={{ fontFamily: 'Arial, sans-serif', letterSpacing: '0.15em', color: '#E05C3A' }}
              className="text-xs uppercase font-semibold mb-4 tracking-widest"
            >
              Begin your journey
            </motion.p>
            <motion.h2
              ref={closingHeadingRef}
              initial={{ opacity: 0, y: 140 }}
              whileInView={{ opacity: 1, y: 0 }}
              onAnimationComplete={() => { if (closingHeadingRef.current) closingHeadingRef.current.style.willChange = 'auto'; }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 60, stiffness: 350, mass: 1, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ letterSpacing: '-0.02em', willChange: 'transform, opacity' }}
            >
              Ready to start?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 60, stiffness: 350, mass: 1, delay: 0.18 }}
              className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
            >
              Every meaningful innovation begins with someone willing to understand a real problem. The next step begins with a single decision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 60, stiffness: 350, mass: 1, delay: 0.24 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.div
                whileHover={{ y: -2, scale: 1.035 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <Link
                  to="/apply"
                  id="cta-apply-bottom"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#E05C3A] text-white font-semibold text-sm shadow-xl transition-colors duration-200 hover:bg-[#c94d2e]"
                  style={{ boxShadow: '0 18px 40px rgba(224,92,58,0.30)' }}
                >
                  Apply Now <ArrowRight size={15} />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2, scale: 1.025 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <Link
                  to="/programmes"
                  id="cta-programme-bottom"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-sm transition-all duration-300 hover:bg-white/10"
                >
                  Explore Programs <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}

export default Journey;
