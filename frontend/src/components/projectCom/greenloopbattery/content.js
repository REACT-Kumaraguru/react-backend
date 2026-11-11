// Central content store for Green Loop Batteries.
// Edit text, citations, placeholders, or image paths in this file to update the entire site.

import heroBatteryStudioImg from '../../../assets/greenloop/hero-battery-studio.jpg';
import labTestingBenchImg from '../../../assets/greenloop/lab-testing-bench.jpg';
import workshopAssemblyImg from '../../../assets/greenloop/workshop-assembly.jpg';
import naturalLandscapeImg from '../../../assets/greenloop/natural-landscape-horizon.jpg';

export const SITE_META = {
  brandName: 'Green Loop',
  brandSub: 'Batteries',
  fullBrand: 'Green Loop Batteries',
  slug: 'green-loop-batteries',
  routePath: '/green-loop-batteries',
  tagline: 'Closing the Loop.',
  oneLineDescription:
    'Circular battery management, second-life storage and responsible EV battery recycling.'
};

export const NAV_CONTENT = {
  links: [
    { name: 'Home', href: '#hero' },
    { name: 'Problem', href: '#problem' },
    { name: 'Solution', href: '#solution' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Technology', href: '#technology' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Impact', href: '#impact' },
    { name: 'Contact', href: '#contact' }
  ],
  cta: {
    label: 'See How It Works',
    href: '#how-it-works'
  }
};

export const HERO_CONTENT = {
  eyebrow: 'Circular battery management for India',
  headlineBefore: 'Giving retired EV batteries ',
  headlineAccent: 'a second life.',
  subtext:
    'Green Loop Batteries tests retired electric vehicle batteries, reuses the safe ones for affordable solar storage, and sends the rest to responsible recycling.',
  primaryCta: {
    label: 'See How It Works',
    targetId: 'how-it-works'
  },
  secondaryLink: {
    label: 'Read the full overview',
    targetId: 'about'
  },
  facts: [
    'Test every pack',
    'Reuse what is safe',
    'Recycle the rest'
  ],
  photo: {
    src: heroBatteryStudioImg,
    alt: 'Modular industrial battery pack concept in matte forest green anodized aluminum on a stone plinth',
    slotLabel: 'Photo slot: retired EV battery pack being tested',
    caption: 'Concept visual — modular battery pack unit prepared for health evaluation and second-life deployment.'
  }
};

export const PROBLEM_CONTENT = {
  marker: '01 / The Problem',
  heading: 'Why this matters',
  intro:
    'Retired electric vehicle batteries are growing rapidly in volume, yet unsafe handling and concentrated material supply chains leave valuable capacity and critical minerals at risk.',
  items: [
    {
      figure: '~900,000 tonnes',
      statement: 'Global lithium-ion battery waste projected for 2025.',
      source: 'Source: [add citation]'
    },
    {
      figure: '112.3 GWh',
      statement:
        'Spent EV and stationary-storage batteries projected by 2030, increasing the need for safe reuse and recycling.',
      source: 'Source: [add citation]'
    },
    {
      figure: 'Fire and toxic risk',
      statement:
        'Unsafe disposal and informal recycling increase the risk of fires, toxic exposure and environmental contamination.',
      source: 'Source: [add citation]'
    },
    {
      figure: '60–80%',
      statement:
        'Share of refining for key battery materials China is projected to control by 2035, so supply chains stay highly concentrated.',
      source: 'Source: [add citation]'
    }
  ]
};

export const OVERVIEW_CONTENT = {
  marker: '02 / Overview',
  heading: 'What Green Loop Batteries does',
  tagline:
    'Circular battery management, second-life storage and responsible EV battery recycling.',
  body:
    'Green Loop Batteries is a smart battery repurposing and monitoring solution designed to extend the useful life of retired electric vehicle (EV) batteries. The project evaluates battery health using voltage, current, temperature and State of Charge (SoC). Using ESP32-based monitoring and battery health analysis, it identifies batteries suitable for safe second-life use, particularly affordable energy storage for solar power systems and rural communities. Batteries that no longer meet safety or performance requirements are directed to appropriate recycling, which reduces electronic waste, recovers valuable materials and supports a circular battery economy.',
  parameters: [
    { label: 'Voltage', detail: 'Cell and pack potential profiling' },
    { label: 'Current', detail: 'Load and charge behaviour tracking' },
    { label: 'Temperature', detail: 'Thermal stability checks' },
    { label: 'State of Charge (SoC)', detail: 'ESP32-based operational analysis' }
  ],
  photo: {
    src: labTestingBenchImg,
    alt: 'Battery pack connected to power cables, thermocouple sensor wires and a benchtop analyzer',
    slotLabel: 'Photo slot: ESP32 battery health monitoring prototype and test bench',
    caption: 'Diagnostic bench setup — evaluating voltage, current, temperature and State of Charge (SoC).'
  }
};

export const SOLUTION_CONTENT = {
  marker: '03 / Our Solution',
  heading: 'Our solution: one closed loop',
  intro:
    'Every retired pack enters one connected decision and recovery flow rather than fragmented, single-purpose channels.',
  steps: [
    {
      num: '01',
      id: 'collect',
      title: 'Collect',
      summary: 'OEMs, fleets, dealers & EPR channels',
      description:
        'Retired packs come in through OEMs, fleets, dealers and EPR channels.'
    },
    {
      num: '02',
      id: 'test',
      title: 'Test',
      summary: 'Chemistry, SoH & safety screening',
      description:
        'Each pack is checked for chemistry, State of Health (SoH), electrical condition and physical damage.'
    },
    {
      num: '03',
      id: 'reuse',
      title: 'Reuse',
      summary: 'About 70–80% SoH → stationary storage',
      description:
        'Safe packs (about 70–80% SoH) go into stationary storage for homes, MSMEs, schools, clinics, telecom towers and solar sites.'
    },
    {
      num: '04',
      id: 'recycle',
      title: 'Recycle',
      summary: 'Sorted by chemistry & condition',
      description:
        'End-of-life packs are recycled by chemistry. Uniform LFP/NMC streams go to direct recycling (relithiation). Mixed, damaged or unidentified packs go to authorised hydrometallurgical recyclers.'
    },
    {
      num: '05',
      id: 'close',
      title: 'Close the loop',
      summary: 'Cathode return to manufacturing',
      description:
        'Regenerated cathode material returns to battery manufacturing.'
    }
  ]
};

export const HOW_IT_WORKS_CONTENT = {
  marker: '04 / How It Works',
  heading: 'The journey of one battery pack',
  intro:
    'Eight connected stages guide every incoming EV battery pack from collection through intelligent routing to either second-life storage or material recovery.',
  stages: [
    {
      step: '01',
      title: 'Collection',
      line: 'Retired packs arrive from OEMs, fleets, dealers and EPR channels.'
    },
    {
      step: '02',
      title: 'Registration',
      line: 'Each unit is logged via QR/RFID scanning and battery records for end-to-end traceability.'
    },
    {
      step: '03',
      title: 'Safety inspection',
      line: 'Packs are screened for swelling, cracks, corrosion, insulation and short-circuit risk.'
    },
    {
      step: '04',
      title: 'Chemistry and SoH assessment',
      line: 'XRF identification, EIS/DC testing and ESP32 monitoring measure chemistry, resistance and SoH.'
    },
    {
      step: '05',
      title: 'Intelligent routing',
      line: 'An AutoML classifier uses test and inspection data to route each pack to reuse or recycling.'
    },
    {
      step: '06',
      title: 'Second-life storage or recycling',
      line: 'Safe packs (70–80% SoH) enter second-life storage; end-of-life packs enter chemistry-specific recycling.'
    },
    {
      step: '07',
      title: 'Material recovery',
      line: 'Direct recycling (relithiation) or authorised hydrometallurgical partners recover cathode materials.'
    },
    {
      step: '08',
      title: 'Clean-energy deployment',
      line: 'Repurposed units power solar systems, homes, MSMEs, rural clinics, schools and telecom towers.'
    }
  ],
  routingSplit: {
    inputLabel: '05 / Intelligent Routing',
    inputDetail: 'AutoML classifier + safety-first hybrid assessment',
    reuseBranch: {
      condition: 'Safe packs (~70–80% SoH)',
      title: 'Second-life storage',
      detail: 'Retrofitted BMS enclosure for homes, MSMEs, schools, clinics, telecom towers & solar sites'
    },
    recycleBranch: {
      condition: 'End-of-life or unsafe packs',
      title: 'Recycling',
      streams: [
        'Uniform LFP/NMC → Direct recycling (relithiation)',
        'Mixed, damaged or unidentified → Authorised hydrometallurgical recyclers'
      ]
    }
  }
};

export const FEATURES_CONTENT = {
  marker: '05 / Features & Safety',
  heading: 'Core capabilities and safety checks',
  intro:
    'Designed around four integrated capabilities backed by mandatory pre-reuse safety screening.',
  bento: [
    {
      id: 'sorting',
      tag: '01 / Identification & Routing',
      title: 'Smart sorting and grading',
      description:
        'XRF analysis, EIS/DC testing and QR/RFID scanning, with an AutoML classifier that routes each battery.'
    },
    {
      id: 'storage',
      tag: '02 / Stationary Systems',
      title: 'Second-life storage systems',
      description:
        'Retrofitted BMS units provide protection, monitoring and alerts.'
    },
    {
      id: 'recycling',
      tag: '03 / Cathode Regeneration',
      title: 'Direct recycling unit',
      description:
        'Mechanical separation, black-mass preparation, cathode isolation, relithiation (Li₂CO₃/LiOH) with annealing, and structural reconstruction.'
    },
    {
      id: 'epr',
      tag: '04 / Regulatory Traceability',
      title: 'EPR compliance and traceability',
      description:
        'Every battery is tracked from collection to final material disposition, supporting Battery Waste Management Rules 2022.'
    }
  ],
  safety: {
    marker: 'Safety Protocol',
    heading: 'Safety comes first',
    lead: 'Every pack is checked before reuse for:',
    checks: [
      'State of Health',
      'Cell and module voltage',
      'Temperature',
      'Internal resistance',
      'Insulation and short-circuit protection',
      'Mechanical damage such as swelling, cracks or corrosion'
    ],
    closing:
      'The BMS keeps watch with continuous monitoring and thermal-runaway detection, and each unit sits in a fire-protected enclosure. Severely degraded or damaged packs are never reused.'
  }
};

export const TECHNOLOGY_CONTENT = {
  marker: '06 / Technology',
  heading: 'The tools behind it',
  intro:
    'Combining diagnostic hardware, ESP32-based monitoring and decision software across testing, second-life operation and material recovery.',
  hardwareTitle: 'Hardware',
  hardware: [
    'ESP32-based monitoring unit for voltage, current, temperature and State of Charge (SoC)',
    'Handheld or industrial XRF analysers',
    'EIS testers and DC load banks',
    'Controlled-discharge equipment, insulated tools and fire-safe quarantine enclosures',
    'Shredders, magnetic separators and density classifiers',
    'Annealing furnaces and quality-testing equipment'
  ],
  softwareTitle: 'Software',
  software: [
    'AutoML classifier for sorting and grading',
    'IoT-enabled BMS with real-time alerts',
    'Cloud or blockchain database for battery passports and EPR reporting',
    'Dashboard for inventory, safety status, energy delivery and lifecycle analytics'
  ]
};

export const WHY_GREEN_LOOP_CONTENT = {
  marker: '07 / Innovation Advantage',
  heading: 'Why one closed loop is different',
  body:
    'Existing players handle collection, refurbishment or recycling separately. Green Loop combines smart sorting, second-life deployment, direct recycling, traceability and social-impact energy access in one closed loop. A safety-first hybrid assessment (battery records, QR/RFID, chemistry ID and electrical testing) decides the best use for every pack.',
  typicalApproach: {
    label: 'Typical approach',
    summary: 'Collection, refurbishment and recycling handled separately.'
  },
  greenLoopApproach: {
    label: 'Green Loop',
    summary: 'All five connected in one loop.',
    pillars: [
      'Smart sorting',
      'Second-life deployment',
      'Direct recycling',
      'Traceability',
      'Social-impact energy access'
    ]
  },
  assessmentInputs: [
    'Battery records',
    'QR/RFID',
    'Chemistry ID',
    'Electrical testing'
  ]
};

export const ROADMAP_CONTENT = {
  marker: '08 / Roadmap',
  statusBadge: 'Planned',
  heading: 'The plan',
  intro:
    'A phased development plan moving from a local two- and three-wheeler pilot to regional circular infrastructure.',
  phases: [
    {
      phase: 'Phase 1',
      timeframe: 'Year 1',
      status: 'Planned',
      title: 'Chennai Fleet Pilot',
      description:
        'Pilot in Chennai with retired LFP packs from two- and three-wheeler fleets; 50–100 small systems deployed; safety and savings data tracked.'
    },
    {
      phase: 'Phase 2',
      timeframe: 'Years 2–3',
      status: 'Planned',
      title: 'South India Expansion',
      description:
        'Expansion to 3–5 South Indian cities; XRF identification, semi-automated dismantling, leasing and Battery-as-a-Service.'
    },
    {
      phase: 'Phase 3',
      timeframe: 'Years 4–5',
      status: 'Planned',
      title: 'Regional Circular Hub',
      description:
        'Regional circular hub with diagnostics, second-life assembly, direct recycling and national traceability.'
    }
  ],
  targetsLabel: 'Targets',
  targetsHeading: 'Five-year targets (Planned)',
  targetsNote: 'Projected planning targets; not yet achieved or validated in operation.',
  targets: [
    { value: '10,000+', label: 'Second-life systems (2–10 kWh each)' },
    { value: '50,000+', label: 'Households served (alongside 2,000+ MSMEs and 500+ rural clinics & schools)' },
    { value: '10,000 packs/year', label: 'Testing centre handling capacity' },
    { value: '5 MWh/year', label: 'Second-life assembly capacity' }
  ],
  enhancementsLabel: 'Future Roadmap',
  enhancementsHeading: 'Future enhancements',
  enhancements: [
    'Digital Battery Passport',
    'AI-based SoH and remaining-life prediction',
    'Robotic dismantling',
    'Advanced direct recycling (electrochemical relithiation, hydrothermal regeneration, surface coatings, targeted doping)'
  ],
  photo: {
    src: workshopAssemblyImg,
    alt: 'Engineer inspecting and assembling modular battery cartridges on an engineering workbench',
    slotLabel: 'Photo slot: pilot second-life battery unit or testing centre workspace',
    caption: 'Workbench integration concept — planned pilot testing and second-life system assembly.'
  },
  closingLine: 'The loop is only closed when every battery has a next chapter.',
  ctaLabel: 'Get in touch'
};

export const IMPACT_CONTENT = {
  marker: '09 / Impact',
  badge: 'Project goals',
  heading: 'What we aim to achieve',
  validationNote: 'Targets based on project design; to be validated in pilot.',
  goals: [
    {
      num: '01',
      metric: '2–4×',
      title: 'Longer battery life',
      detail: 'Extending useful service through safe second-life stationary deployment.'
    },
    {
      num: '02',
      metric: 'Over 90%',
      title: 'Reduction in battery waste',
      detail: 'Diverting retired EV packs from informal disposal into reuse and structured recycling.'
    },
    {
      num: '03',
      metric: 'Mineral recovery',
      title: 'Recovery of critical minerals and lower import dependence',
      detail: 'Returning regenerated cathode material back into domestic battery manufacturing.'
    },
    {
      num: '04',
      metric: 'Clean access',
      title: 'Affordable, reliable clean energy for underserved communities',
      detail: 'Powering solar systems for homes, MSMEs, rural clinics and schools.'
    }
  ],
  photo: {
    src: naturalLandscapeImg,
    alt: 'Misty evergreen forested hills and valleys in southern India at morning light',
    slotLabel: 'Photo slot: second-life solar storage serving a rural clinic, school or MSME',
    caption: 'Stewardship goal — lowering battery waste and virgin mineral strain while supporting clean community energy.'
  }
};

export const CONTACT_CONTENT = {
  marker: '10 / Contact',
  heading: 'Talk to the team',
  intro:
    'Have a question about the Green Loop Batteries concept, testing workflow or pilot roadmap? Leave a note below.',
  frontendNotice:
    'Frontend preview — form validates locally; messages are not sent yet.',
  placeholders: {
    emailLabel: 'Project Email',
    emailValue: 'greenloopbatteries@gmail.com',
    socialLabel: 'LinkedIn',
    socialValue:
      'https://www.linkedin.com/in/swathi-devaraj-18b87a397?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    socialDisplay: 'linkedin.com/in/swathi-devaraj-18b87a397'
  }
};

export const FOOTER_CONTENT = {
  description:
    'Circular battery management, second-life storage and responsible EV battery recycling.',
  tagline: 'Closing the Loop.',
  emailPlaceholder: 'greenloopbatteries@gmail.com',
  socialPlaceholder:
    'https://www.linkedin.com/in/swathi-devaraj-18b87a397?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  socialDisplay: 'linkedin.com/in/swathi-devaraj-18b87a397'
};

