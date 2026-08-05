import React, { useEffect, useRef } from 'react';
import './Kclas.css';

export default function Kclas() {
  const warpRef = useRef(null);
  const weftRef = useRef(null);
  const nodesRef = useRef(null);

  useEffect(() => {
    // Weave Animation
    if (warpRef.current && weftRef.current && nodesRef.current) {
      const w = 1200, h = 600, gap = 48;
      let warpPaths = '', weftPaths = '', dots = '';

      for (let x = -gap; x <= w + gap; x += gap) { warpPaths += `M${x} 0 L${x} ${h} `; }
      for (let y = 0; y <= h; y += gap * 1.4) { weftPaths += `M0 ${y} L${w} ${y} `; }

      warpRef.current.setAttribute('d', warpPaths);
      weftRef.current.setAttribute('d', weftPaths);

      for (let x = 0; x <= w; x += gap) {
        for (let y = 0; y <= h; y += gap * 1.4) {
          if (Math.random() > 0.88) {
            dots += `<circle cx="${x}" cy="${y}" r="2.4" opacity="0.5"/>`;
          }
        }
      }
      nodesRef.current.innerHTML = dots;
    }
  }, []);

  return (
    <div className="kl-page">
      <header className="kl-header">
        <nav className="kl-nav">
          <div className="logo">IDEA<span>THON</span></div>
          <div className="nav-links">
            <a href="#clusters">Clusters</a>
            <a href="#flow">Format</a>
            <a href="#prizes">Prizes</a>
            <a href="#organizers">Organizers</a>
          </div>
          <a href="/ideathon/kclas/apply" className="btn btn-ghost" style={{ padding: "10px 18px" }}>Apply</a>
          <button className="mobile-toggle" aria-label="Menu">☰</button>
        </nav>
      </header>

      <section className="hero">
        <svg className="hero-weave" viewBox="0 0 1200 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fade-kl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9A441" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6E4B6E" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <g id="warp-kl" ref={warpRef} stroke="url(#fade-kl)" strokeWidth="1.2" fill="none"></g>
          <g id="weft-kl" ref={weftRef} stroke="url(#fade-kl)" strokeWidth="1.2" fill="none"></g>
          <g id="nodes-kl" ref={nodesRef} fill="#D9A441"></g>
        </svg>
        <div className="wrap hero-inner">
          <div className="eyebrow">Center for REACT &ndash; Social Innovation Cell presents</div>
          <h1>Turn your ideas<br /><em>into impact</em></h1>
          <p className="sub">A five-day ideathon for I and II year students across all four clusters of KCLAS &mdash; Commerce, Science, Arts and Data Science. Real social problems. Real mentors. A portfolio that outlasts the week.</p>
          <div className="hero-ctas">
            <a href="#apply" className="btn btn-primary">Apply to Compete</a>
            <a href="#flow" className="btn btn-ghost">See the Format</a>
          </div>
        </div>
      </section>

      <div className="stat-strip">
        <div className="wrap">
          <div className="stat"><div className="num">5 DAYS</div><div className="lbl">10 &ndash; 14 Aug 2026</div></div>
          <div className="stat"><div className="num">15&ndash;20</div><div className="lbl">Teams</div></div>
          <div className="stat"><div className="num">60&ndash;100</div><div className="lbl">Students</div></div>
          <div className="stat"><div className="num">TEAMS OF 6</div><div className="lbl">Max Squad Size</div></div>
        </div>
      </div>

      <section className="why">
        <div className="wrap why-grid">
          <div className="why-copy">
            <div className="eyebrow">Why this, why now</div>
            <h2 style={{ color: "var(--indigo)", fontSize: "clamp(28px,4vw,40px)", marginBottom: "20px" }}>What is REACT?</h2>
            <p>REACT is Kumaraguru Institutions' Social Innovation Cell. We help students turn real, hands-on projects into credentials that stand out &mdash; working on real social-impact problems instead of textbook case studies, mentored by real-world practitioners and subject matter experts from inside and outside the Kumaraguru ecosystem.</p>
            <p>An ideathon is a high-energy, five-day sprint where student teams identify a real social problem, design a solution, build a working prototype, and pitch it to a judging panel &mdash; think hackathon, but for ideas that create social change. Already active at KCT, REACT is now expanding to KCLAS for the very first time.</p>
            <div className="thread-divider"></div>
            <p style={{ fontSize: "15px", color: "rgba(32,29,26,0.6)" }}>Open exclusively to I and II year students across all four clusters of KCLAS.</p>
          </div>
          <div className="why-list">
            <div className="why-item"><div className="tag">Eligibility</div><p>I and II year KCLAS students &mdash; Commerce, Science, Arts and Data Science.</p></div>
            <div className="why-item"><div className="tag">Format</div><p>Five days on campus, with mentor check-ins built into every day and a live final pitch.</p></div>
            <div className="why-item"><div className="tag">Backing</div><p>Run by the Center for REACT &ndash; Social Innovation Cell, in association with KCLAS.</p></div>
          </div>
        </div>
      </section>

      <section className="tracks" id="clusters">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Who can join</div>
            <h2>Four clusters, one ideathon</h2>
          </div>
          <ul className="kl-join-list">
            <li>I &amp; II-year KCLAS students &mdash; of the four clusters of KCLAS (i.e., Commerce, Science, Arts &amp; Data Science)</li>
            <li>Teams of max 6 students (individual participation is also permitted)</li>
            <li>Form your own team, we encourage cross-discipline mixing (i.e., Atleast one representative from each cluster)</li>
            <li>No prior &ldquo;innovation&rdquo; experience needed &mdash; just curiosity and commitment</li>
          </ul>
        </div>
      </section>

      <section className="flow" id="flow">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">How it runs</div>
            <h2>Your 5-day journey</h2>
            <p>Every day runs 8:30 AM &ndash; 4:30 PM with mentor check-ins built into the schedule.</p>
          </div>
          <div className="flow-list">
            <div className="flow-item"><div className="fnum">01</div><div><h4>Applications Close</h4><p>Form your team, mix your clusters, and get your application in.</p><span className="fdate">Before slots fill &mdash; sign-ups open this week</span></div></div>
            <div className="flow-item"><div className="fnum">02</div><div><h4>Day 1 &ndash; Orient &amp; Ignite</h4><p>Get oriented to REACT's way of working and meet your mentors.</p><span className="fdate">10 August</span></div></div>
            <div className="flow-item"><div className="fnum">03</div><div><h4>Day 2 &ndash; Empathize &amp; Define</h4><p>Ground your idea in real stakeholder research, not guesswork.</p><span className="fdate">11 August</span></div></div>
            <div className="flow-item"><div className="fnum">04</div><div><h4>Day 3 &ndash; Ideate &amp; Design</h4><p>Turn the validated problem into a solution worth building.</p><span className="fdate">12 August</span></div></div>
            <div className="flow-item"><div className="fnum">05</div><div><h4>Day 4 &ndash; Build &amp; Package</h4><p>Build your prototype and package it into a polished pitch.</p><span className="fdate">13 August</span></div></div>
            <div className="flow-item"><div className="fnum">06</div><div><h4>Day 5 &ndash; Pitch &amp; Celebrate</h4><p>Present live to the judging panel and take questions.</p><span className="fdate">14 August</span></div></div>
          </div>
        </div>
      </section>

      <section className="perks" id="outcomes">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What you'll walk away with</div>
            <h2 style={{ color: "var(--indigo)" }}>Four things, by Day 5</h2>
          </div>
          <div className="perks-grid">
            <div className="perk"><span className="num">01</span><h4>A Validated Problem Statement</h4><p>Backed by real stakeholder research, not guesswork.</p></div>
            <div className="perk"><span className="num">02</span><h4>A Working Prototype</h4><p>A tangible model, plan, or proof-of-concept for your idea.</p></div>
            <div className="perk"><span className="num">03</span><h4>A Polished Pitch Deck</h4><p>Presentation-ready, refined with mentor feedback across the week.</p></div>
            <div className="perk"><span className="num">04</span><h4>A REACT Portfolio Document</h4><p>The single artifact you'll cite in every future PG or job application.</p></div>
          </div>
        </div>
      </section>

      <section className="perks" id="prizes">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Prizes &amp; recognition</div>
            <h2 style={{ color: "var(--indigo)" }}>Worth the podium</h2>
          </div>
          <div className="perks-grid kl-prize-grid">
            <div className="perk"><span className="num">2nd Place</span><h4>Trophy + Voucher</h4></div>
            <div className="perk kl-prize-first"><span className="num">1st Place</span><h4>Trophy + Cash Prize</h4></div>
            <div className="perk"><span className="num">3rd Place</span><h4>Trophy + Voucher</h4></div>
          </div>
          <p className="kl-prize-note">Certificates of participation for every student &mdash; plus a special mention for Most Innovative Idea.</p>
        </div>
      </section>

      <section className="orgs" id="organizers">
        <div className="wrap">
          <div className="eyebrow">In association with</div>
          <div className="org-row">
            <div className="org-pill">REACT</div>
            <div className="org-pill">KCLAS</div>
          </div>
        </div>
      </section>

      <section className="final-cta" id="apply">
        <div className="wrap">
          <h2>Mark your<br />calendar</h2>
          <p>10 &ndash; 14 August 2026, 8:30 AM &ndash; 4:30 PM, daily on campus. Team sign-up sheets go out this week &mdash; grab your spot before slots fill.</p>
          <a href="/ideathon/kclas/apply" className="btn btn-ghost" style={{ background: "#fff", color: "var(--kumkum)", borderColor: "#fff" }}>Go to Application Form</a>
          <div className="deadline">Open to I &amp; II year KCLAS students &mdash; Commerce, Science, Arts &amp; Data Science</div>
        </div>
      </section>

      <footer className="kl-footer">
        <div className="wrap footer-row">
          <div className="logo">IDEA<span style={{ color: "var(--turmeric)" }}>THON</span></div>
          <div className="footer-meta">
            <span>Venue: TBA</span>
            <span>10&ndash;14 August 2026, 8:30 AM &ndash; 4:30 PM</span>
            <span style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: "16px", fontWeight: 700, color: "var(--turmeric)", letterSpacing: "0.02em" }}>
              <a href="tel:+919976450087" style={{ color: "inherit", textDecoration: "none" }}>&#128222; 91235 60342</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
