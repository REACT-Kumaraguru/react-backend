# riact.in website health report

Dec 19, 2026 · @brat · Full audit and rebuild brief for the RIACT website team

> **Standing standard for this repository.** Every change to riact.in must follow sections 4 (source of truth), 10 (house style) and 15 (rules for every page). Run `npm run check:standards` from the repo root before committing copy changes. Written instructions from Brathikan override this report; record each one in the log at the end of this file.

## How to use this report

This report audits every public page of riact.in as it stood on 19 December 2026 and sets out what the rebuilt site must say, contain and do. It is written to be read by people and to be given whole to an AI model such as Claude. Sections 1 to 3 explain the state of the site. Section 4 is the source of truth: every name, title, number and status in the rebuild must come from that table, and nothing in the current site overrides it. Sections 5 to 9 are the specification. Section 10 lists the decisions Brathikan must make before launch. Section 11 is a ready prompt to paste into Claude together with this report.

Three rules apply throughout. Do not invent facts, figures, testimonials, partners or results; where content is missing, leave a clearly marked gap for the team rather than filling it. Write in British English in the RIACT house style (section 8). Every item marked **Decision needed** stays as it is today until Brathikan decides.

## 1 Overall health

| Area | Grade | Headline |
| --- | --- | --- |
| Accuracy of facts and status | D | Admissions, titles, framework claims and project counts are out of date or wrong |
| Positioning | D | The site presents a learning centre; RIACT is a research institute, and research appears nowhere |
| Content completeness | C | Programme pages show internal placeholders; the open programme (MSW) is missing; People and Contact are thin |
| Search and sharing | E | Every page is an empty shell to search engines, with one title, no descriptions and link previews pointing to the old domain |
| Performance | C | One 1.1 MB JavaScript file and nine font families load on every page |
| Accessibility | C | Pages have no main heading, form fields have no labels, a hero word is spelt letter by letter |
| Writing and style | C | Strong voice, but REACT-era words, “centre” for an institute, negative framing and grammar slips |
| Design and brand | B | Distinctive and confident; project sub-sites break from the RIACT brand |

Grades run from A (ready) to E (blocking). The site has a good voice and a good look. Its problems are what it says and how it is built, and both can be fixed in one rebuild.

## 2 The six problems that matter most

**1. It tells people to apply when admissions are not open.** The Programmes and Apply pages say “Cohort 2 is forming now. Applications are open”, and every programme has an Apply button. The only programme open is the MSW, and only for Express Interest.

**2. It shows unfinished internal notes to the public.** Every programme detail page reads “The outputs for this track (team to finalise wording)” and “Dates are placeholders until the team updates them”.

**3. It never shows research.** RIACT is the Research Institute for Applied Collaborative Transformation. The site has no research section, no problem statements, no publications and no explanation of choosing the right problem, which is RIACT’s central idea. A research atlas of 404 problem statements is ready to bring in.

**4. Search engines and link previews see nothing.** The server sends the same empty page for every address, including addresses that do not exist, robots.txt and sitemap.xml. The title is “RIACT” everywhere, there are no descriptions, and shared links preview with the old react.kumaraguru.in address.

**5. People and titles are wrong.** The Head of RIACT is signed “Co-Founder” on About, listed as “Admin Lead” on Contact and missing from People. Governing Council titles are out of date.

**6. Project pages make claims RIACT cannot yet support.** The flushable pad page states “Rash-Free Comfort”, “No synthetic films, no microplastics left behind. Ever.” and “Biodegradable & Compostable”, with statistics (“\~90%”, “500+ years”) that carry no source. Product and health claims need test evidence or softer wording before they are public.

## 3 What is working

The voice is direct and memorable (“India has the problems. We build the Builders.”). The five-word methodology on the home page explains the name well. Projects are described problem-first, with the user’s situation before the technology. The programme ladder (two years, one year, one semester, rolling) is clear. The Governing Council carries real weight. Keep all of this; the rebuild should change accuracy, structure and engineering, not the spirit.

## 4 Source of truth

Use these facts exactly. Where a fact is marked to confirm, show it only after the team confirms it.

| Item | Correct content | Status |
| --- | --- | --- |
| Name | RIACT | Confirmed |
| Full name | Research Institute for Applied Collaborative Transformation | Approved for public use |
| What it is | A research institute at Kumaraguru Institutions, Coimbatore. Call it “RIACT” or “the institute”, never “Centre for RIACT” | Confirmed |
| Official website | riact.in (react.kumaraguru.in redirects here) | Confirmed |
| Founding Head | Brathikan, Founding Head, RIACT | Confirmed |
| President, Kumaraguru Institutions | Shankar Vanavarayar | Confirmed; his RIACT label is a decision |
| Forge | Dr B L Lakshmi Meera, CEO, Forge | Confirmed |
| Director | Dr D Saravanan, Director, Kumaraguru College of Technology (former Principal, now Director AQA) | Confirmed |
| Governing Council, external | Kalyan Akkipeddi (Founder, ProtoVillage); Sharath Nambiar (Director, DakshinaChitra Heritage Museum); Saloni Malhotra (Co-Founder, Reboot Wellness); Pratim Roy (Founder Director, Keystone Foundation) | Confirmed |
| Social Research Lead | Dr Ranjit L (spelt Ranjit) | Show if he agrees |
| Tech team leads | Krisnan K (R&D), Suganthan P (Robotics), Shakeel S | Show if they agree |
| Three arms | RIACT Academics (credentialed programmes); RIACT Circle (open action arm for anyone working on a real problem); RIACT Fellowship (an honour conferred for proven social impact, not a programme) | Confirmed; Circle’s public name is a decision |
| Departments layer | MSW, PBL and Transformation Lab sit under RIACT | Confirmed |
| Open programme | MSW at KCLAS, open for Express Interest | Confirmed |
| Other programmes | Diploma in Social Innovation, Diploma in Social Entrepreneurship, Certification in Social Innovation, Field Internship | Shown today; whether they open this cycle is a decision |
| Planned programmes | Diplomas first, master’s later, in social entrepreneurship, innovation and technology, public policy and innovation, and innovation, philosophy and sustainability | Decision needed before showing |
| Frameworks | Domain Intelligence Framework (nine lenses); Infinite Why Method; MMD classification (a solution need is a material gap, a method gap or a design gap); CALIBRATE (18-question community readiness assessment). All to be released openly | Confirmed |
| Core idea | Choosing the right problem, before building a solution, with a path to self-sustainability | Confirmed |
| Research atlas | 5 themes (Waste, Housing, Water and sanitation, Mobility, Energy), 28 subtheme agendas, 404 problem statements, 574 checked references; Food and agriculture and Health in preparation; each statement labelled “Open problem, seeking a lead” | Confirmed, December 2026 |
| Projects | 12 active projects, 9 patents filed (September 2026 count) | Confirm the current count |
| Recognition | IEEE EPICS grant of INR 10 lakh (solar dryer); IEEE YESIST12 Grand Finale shortlist, Indonesia, August 2026 (dissolvable sanitary pad); Prototypes for Humanity; James Dyson Award; featured in the YOUNGO Youth Project Compilation on Food, Agriculture and Climate Action, Vol. 1, 2025 | Confirm years and links for each |
| Trials | Dissolvable toilet tissue in trial with Chennai Railways; robotic monitoring system for Indian Railways | Confirm before showing |
| Partners | Listed today: Ezhumin Foundation, Senjolai Trust, WWOOF India, DakshinaChitra Foundation, Reboot Wellness, Keystone Foundation, ProtoVillage. Also on RIACT’s list: Recompose Recycling, WWF India (Coimbatore), Saahas Waste, COODU, Nunnari Labs, OSAI, RAAC, Kaumaram Prashanthi Academy, a partner in Cameroon | Add new ones only after each confirms. Never list KMCH or Aravind Eye Care |
| Email | Three addresses appear today: info.riact@kct.ac.in, riact@kct.ac.in and info.khyora@gmail.com | Decision needed on one public address |

## 5 Findings by page

Each finding gives the page, what it says now, and what the rebuild should do.

### Home

- Eyebrow reads “Centre for RIACT”. Use “RIACT · Kumaraguru Institutions, Coimbatore”.
- Shows five projects while the Projects page says ten and the institute counts twelve. Use one maintained number.
- Recognition shows only YOUNGO, and says the compilation was “published by the official Youth Constituency of the United Nations Framework Convention on Climate Change”. Say “featured in” only, and add the other recognitions from section 4.
- Partner copy says “Communities and field partners are not beneficiaries or project sites”. Rewrite as what they are: equal collaborators in defining, testing and judging the work.
- The testimonial banner repeats “Testimonials — Voices of RIACT —” with em dashes. Remove the dashes.
- The Become part of RIACT box uses a compass emoji. Remove it.
- No figures row and no research. Add both (section 6).

### About

- Founder’s Vision is signed “Brathikan V M, Co-Founder, RIACT”. Change to “Brathikan, Founding Head, RIACT”.
- The heading “Every word in RIACT is a commitment” is followed by the old REACT words “Real World. Engineering. Application. Collaborative. Transformation.” Replace with Research, Institute, Applied, Collaborative, Transformation.
- The Domain Intelligence Framework is described as having lenses “proprietary to the centre and not disclosed externally”. Say the frameworks are being published openly for anyone to use.
- MMD is described as mapped to the Indian Patents Act. Use the current definition from section 4. Add the Infinite Why Method.
- “The RIACT methodology is not a philosophy” and “the purpose of education is not merely employment” use negative framing. State what each is.
- “A solution is arrived only when” should read “A solution is designed only when”.
- The hero spells “Builders” one letter per line, which screen readers announce letter by letter. Keep the effect with an accessible label on the whole word.
- The founder’s note describes three arms; the rest of the site never shows them. Give each arm a place in the navigation (section 6).

### Programmes

- “Cohort 2 is forming now. Applications are open” and Apply buttons throughout. Replace with Express interest, and show the MSW as the programme open now.
- The MSW is missing. Add it as the first card.
- “the credential fellow carry out” should read “the credential fellows carry”.
- Selection asks for an “initial domain choice” and a panel with a “Domain Coordinator”. RIACT takes up any problem with social concern; describe selection by problem area.
- Nav says Program, the page says Programs, the address says programmes. Use “programme” everywhere.

### Programme detail pages

- All three programme detail pages (Diploma in Social Entrepreneurship, Social Innovation Certification, Field Internship) show “(team to finalise wording)” and “Dates are placeholders until the team updates them” to the public. Remove all internal notes; where content is not final, hide the section.
- Pages sit under /fellowship/ and are headed “Fellowship track”, though the programmes are not a fellowship. Move to /programmes/ with permanent redirects.
- The flagship programme’s Know more button leaves the site for reactfellowship.kumaraguru.in. Build its page on riact.in.
- The page ends with “Back to home” only. Add Express interest, Talk to us, and links to sibling programmes.

The same notes appear on every programme page, so they come from one shared template. Fix the template once, then check every page that uses it.

- The Social Innovation Certification page promises a gap analysis “across all four gap types”. The MMD classification has three (material, method, design). Use three everywhere.
- The Field Internship page says “Rolling intake — no fixed window” (em dash), describes RIACT as “a live social innovation centre” and speaks of an “active fellow”. Use the house style and section 4 terms.
- Both pages end with Apply Now and Book a Call. Use Express interest until admissions open; keep Book a Call only if someone answers those requests.

### Apply

- Headed “RIACT Centre · Apply” and “Choose your fellowship. Two programs.”, while the Programmes page lists four. Rename the page Express interest, list every programme with its real status (open, opening, closed), and lead with the MSW.

### Projects

- Says “Ten social innovations”; four are marked Coming Soon. Show the count of live projects and mark the rest as in development.
- Tags each project with SDGs and a domain. Keep both, and add stage (problem, prototype, pilot, venture), outputs (patent filed, paper, award) and team, so each project shows what was achieved.

### Project pages (example: flushable sanitary pad)

- The page is a separate Khyora brand with its own header, footer, Gmail address and “© 2026 Khyora”. Visitors lose RIACT entirely. Wrap venture pages in the RIACT frame with a clear “A RIACT venture” band and a link back, or link out to the venture’s own domain.
- Claims without evidence: “Rash-Free Comfort”, “Plastic-free construction. No synthetic films, no microplastics left behind. Ever.”, “Biodegradable & Compostable”, “Truly Flushable”, “The World’s Next Generation of Menstrual Care”, and the figures “\~90%”, “500+ years”. Show each claim only with a test result or source beside it; otherwise reword as the design aim (for example “designed to disperse when flushed; testing under way”).
- Em dashes throughout. Remove.

### All other project pages

The six project pages share four faults, so treat them as patterns (section 15), not one-off fixes.

- **Six different sites.** FlowSync, the shrimp feeder, BioPod, Therbel, RetinoVR and Khyora each have their own navigation, fonts and footer. BioPod is the only page with its own browser title (“Bio Pod - Clean Fuel. Cleaner Future.”); the rest say “RIACT”. Move all of them to one RIACT project template (section 7).
- **Counters that read zero.** Animated numbers start at 0, so search engines, screen readers and slow phones see “up to 0% feed saved”, “0KG tank capacity”, “0 Practice Sessions”, “0% Skill Improvement” and “0% occupancy”. Put the final number in the HTML and animate only on top of it.
- **Figures with no source.** Each page shows statistics with no reference or test behind them.
- **Sample screens shown as live.** Mock dashboards are labelled live with specific numbers.

| Project | What the page says now | Rebuild |
| --- | --- | --- |
| FlowSync (hospital patient flow) | “LIVE - 2,481 patients tracked”, “Avg wait - down 25%”, “Bottlenecks - cleared”, “98% Visibility - live”; team text says “focused on renewable thinking” | Label the dashboard “Illustrative demo data” or remove it. State the stage. Name a hospital only with written agreement. Rewrite the team text |
| Shrimp feeder (Model 500) | “waste-free”, “eliminates overfeeding”, “every pellet reaches the animal”, “doses feed by the gram”, “App remote control”, counters at 0 | Show measured feed saving with its test conditions, or state each as a design aim. Show the app only if it exists |
| BioPod (compact biogas) | Separate “Bio Pod” site with “Initiate Discussion”; mock reading “72% gas level, System normal”; “A New Category of Compact Waste-to-Energy Infrastructure” | RIACT frame. Label the mock reading. Drop the category claim |
| Therbel (solar thermal sheet) | “40% post-harvest losses”, “1.2B energy poverty”, “98% infrastructure gap”, “One-third of food produced is lost” with no source; “aerospace-grade composite”; “A category change, not an iteration” | Cite each statistic or remove it. Keep the thermal test (40°C open against 73°C with Therbel, 240 s, AM 1.5G, 24°C ambient): it is the best evidence on the site. Link its test report. **Confirm** whether Therbel is the solar drying sheet funded by IEEE EPICS and, if so, show the grant |
| RetinoVR (retinoscopy training) | “20–30% improvement in procedural skills”, “40–50 repeatable practice sessions”, “5–10 supervised attempts per posting” with no source; 2.2 billion people with vision impairment | Cite the WHO World report on vision (2019) for the 2.2 billion figure. Show the training figures only with a study behind them. Name clinical partners only with written agreement |
| Khyora flushable tissue | /projects/khyora/products/flushable-tissue renders a blank page | Fix or remove the route and every link to it. Mention the Chennai Railways trial only once confirmed |

### People

- Only the Governing Council has content; Core Team, Advisory Team and Interns tabs are empty. Fill them or hide empty tabs.
- The Founding Head is not listed. Add him first in the Core Team.
- Correct titles per section 4.
- Add a RIACT Fellows tab for future honorees, hidden until the first is conferred.

### Careers

- Two sets of roles overlap: “Mechanical Engineer, Development and Fabrication” and “Product Development Engineer, Mechanical”, and the same for electronics and textiles. Keep one current role per post and remove closed ones.
- Roles asking 0 to 2 years of experience are described as “Core technical leader” and “Lead”. Align title, seniority and description.
- Formatting varies (“bachelor’s” in lower case, “years Exp.”, mixed card fields). Use one template: title, team, location, type, experience, qualification, summary, closing date.
- “Core technical leader for the RIACT” should read “for RIACT”.
- Add a closing date or “open until filled” to every role.

### Contact

- “Got questions about the product, fellowship, or partnerships? Our team is here to help you leap forward” reads as template copy. Rewrite for RIACT: programmes, partnerships, research collaboration, media, careers.
- Brathikan V M is listed as “Admin Lead”. Change to Founding Head, and **Decision needed** on whether a personal mobile number is shown publicly.
- Two different emails appear on one page (riact@kct.ac.in in the body, info.riact@kct.ac.in in the footer). Use one.
- Form fields have placeholders but no labels, none is required, and no confirmation behaviour could be seen. See section 7.

### Footer and social

- “Follow the Journey @REACT.TRIBE” and LinkedIn “react-ki” carry the old name. **Decision needed** on renaming.
- “© 2026 RIACT Kumaraguru Institutions.All rights reserved.” lacks a space after the full stop.
- Add links to Research, Kumaraguru Institutions, privacy policy and an accessibility statement.

## 6 Recommended site structure

The current navigation is Home, About, Program, Projects, People, Careers, Contact, Apply. It has no place for research, the three arms or what RIACT offers organisations. Use this structure.

| Navigation | Pages | Purpose |
| --- | --- | --- |
| Home | Home | What RIACT is, in one screen; figures; the four doors (learn, research, partner, join) |
| About | Story; Choosing the right problem; Frameworks; Kumaraguru Institutions | Identity, core idea and method |
| Research | Research atlas; Themes; Problem statements; Publications | RIACT as a research institute; open problems seeking leads |
| Programmes | All programmes; MSW; Diploma in Social Innovation; Diploma in Social Entrepreneurship; Certification; Field Internship | Credentialed learning (RIACT Academics) |
| Labs and Circle | Transformation Lab; RIACT Circle | Where problems are worked on |
| Projects | All projects; one page per project | Proof of work |
| Work with us | For organisations; Partners | Problem identification, gap analysis, pre-incubation and training for industry, government and NGOs |
| People | Governing Council; Core team; Advisors; Fellows | Trust |
| Careers | Open roles | Hiring |
| Contact | Contact | One address, one form, key contacts |
| Express interest | Express interest | Single action button, top right |

The main action button reads **Express interest** until admissions open, then **Apply**.

## 7 Page specifications

### Home

Open with one line on what RIACT is and one on what it does, then four doors: Learn (programmes), Research (atlas and problem statements), Partner (work with us), Join (careers and Circle). Follow with a figures row from the source of truth (projects, patents filed, problem statements, partners, students), three featured projects, recognition, partners, testimonials and the Express interest band. Keep the five-word methodology section.

### Choosing the right problem

Explain, in plain language, why most effort fails at the choice of problem, the path from finding a problem to choosing it, solving it and reaching lasting change, the self-sustainability test applied before any solution, and the research under way on problem-choice parameters with more than 200 experts. End with links to the frameworks and the research atlas.

### Research atlas

Port or embed the RIACT Research Atlas page already built. Keep its structure: themes, subtheme agendas, a searchable list of all problem statements, each statement explained with why it matters here, a method and who would use the answer. Each agenda shows “Lead researcher, to be named” beside “Brathikan, Head, RIACT” until a lead is appointed. Keep the label “Open problem, seeking a lead” on every statement, and keep the rule that no residential area is named or ranked.

### For organisations

Four services, each with who it is for and what they receive: problem identification and gap analysis for industry, government and organisations; models that pick more commercially reliable problems; pre-incubation for ventures on real issues; training in problem identification. Add a short enquiry form. Name clients such as district administrations only with written agreement.

### Transformation Lab

Two halves: a making space (mechanical, electronics and wet labs) and a Thought Lab for thinking through and choosing problems with AI support. State what is built and what is planned, and show any sponsor only once agreed.

### Project page template

Inside the RIACT frame: problem in the user’s words, who it was built with, the solution, stage, evidence (tests, pilots, numbers with sources), outputs (patents filed, papers, awards), team, SDGs and domain, and a contact or partner link. Product claims appear only with evidence.

### Programme page template

Who it is for, what you do, what you leave with, duration and credits, dates (only confirmed ones), fees or “on request”, how selection works, current status, Express interest button, and links to the other programmes.

## 8 Technical specification

**Rendering.** The site is a single-page React app built with Vite. The server returns the same 2 KB shell for every address, and all content appears only after a 1.1 MB script runs. Search engines, link previews and AI tools see an empty page. Pre-render every route to static HTML at build time (for example with a static site generator or a pre-render plugin), so each page ships its own text, title and description.

**Titles and descriptions.** Give each page a unique title in the pattern “Page name, RIACT, Kumaraguru Institutions” and a description of 140 to 160 characters. Add Open Graph and Twitter tags per page with riact.in addresses. The current tags point og:url, og:image and the schema.org logo to react.kumaraguru.in; change all to riact.in.

**robots.txt, sitemap and 404.** /robots.txt and /sitemap.xml currently return the HTML shell, and a made-up address returns status 200. Serve a real robots.txt and an XML sitemap of every page, and return a proper 404 page with status 404.

**Structured data.** Expand the schema.org block to a ResearchOrganization or EducationalOrganization with name, alternateName (Research Institute for Applied Collaborative Transformation), parentOrganization (Kumaraguru Institutions), address, email, sameAs links and logo, all on riact.in.

**Performance.** Split the 1.1 MB JavaScript bundle by route so each page loads only its own code. Nine font families load (DM Serif Display, IBM Plex Mono, Inter, Manrope, Poppins, Rubik, Inter Tight, Cormorant Garamond, Space Grotesk); keep two or three. The logo file is 1495 × 551 pixels but shown at 72 pixels wide; serve an SVG or a correctly sized WebP. Lazy-load images below the first screen and give every image width and height.

**Leftover template code.** The page head contains the comment “Google Fonts for Green Loop Batteries”, left over from another project. Remove it and audit the codebase for other template remnants.

**Redirects.** Permanently redirect react.kumaraguru.in, reactfellowship.kumaraguru.in and every /fellowship/ address to their riact.in equivalents.

**Analytics and privacy.** Add privacy-respecting analytics and a short privacy policy covering the contact and Express interest forms.

## 9 Accessibility and forms

- Every page needs one h1 that names the page. The Projects page has none; its first heading is an h2.
- Every form field needs a visible label tied to it, not a placeholder alone. Mark required fields, validate email and phone, and show a clear confirmation after sending, plus an error message if sending fails.
- Confirm where the contact form sends messages and who reads them. Add spam protection.
- Keep colour contrast at WCAG AA, show a visible focus outline, make every action reachable by keyboard, and respect reduced-motion settings for the marquee and animated hero.
- Give the embedded Google Map a title, and show the address as text beside it.
- Test on a 360-pixel-wide phone screen; most visitors will arrive on phones.

## 10 House style for all copy

- British English: programme, organisation, recognise.
- No em dashes. Use commas, full stops or colons in body text.
- No colons in titles, headings or button labels.
- State what RIACT is; avoid “not X, but Y” lines.
- Call RIACT “RIACT” or “the institute”. Do not use “centre” or “Centre for RIACT”.
- Use “fellowship” only for the RIACT Fellowship honour. Call people in programmes students or participants unless a programme name says otherwise.
- Plain, declarative sentences. No filler, no hype words such as “world’s next generation”.
- Every figure carries its source or date. No invented testimonials, partners or results.
- Name a person only with their agreement, with their correct title from section 4.

## 11 Decisions needed before launch

| Decision | Options | Owner |
| --- | --- | --- |
| Which programmes open this cycle besides the MSW | MSW only; MSW plus named others | Brathikan |
| Shankar Vanavarayar’s RIACT label | Keep “Co-Founder, RIACT”; use “President, Kumaraguru Institutions” only | Brathikan |
| Public name of the action arm | RIACT Circle; REACTforChange | Brathikan |
| One public email address | info.riact@kct.ac.in; riact@kct.ac.in | Brathikan |
| Personal mobile numbers on Contact | Show; replace with the office number | Brathikan |
| Social handles | Rename @react.tribe and react-ki to RIACT; keep | Brathikan |
| Planned diplomas and master’s | Show as coming soon; hold back | Brathikan |
| Venture pages | Inside the RIACT frame; link to the venture’s own domain | Brathikan and venture teams |
| SoDG | Announce on the site now; hold until ready | Brathikan |

## 12 Launch checklist

- [ ] No page says Apply or “applications are open” unless admissions are open.
- [ ] No internal notes, placeholders or “team to finalise” text on any page.
- [ ] The MSW appears and is marked open for Express Interest.
- [ ] Every name and title matches section 4.
- [ ] Research section live with the atlas and the problem statements search.
- [ ] Every page returns its own title, description and text in the raw HTML (check with “view source”).
- [ ] robots.txt, sitemap.xml and a 404 page with status 404 work.
- [ ] Link previews on WhatsApp and LinkedIn show riact.in, the right title and an image.
- [ ] No link points to react.kumaraguru.in, reactfellowship.kumaraguru.in or react.kct.ac.in.
- [ ] One email address sitewide.
- [ ] Every product claim on project pages has evidence or is reworded.
- [ ] Every page has one h1; every form field has a label; forms confirm sending.
- [ ] No em dashes, no “Centre for RIACT”, “programme” spelt consistently.
- [ ] First page load under 300 KB of JavaScript on mobile; no more than three font families.
- [ ] Tested on a 360-pixel phone, a tablet and a desktop, with keyboard only.

## 13 Prompt for Claude

Paste this prompt into Claude together with the full text of this report and the site’s source code.

```
You are rebuilding riact.in, the website of RIACT (Research Institute for Applied Collaborative Transformation), a research institute at Kumaraguru Institutions, Coimbatore. Attached is the RIACT website health report of 19 December 2026 and the current source code.

Follow the report exactly:
1. Use only the facts in section 4 (Source of truth) for every name, title, number and status. Do not invent facts, figures, partners, testimonials or results. Where content is missing, insert a visible placeholder marked TEAM TO SUPPLY and list it in your final summary. Never ship internal notes to public pages.
2. Leave every item marked Decision needed as it is today and list it in your summary.
3. Build the site structure in section 6 and the page specifications in section 7.
4. Apply the technical specification in section 8: pre-render every route to static HTML, unique titles and descriptions, Open Graph tags on riact.in, real robots.txt and sitemap.xml, a 404 page with status 404, route-based code splitting, at most three font families, correctly sized images, redirects from old domains, and removal of leftover template code.
5. Meet the accessibility and form requirements in section 9.
6. Write all copy in the house style in section 10: British English, no em dashes, no colons in headings, positive framing, RIACT never called a centre.
7. Keep the current visual identity and voice where the report does not ask for change.
8. Section 5 gives examples, not a complete list. Run the searches in section 15 across the whole codebase and apply its rules to every page, component and string, including pages this report never names. Where a case is not covered, use the decision rules in section 15 and list the case in your summary.

Work page by page. After each page, check it against the launch checklist in section 12 and report what passed, what failed and what needs the team.
```

## 14 Evidence and method

Pages reviewed in a browser on 19 December 2026: Home, About, People, Programmes, Projects, Careers, Contact, Apply, the Diploma in Social Entrepreneurship page and the flushable sanitary pad project page. The raw HTML of every route, robots.txt, sitemap.xml, a non-existent address, the page head, loaded scripts, fonts and images were inspected with browser tools. The contact form was inspected but not submitted. A second pass the same day covered the Social Innovation Certification and Field Internship pages and all six project pages (FlowSync, shrimp feeder, BioPod, Therbel, RetinoVR, and the Khyora pad and tissue pages). The external flagship programme site, reactfellowship.kumaraguru.in, was not opened; apply section 15 to it. react.kumaraguru.in now redirects to riact.in. A shorter change list of 19 December is superseded by this report.

## 15 Rules for every page, reviewed or not

The findings in section 5 are examples of a small number of repeated faults. Use this section to find and fix the same faults anywhere in the site, including pages, components and strings this report does not name. Fix each fault where it starts (the shared template or component), then check every page that uses it.

### Patterns to search for

| # | Pattern | How to find it | Rule |
| --- | --- | --- | --- |
| P1 | Internal notes on public pages | Search for placeholder, finalise, finalize, TBD, TODO, lorem, “(team”, XXX | Remove. If the section has no final content, hide it |
| P2 | Old name and old addresses | REACT as a word, react.kumaraguru, reactfellowship, react.kct, react.tribe, react-ki, “Centre for RIACT”, “RIACT Centre”, centre used for RIACT | Use section 4. Social handles stay until decided |
| P3 | Admissions shown as open | Apply, Apply Now, “applications are open”, cohort, “intake opens” | Express interest, unless section 4 marks that programme open |
| P4 | “Fellowship” used for programmes | fellow, fellowship, “Fellowship track”, /fellowship/ | Programme, student or participant. Keep “RIACT Fellowship” only for the honour |
| P5 | Copy left over from other projects | Text that does not fit RIACT or that page: “Green Loop Batteries”, “leap forward”, “questions about the product”, “renewable thinking” on a healthcare page | Rewrite for RIACT and that page |
| P6 | Em dashes | — | Comma, full stop or colon. In number ranges inside RIACT’s own copy write “5 to 10” |
| P7 | Figures with no source | A number followed by %, B, billion, million, lakh, crore, °C, kg or “x” | Add a source or test reference beside it, or remove it |
| P8 | Absolute or hype claims | ever, never, zero, eliminates, 100%, world’s, “next generation”, breakthrough, revolutionary, “new category”, “category change”, aerospace-grade, truly, rash-free, waste-free | Show the evidence, or state it as the design aim (“designed to”, “testing under way”) |
| P9 | Sample data shown as live | LIVE, real-time, “patients tracked”, dashboards with specific numbers | Label “Illustrative demo data”, or remove |
| P10 | Counters that render 0 | Count-up animations, initial value 0 in markup | Put the final value in the HTML; animate on top; honour reduced motion |
| P11 | Pages outside the RIACT frame | A route with its own header, footer, title, contact details or copyright line | RIACT header and footer, an “A RIACT venture” band, link back to Projects |
| P12 | Personal contact details | gmail.com, hotmail, yahoo, personal mobile numbers | The one official address; phone numbers per the section 11 decision |
| P13 | Negative framing | “not a”, “not X but Y”, “no X, no Y” slogans | State what it is |
| P14 | American spelling | program, organization, center, color (outside proper names and code) | British: programme, organisation, centre, colour |
| P15 | People named | Any personal name in copy, testimonials, cards or alt text | Only people in section 4 or who have agreed, with the section 4 title; otherwise the role alone |
| P16 | Organisations named | Partner, client, hospital, government and company names | Only partners in section 4. Never KMCH or Aravind Eye Care. Clients only with written agreement |
| P17 | Empty or broken routes | A route whose main area is empty or has no heading | Fix it, or remove it and its links and return a 404 |
| P18 | Health, safety and environmental claims | Body, skin, medical, flushable, biodegradable, compostable, microplastic, safe, non-toxic, emissions | Show test evidence (standard, lab, date) or reword as the aim. Hold back if unsure |
| P19 | Framework terms | “gap types”, lenses, DIF, MMD, CALIBRATE, Infinite Why | Match section 4: three MMD gap types, nine DIF lenses, 18 CALIBRATE questions, frameworks released openly |
| P20 | Page basics | Every route | One h1, a unique title and description, final text in the raw HTML, labelled form fields |

### Searches to run

Run these across the source before and after the rebuild. Each hit needs a fix or a written reason to keep it. `npm run check:standards` runs them for you.

```
placeholder|finali[sz]e|TBD|TODO|lorem|\(team|XXX
\bREACT\b|react\.kumaraguru|reactfellowship|react\.kct|react\.tribe|react-ki|Centre for RIACT|RIACT Centre
Apply Now|applications are open|[Cc]ohort|intake opens
[Ff]ellow
—
[0-9][0-9.,]*\s?(%|B\b|billion|million|lakh|crore|°C|kg|x\b)
\b(ever|never|zero|eliminates|world's|next generation|breakthrough|revolutionary|aerospace|truly|rash-free|waste-free)\b
LIVE|real-time|tracked
@gmail\.com|@yahoo|@hotmail
\b[Pp]rogram\b|organization|\bcenter\b
Green Loop|leap forward|renewable thinking
```

### Decision rules for cases this report does not cover

1. A fact that is not in section 4 and has no confirmed source becomes a visible TEAM TO SUPPLY gap. Never fill it with a likely value.
2. A claim about health, safety, the environment or performance needs a test or a published source beside it. Without one, state it as the aim, or leave it out.
3. If you cannot tell whether text is internal, treat it as internal and hide it.
4. A page with no confirmed content stays out of the navigation and the sitemap until it has some. An empty page is better hidden than filled.
5. When this report and the current site disagree, follow the report. When a written instruction from Brathikan disagrees with the report, follow the instruction and note it.
6. Never remove a project, person or partner silently. List every removal in your summary with the reason.
7. When one page shows a fault, assume every page built from the same component has it, and check them all.
8. Keep the voice: short, plain, declarative sentences in British English. Make the smallest change that fixes the fault.

## Page quality register

Every new or rebuilt page gets a row here, checked against the section 12 launch checklist. A page is **Ready** only when every applicable item passes. Update the row whenever the page changes. Sitewide items (pre-rendering, robots.txt, sitemap, 404, fonts, bundle size, old-domain tags in `index.html`) are tracked under **Sitewide** until fixed for every page.

| Page | Route | Source | Passes | Open items | Status |
| --- | --- | --- | --- | --- | --- |
| Research atlas | /research | `frontend/src/pages/Research.jsx`; data `frontend/src/data/researchAtlas.json`, imported from the RIACT Research Atlas artifact (December 2026 research versions) | Figures are computed from the data and match section 4 (5 themes, 28 agendas, 404 statements, 574 references); one h1; unique title and 157-character description through `usePageMeta`; Open Graph and Twitter tags on riact.in; searchable list of all 404 statements with a visible label and theme filters, each linking to its explanation; research standard (“How we research”) in full; full Kumaraguru ecosystem map with sources; each theme card opens to its agendas with “Lead researcher, to be named” beside the Founding Head; no residential area named or ranked; no admissions language; 360-pixel phone, 1024 and desktop checked, no sideways scroll; keyboard-only pass with visible focus | Publications sub-page stays out of the navigation until it has content (decision rule 4). `check:standards` hits kept with reason: “cohort”, “zero liquid discharge” and “real-time” are research terms inside statement questions; figures in agenda abstracts carry numbered references shown in full on the agenda page | Ready; design matches the approved mock-up (19 December 2026) |
| Research agendas (28) | /research/W-WH and so on | `frontend/src/pages/ResearchAgenda.jsx`; one document per agenda in `frontend/src/data/research-agendas/`, loaded only when opened | Imported documents checked on import: plain headings, paragraphs, lists, tables and external links only (no scripts, frames, styles or event handlers); no em dashes, old name or personal emails; all 404 statements have a link target and the linked statement is highlighted; one h1 per agenda; per-agenda title and description; lead line with Founding Head title from section 4 (the source said “Head, RIACT”); related Kumaraguru units; tables scroll sideways on a 360-pixel phone; unknown codes show “Agenda not found” | Unknown codes return status 200 until the sitewide 404 is built | Ready |
| Home | / | `components/Landing Components/HomeLanding.jsx` | Eyebrow “RIACT · Kumaraguru Institutions, Coimbatore”; RIACT never called a centre; partner copy states what partners are; YOUNGO “featured in” only, UNFCCC badge removed; testimonial dashes and compass emoji removed; frameworks no longer called proprietary; flagship card links on riact.in; unique title and description | Figures row and research section (Phase 2; projects count awaits confirmation); other recognitions await confirmed years and links; testimonial names need agreement (P15) | Corrected |
| About | /about | `pages/About.jsx`, `components/AboutCom/RotatingText.jsx`, `MissionVideo.jsx` | Founding Head title and name per section 4; five words Research, Institute, Applied, Collaborative, Transformation; frameworks published openly; MMD per section 4; positive framing; “designed only when”; rotating hero word read as one word by screen readers, stops under reduced motion, “Fellows” removed; founder note uses “students” | Infinite Why Method card (TEAM TO SUPPLY the description); three arms in the navigation (Phase 2) | Corrected |
| Programmes | /programmes | `pages/Programmes.jsx` | MSW first, open for Express Interest; Express interest replaces Apply; no external reactfellowship link; three MMD gap types; selection by problem area; “programme” and “students” throughout | MSW details beyond section 4 (TEAM TO SUPPLY); application windows shown are today’s copy, confirm or remove | Corrected |
| Programme pages | /programmes/&lt;slug&gt; (old /fellowship/&lt;slug&gt; redirect) | `pages/FellowshipTrackPage.jsx`, `data/fellowshipTracks.js` | Internal notes removed; unconfirmed milestone dates hidden; “RIACT programme” eyebrow; Express interest, Talk to us and sibling links; placeholder tracks (Young Builders, Founders Track) hidden as drafts, not deleted | Milestone dates show once confirmed (`datesConfirmed: true`); Book a Call replaced by Talk to us until someone answers calls | Corrected |
| Express interest | /apply | `pages/ExpressInterest.jsx` | Every programme with its real status, MSW first; Field Internship rolling intake as today | Where MSW interest should go (now the Contact page, TEAM TO SUPPLY a form or address); old `FellowshipApplyPage.jsx` kept unrouted | Corrected |
| Journey pages | /programmes/*-journey | `pages/Journey.jsx`, `pages/SocialInnovationJourney.jsx` | No proprietary claims or reactfellowship link; MMD per section 4; students and programme throughout; Express interest | “Civic Fellow” phase designation is a naming decision; “Patents Act” kept, it describes a patent-filing course item | Corrected |
| Projects | /projects | `pages/Projects.jsx` | One h1; live count computed from projects with a page; “In development” label | Project sub-sites (P7 to P11, P18) are Phase 3 | Corrected |
| People | /people | `pages/People.jsx` | Founding Head first in Core Team; section 4 titles; tabs render content | Shankar Vanavarayar label (decision); names beyond section 4 need agreement (P15) | Corrected |
| Careers | /work | `pages/Work.jsx`, `components/WorkCom/InterestInfo.jsx` | One h1; “0 to 2 years’ experience”; Bachelor’s; “for RIACT”; Open until filled on every role; job buttons read Apply for this role | Overlapping roles and title-seniority mismatches need the team to choose | Partly corrected |
| Contact | /contact | `pages/ContactUs.jsx`, `components/ContactExtras.jsx` | RIACT topics; visible labels and required markers; on-page confirmation and error; spam trap; Founding Head; map title and address text | One public email and personal mobile numbers (decisions); who reads the Google Apps Script form, and the form cannot detect delivery failures (no-cors) | Corrected |
| Footer | all | `components/Footer.jsx` | @riact.tribe; Research link; copyright spacing; Programmes | Privacy policy and accessibility statement (TEAM TO SUPPLY); LinkedIn react-ki (decision) | Partly corrected |
| Sitewide | all | `frontend/index.html`, `public/robots.txt`, `public/sitemap.xml`, navigation | Default title, description, Open Graph and schema.org on riact.in (ResearchOrganization with parent organisation); Green Loop comment removed; real robots.txt and sitemap (confirmed pages only); navigation reads Programmes and Express interest; menu button and logo labelled | Pre-render routes (section 8); 404 status for unknown addresses; nine font families; bundle size; old-domain redirects are set at the domain level | Not ready |

## Log of instructions from Brathikan

Written instructions that update or override this report (decision rule 5). Newest first.

| Date | Instruction | Applied |
| --- | --- | --- |
| 2026-12-19 | Apply the corrections in this report | Phase 1 done: section 5 copy and fact fixes on every existing page, plus quick technical fixes; see the page quality register. Phase 2 (new pages and structure) and Phase 3 (project sub-sites, pre-rendering, fonts, bundle) to follow |
| 2026-12-19 | Take the problem statements from the Research Atlas artifact (claude.ai/artifact/KGnCoU4f4wQE1nv4LyQ5RB) | All 404 statements, 28 agenda documents, the research standard and the ecosystem map imported; /research search and /research/&lt;code&gt; agenda pages |
| 2026-12-19 | Research page design: follow the supplied mock-up | Applied, keeping links only to content that exists |
| 2026-12-19 | Add the Research Atlas content as “Research” in the navigation bar, kept to these standards | New /research page after About in desktop and mobile navigation; register row above |
| 2026-12-19 | Social handles: rename @react.tribe to @riact.tribe (decides the section 11 item for Instagram; LinkedIn react-ki still open) | Footer, Contact, Explore social embed, quiz page |
| 2026-12-19 | Dr D Saravanan's People card reads “Director (former Principal, KCT)” | People page |
| 2026-12-19 | Brathikan's title is “Founding Head, RIACT” | About founder quote, People card |
