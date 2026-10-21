// Role data for the new REACT_Role_Profiles roles (added alongside the
// existing hand-built WorkCom roles, not replacing any of them).
//
// To connect each role's application form to its Google Sheet: deploy the
// matching google-scripts/<slug>.gs file as its own Web App (see that file's
// header comment for setup steps), then paste the deployed /exec URL into
// webAppUrl below for that role. Every field starting with "PASTE_" still
// needs a URL — until then, that role's form shows a friendly "not
// connected yet" message instead of failing silently.

export const ABOUT_REACT =
  "REACT, Real World Engineering And Application through Collaborative Transformation, is Kumaraguru Institutions' initiative to move students and young professionals out of the classroom and into the field, producing real ventures, patents, and research. REACT works on the belief that the problem a community first presents is only a signal, and the real, solvable problem reveals itself through sustained field immersion. Building begins once that understanding is established.";

export const ROLE_PROFILES = {
  reactMsw: {
    slug: "react-msw",
    accent: "#e11d48",
    accentSoft: "#fff1f2",
    badge: "Full-Time Faculty Role",
    title: "Assistant Professor, Social Work (REACT MSW)",
    tagline: "A full faculty role, with a national field programme built into it",
    meta: {
      "Based at": "KCLAS, Coimbatore, with regular field visits",
      "Reports to": "Head, REACT, and Head of Department, Social Work",
      "Level": "Assistant Professor level, PhD or UGC NET required",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "This is a regular Social Work faculty position at KCLAS, carrying the full teaching, mentoring, and academic responsibilities of the department. REACT MSW sits alongside that core faculty role, bringing REACT's field-first discipline into it, where every intervention begins from the real, root problem in a community, understood well beyond the one it first presents.",
      "Two practitioners are joining to build this arm from the ground up, with the chance to define, in practice, what REACT MSW looks like for every student and every community it touches from here on."
    ],
    whatYouWillDo: [
      "Teach core Social Work papers and carry the regular academic responsibilities of a Social Work faculty member.",
      "Lead field engagements with communities and REACT's partner organisations, applying root-cause thinking to every intervention.",
      "Coordinate MSW student placements and field immersion, holding the depth of engagement REACT expects.",
      "Build and sustain relationships with community and field partners that continue well beyond any single project.",
      "Document field learnings in a way that strengthens REACT's wider methodology."
    ],
    whoWeAreLookingFor: [
      "A Master's in Social Work, with a PhD or UGC NET qualification, meeting standard faculty eligibility.",
      "Genuine comfort with sustained, on-ground fieldwork, alongside a full academic teaching load.",
      "Patience to understand a community fully before proposing to change anything in it."
    ],
    whyThisRole: [
      "A regular faculty career with a national field programme built into it from day one.",
      "Shape a new arm of a growing national programme in its first year, working inside a methodology built for depth over a single visit.",
      "Direct visibility with REACT's leadership as the arm takes its final shape."
    ],
    compensation: "Compensation follows standard faculty scale for the qualification and experience of the hire, with room to grow as the MSW arm expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbxX8GNSWAO3qGUPGCk78hc3hVFMvpLM5GdnsbvrXCO9jvN6ysuXyd8pIFsFovUWBIeskw/exec"
  },

  pdeChemistry: {
    slug: "pde-chemistry",
    accent: "#d97706",
    accentSoft: "#fffbeb",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Chemistry",
    tagline: "Turn a classroom subject into things that actually get built",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "You will teach chemistry with a strong link to application, and become the person student teams turn to when a product idea needs real material science behind it.",
      "Over time, the person who does this well becomes far more than a subject expert, holding project quality together across teams working well beyond chemistry."
    ],
    whatYouWillDo: [
      "Take chemistry sessions for REACT cohorts, grounded in application alongside theory.",
      "Guide student teams turning chemistry-based ideas into real products and working prototypes.",
      "Take ownership of the quality and progress of the projects you are assigned, end to end.",
      "Work closely with REACT's project team to keep multiple teams moving toward real outcomes."
    ],
    whoWeAreLookingFor: [
      "A strong academic background in chemistry, with a genuine interest in application.",
      "Comfort mentoring student teams alongside classroom teaching.",
      "Someone who takes ownership without being asked twice."
    ],
    whyThisRole: [
      "The scope of this role grows with the person in it, extending well beyond chemistry into shaping how REACT's projects get built.",
      "Work directly inside REACT's product development pipeline from day one.",
      "Visible ownership, fast, for someone who takes it."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbyHeJLtWcuDgrKSe9xqSDwdLncxiXnfAtuE1Gseo5Wy9M7VSs7ATStk4LJ5z-5LSOvr/exec"
  },

  pdeRobotics: {
    slug: "pde-robotics",
    accent: "#0891b2",
    accentSoft: "#ecfeff",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Robotics",
    tagline: "Build at the intersection of mechanical, electronics, and everything between",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Robotics sits across disciplines, and so will this role. You will work on robotics projects that draw equally from mechanical design and electronics, and take ownership of the teams building them.",
      "Done well, this role becomes the anchor for how REACT's most technically complex projects get finished."
    ],
    whatYouWillDo: [
      "Take robotics projects from concept through working prototype, across mechanical and electronic systems.",
      "Guide student teams through the demanding middle stretch of product development.",
      "Take ownership of project quality and progress for the teams you are assigned.",
      "Work with REACT's project and Idea Lab resources to keep builds moving.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in robotics, mechatronics, or a closely related discipline.",
      "Genuine interest in both the mechanical and electronic sides of a build.",
      "Someone who enjoys the detailed middle of a project as much as the demo at the end."
    ],
    whyThisRole: [
      "This role is built to grow, with the right person shaping how every technical project at REACT gets built, well beyond robotics.",
      "Hands-on ownership of real builds from day one.",
      "A direct line to REACT's leadership as the role's scope expands."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbyuCPPmlVNEqy8BBP0PmJWAHnBJLFVtRcynlNblUEMipyTcTaOPiGsd0TTJWFFVqFKF/exec"
  },

  pdeMechanical: {
    slug: "pde-mechanical",
    accent: "#0284c7",
    accentSoft: "#f0f9ff",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Mechanical",
    tagline: "Be the person who turns an idea into something you can hold",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Every REACT project eventually needs someone who can take a sketch and a rough idea and make it physical. This role runs the machines, keeps them in working order, and supports project teams that depend on them.",
      "The right person in this role becomes the backbone of REACT's fabrication and build capability."
    ],
    whatYouWillDo: [
      "Take on mechanical-engineering projects across REACT's cohorts.",
      "Operate and maintain machines that student teams depend on to build.",
      "Support other project teams by turning their designs into working parts and prototypes.",
      "Keep the build space running the way a growing programme needs it to.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in mechanical engineering, with genuine hands-on machine experience.",
      "Comfort supporting other people's projects alongside your own.",
      "Reliability, since teams will depend on this role heavily."
    ],
    whyThisRole: [
      "This role sits close to where REACT is building out a proper fabrication and build space. Get in early, and you help shape what that becomes.",
      "Constant exposure to a wide range of projects across every domain REACT touches.",
      "Ownership of a physical space that student teams will rely on for years."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbyLHLw3MNWOz1607WDDNtiV8aSShU3qXFU6Dj3D3yd37EPo4w4zYGjwE6mX3mcpiaE/exec"
  },

  pdeElectronics: {
    slug: "pde-electronics",
    accent: "#65a30d",
    accentSoft: "#f7fee7",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Electronics",
    tagline: "Be the person who makes an idea actually switch on",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Every build eventually needs someone who can wire it, power it, and make it work. This role covers that across REACT's project teams, while also running electronics projects of its own.",
      "The right person here becomes central to REACT's build capability."
    ],
    whatYouWillDo: [
      "Take on electronics-engineering projects across REACT's cohorts.",
      "Operate and maintain equipment student teams depend on to build and test.",
      "Support other project teams with the electronics side of their builds.",
      "Keep the build space running the way a growing programme needs it to.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in electronics or a closely related engineering discipline, with real hands-on experience.",
      "Comfort supporting other people's projects alongside your own.",
      "Reliability, since teams will depend on this role heavily."
    ],
    whyThisRole: [
      "This role sits close to where REACT is building out a proper fabrication and build space. Get in early, and you help shape what that becomes.",
      "Constant exposure to a wide range of projects across every domain REACT touches.",
      "Ownership of a physical space that student teams will rely on for years."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbylZj0BMv0doAdBclmQKHKa5m9-VejvF8HTw2qf8X0Vkrr9_oYGJWMXIRlKDX44lFSTiQ/exec"
  },

  pdeTextile: {
    slug: "pde-textile",
    accent: "#16a34a",
    accentSoft: "#f0fdf4",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Textile",
    tagline: "Put India's textile craft into ventures the world hasn't seen yet",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Textile in REACT is a product development discipline, working across student teams to turn textile ideas into ventures that can genuinely stand on their own."
    ],
    whatYouWillDo: [
      "Work across REACT teams on textile-based product development.",
      "Bring technical and material knowledge of textiles into real prototypes and products.",
      "Support project teams wherever textile expertise is the missing piece.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in textile technology, design, or a closely related field.",
      "Interest in product development alongside textile production and craft.",
      "Comfort working across multiple teams and domains at once."
    ],
    whyThisRole: [
      "A chance to define what textile innovation looks like inside a national programme, from a near-blank page.",
      "Work at the intersection of craft, material science, and enterprise."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbzko4oiCJVcE6JOj2KrqOHENwlgJDrCRKbQWPz4Mb3aT6lIWpDg2ixeSmfnQFiXPFOVTg/exec"
  },

  pdeBiotech: {
    slug: "pde-biotech",
    accent: "#0f766e",
    accentSoft: "#f0fdfa",
    badge: "Full-Time Role",
    title: "Product Development Engineer, Biotechnology",
    tagline: "Turn lab science into things that work in the real world",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Biotech in REACT is a product development discipline that moves beyond the lab bench, working across student teams to turn biotech ideas into ventures that can genuinely stand on their own."
    ],
    whatYouWillDo: [
      "Work across REACT teams on biotech-based product development.",
      "Bring technical depth in biotechnology into real prototypes and products.",
      "Support project teams wherever biotech expertise is the missing piece.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in biotechnology or a closely related life sciences field.",
      "Interest in product development alongside research.",
      "Comfort working across multiple teams and domains at once."
    ],
    whyThisRole: [
      "A chance to define what biotech innovation looks like inside a national programme, from a near-blank page.",
      "Work at the intersection of science, enterprise, and real-world impact."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbzmihosULuqqLlPECY6bafMKoOgp-_npID49arujGADH9XebL_MMYiNCQFTQ1zpa-i6/exec"
  },

  productDesigner: {
    slug: "product-designer",
    accent: "#db2777",
    accentSoft: "#fdf2f8",
    badge: "Full-Time Role",
    title: "Designer, Product Development",
    tagline: "Help found a discipline that does not fully exist yet",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early to mid career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "REACT is building a new design practice from the ground up, centred on design as a lever for social impact. You will help shape its playbook from the ground up.",
      "This role sits at the design end of product development, working alongside REACT's project teams to shape ideas into things people would actually want to use."
    ],
    whatYouWillDo: [
      "Work directly with student teams on the design side of product development, from concept to prototype.",
      "Help build, from scratch, a design practice oriented around social impact rather than commercial design alone.",
      "Bring design thinking into projects across every domain REACT touches.",
      "Take teaching sessions for REACT cohorts within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A background in product design, industrial design, or a closely related field.",
      "Genuine interest in design as a tool for social impact, alongside a strong eye for aesthetics.",
      "Comfort building something that does not have a fixed shape yet."
    ],
    whyThisRole: [
      "A rare chance to co-create a discipline inside a national programme, rather than join one already defined.",
      "Direct collaboration with REACT's leadership in shaping what this becomes."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume / Portfolio (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbzj0WzG1xzB_ywwdLprwgmeq5GEXoXeZ0UWALe7hGpip3v8TATON1sBizGFehB_FuCm/exec"
  },

  graphicDesigner: {
    slug: "graphic-designer",
    accent: "#a21caf",
    accentSoft: "#fdf4ff",
    badge: "Full-Time Role",
    title: "Graphic Designer, REACT",
    tagline: "Give a growing movement the face it deserves",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore",
      "Reports to": "Head, REACT",
      "Level": "Early career",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "REACT is telling stories across India, publishing new work regularly, and building a visual identity to match the scale of what it is doing. This role sits at the centre of that: giving shape, colour, and clarity to everything REACT puts out.",
      "You will also work closely with REACT's editorial and storytelling efforts, giving visual form to stories that reach a national audience."
    ],
    whatYouWillDo: [
      "Design REACT's visual identity across publications, digital platforms, and field materials.",
      "Support REACT's editorial and storytelling projects with layout, illustration, and visual design.",
      "Help build, from scratch, a design practice inside REACT oriented around social impact."
    ],
    whoWeAreLookingFor: [
      "A background in graphic design or visual communication, with a strong portfolio.",
      "Comfort working fast, across multiple projects, without losing quality.",
      "Interest in storytelling and social impact, alongside strong visual craft."
    ],
    whyThisRole: [
      "Your work will be seen by a national audience through REACT's growing publishing efforts.",
      "A founding seat in a design practice being built from the ground up."
    ],
    compensation: "Compensation is structured for the level of the hire and open to discussion based on experience, with a clear path to growth as ownership expands.",
    resumeLabel: "Resume / Portfolio (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycbzeEb3PuvXNmtQs9phGW-NFbO1Zfb1bFwKwOsVEJ-H_RrZYOxdvSNI9RlodX70rIf8PRA/exec"
  },

  correspondent: {
    slug: "correspondent",
    accent: "#475569",
    accentSoft: "#f8fafc",
    badge: "Early Career Role",
    title: "Correspondent, Social Innovation",
    tagline: "Find the stories India has not heard yet",
    meta: {
      "Based at": "Kumaraguru Institutions, Coimbatore, with regular travel across India",
      "Reports to": "Head, REACT, with mentorship from a veteran national editor",
      "Level": "Early career, 0 to 2 years",
      "Nature of engagement": "Full time"
    },
    aboutRole: [
      "Somewhere in India right now, a farmer, a weaver, a young founder, or a quiet community worker is solving a problem no one has noticed yet. Most of them will never be written about. This role exists to find them first.",
      "This role is built across four functions that are usually split across four people: investigation, authorship, authentication, and engagement. You will go into the field to find social innovations across India that are genuinely solving problems, verify that what is claimed is what is real, write the story with craft and accuracy, and stay connected to the community and the reader long after the story runs.",
      "You will build two things at once: a national platform that puts a spotlight on young changemakers, working alongside a mentor with decades in India's biggest newsrooms, and a new REACT-owned editorial record of social innovation across India, built from nothing, with your name on its founding chapter."
    ],
    whatYouWillDo: [
      "Identify social innovations, ventures, and changemakers across India worth covering, going beyond press releases and self-reported claims.",
      "Travel to the field to see the work directly, verify claims against more than one source, and trace each story to its root rather than its surface.",
      "Write features and profiles for REACT's national storytelling platforms, in a voice that is precise, human, and free of hype.",
      "Stay in touch with subjects and communities after a story runs, and build a working network of contributors across India.",
      "Take teaching sessions for REACT cohorts on storytelling and communication within your area of expertise."
    ],
    whoWeAreLookingFor: [
      "A degree or early training in journalism, mass communication, or a closely related field, or a strong portfolio that demonstrates equivalent ability.",
      "Clear, honest writing, and the patience to verify a story rather than chase the fastest version of it.",
      "Comfort with travel and with working independently in unfamiliar places.",
      "Two or three writing samples that show range, whether published or not."
    ],
    whyThisRole: [
      "Learn directly from a mentor with decades of experience in one of India's largest newsrooms, on a national platform built to celebrate young changemakers.",
      "Be there at the founding of a new editorial project, trusted to help shape what it becomes rather than joining something already built.",
      "Report directly to the Head of REACT, with a front-row seat to a national movement building real ventures, patents, and research out of field work.",
      "Walk away, within a year, with a body of published, verifiable work that most journalists take five years to build."
    ],
    compensation: "Compensation is structured for an early-career hire and is open to discussion based on the candidate's experience and portfolio, with a clear path to revision as your ownership of the work grows.",
    resumeLabel: "Resume / Writing Samples (PDF)",
    webAppUrl: "https://script.google.com/macros/s/AKfycby2NJCzf_urkr579buEjicAy1BwpdyhpRI-DCRSFRClNd6wDBUddcyPduh8aBlx1nGD/exec"
  }
};
