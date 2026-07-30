import React, { useEffect, useRef } from 'react';
import './MechanicalSystems.css';

export default function MechanicalSystems() {
  const warpRef = useRef(null);
  const weftRef = useRef(null);
  const nodesRef = useRef(null);
  const trackRefs = useRef([]);

  useEffect(() => {
    // 1. Weave Animation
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

    // 2. Observer for track cards
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });

    trackRefs.current.forEach(c => c && io.observe(c));

    return () => io.disconnect();
  }, []);

  return (
    <div className="ms-page">
      <header className="ms-header">
        <nav className="ms-nav">
          <div className="ms-logo">IDEA<span>THON</span></div>
          <div className="ms-nav-links">
            <a href="#tracks">Tracks</a>
            <a href="#flow">Format</a>
            <a href="#perks">Why Join</a>
            <a href="#organizers">Organizers</a>
          </div>
          <a href="/ideathon/mechanical-systems/apply" className="ms-btn ms-btn-ghost" style={{ padding: "10px 18px" }}>Apply</a>
          <button className="ms-mobile-toggle" aria-label="Menu">☰</button>
        </nav>
      </header>

      <section className="ms-hero">
        <svg className="ms-hero-weave" viewBox="0 0 1200 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fade-ms" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9A441" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3E6B8C" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <g id="warp-ms" ref={warpRef} stroke="url(#fade-ms)" strokeWidth="1.2" fill="none"></g>
          <g id="weft-ms" ref={weftRef} stroke="url(#fade-ms)" strokeWidth="1.2" fill="none"></g>
          <g id="nodes-ms" ref={nodesRef} fill="#D9A441"></g>
        </svg>
        <div className="ms-wrap ms-hero-inner">
          <div className="ms-eyebrow">REACT × Idea Lab present</div>
          <h1>Solve what<br />only you <em>see</em></h1>
          <p className="ms-sub">A five-day product development ideathon for 2nd and 3rd year UG students of Mechanical and Mechatronics at KCT. Four tracks. Real mentors. And a path that doesn't end when the pitching does.</p>
          <div className="ms-hero-ctas">
            <a href="#apply" className="ms-btn ms-btn-primary">Apply to Compete</a>
            <a href="#tracks" className="ms-btn ms-btn-ghost">Explore the Tracks</a>
          </div>
        </div>
      </section>

      <div className="ms-stat-strip">
        <div className="ms-wrap">
          <div className="ms-stat"><div className="ms-num">5 DAYS</div><div className="ms-lbl">Dates to be announced</div></div>
          <div className="ms-stat"><div className="ms-num">TEAMS OF 4</div><div className="ms-lbl">Squad Size</div></div>
          <div className="ms-stat"><div className="ms-num">&#8377;10,000</div><div className="ms-lbl">Prize Money</div></div>
          <div className="ms-stat"><div className="ms-num">4</div><div className="ms-lbl">Tracks</div></div>
        </div>
      </div>

      <section className="ms-why">
        <div className="ms-wrap ms-why-grid">
          <div className="ms-why-copy">
            <div className="ms-eyebrow">Why this, why now</div>
            <h2 style={{ color: "var(--indigo)", fontSize: "clamp(28px,4vw,40px)", marginBottom: "20px" }}>Some problems only you can see</h2>
            <p>A mechanical engineer notices where a machine loses efficiency that no spec sheet accounts for. A mechatronics student sees the exact point where mechanics and control fail to talk to each other. Nobody else in the room sees it quite the way you do &mdash; that's the whole point of studying what you study.</p>
            <p>This ideathon exists to turn that eye into a product. It follows REACT's own way of working: go into the field, find the real problem behind the obvious one, and build something that actually solves it &mdash; not a slide deck, a working idea with a future.</p>
            <div className="ms-thread-divider"></div>
            <p style={{ fontSize: "15px", color: "rgba(32,29,26,0.6)" }}>Open exclusively to 2nd and 3rd year UG students of Mechanical and Mechatronics at KCT.</p>
          </div>
          <div className="ms-why-list">
            <div className="ms-why-item"><div className="ms-tag">Eligibility</div><p>2nd and 3rd year UG students of Mechanical and Mechatronics, KCT only.</p></div>
            <div className="ms-why-item"><div className="ms-tag">Format</div><p>Five days on campus, 8:30 AM &ndash; 4:30 PM, with mentoring rounds and a live final pitch.</p></div>
            <div className="ms-why-item"><div className="ms-tag">Backing</div><p>Run in association with REACT and the Idea Lab.</p></div>
          </div>
        </div>
      </section>

      <section className="ms-tracks" id="tracks">
        <div className="ms-wrap">
          <div className="ms-section-head">
            <div className="ms-eyebrow">Pick your track</div>
            <h2>Four tracks, one build</h2>
            <p>Each track is a system that's overdue for a rethink. Bring the engineering skillset you already have.</p>
          </div>
          <div className="ms-track-grid">
            <div className="ms-track-card" ref={el => trackRefs.current[0] = el} style={{ borderTop: "3px solid var(--thread-blue)" }}>
              <div className="ms-swatch" style={{ background: "var(--thread-blue)" }}></div>
              <h3>Robotics &amp; Automation</h3>
              <p>Machines that move, decide and adapt on their own, in environments that don't wait for instructions.</p>
            </div>
            <div className="ms-track-card" ref={el => trackRefs.current[1] = el} style={{ borderTop: "3px solid var(--kumkum)" }}>
              <div className="ms-swatch" style={{ background: "var(--kumkum)" }}></div>
              <h3>Smart Manufacturing</h3>
              <p>Production lines that sense, adjust and improve themselves, stitched together by the engineers who run them.</p>
            </div>
            <div className="ms-track-card" ref={el => trackRefs.current[2] = el} style={{ borderTop: "3px solid var(--thread-green)" }}>
              <div className="ms-swatch" style={{ background: "var(--thread-green)" }}></div>
              <h3>Renewable Energy Systems</h3>
              <p>Power that doesn't cost the planet to make &mdash; generation, storage and distribution rebuilt for what's next.</p>
            </div>
            <div className="ms-track-card" ref={el => trackRefs.current[3] = el} style={{ borderTop: "3px solid var(--turmeric)" }}>
              <div className="ms-swatch" style={{ background: "var(--turmeric)" }}></div>
              <h3>Automotive &amp; Mobility Systems</h3>
              <p>Vehicles and mobility infrastructure engineered for what the road actually needs next.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-flow" id="flow">
        <div className="ms-wrap">
          <div className="ms-section-head">
            <div className="ms-eyebrow">How it runs</div>
            <h2>From sign-up to stage</h2>
            <p>A tight, mentored format built to take an idea from a rough sketch to a pitch a panel will remember.</p>
          </div>
          <div className="ms-flow-list">
            <div className="ms-flow-item"><div className="ms-fnum">01</div><div><h4>Applications Close</h4><p>Form your team, pick your track, and get your application in.</p><span className="ms-fdate">Deadline to be announced</span></div></div>
            <div className="ms-flow-item"><div className="ms-fnum">02</div><div><h4>Day 1 &ndash; Kickoff &amp; Briefing</h4><p>Meet your mentors and get the problem statements for your track.</p><span className="ms-fdate">8:30 AM &ndash; 4:30 PM</span></div></div>
            <div className="ms-flow-item"><div className="ms-fnum">03</div><div><h4>Days 2&ndash;4 &ndash; Build</h4><p>Prototype, test and refine your idea on campus, mentored throughout.</p><span className="ms-fdate">8:30 AM &ndash; 4:30 PM daily</span></div></div>
            <div className="ms-flow-item"><div className="ms-fnum">04</div><div><h4>Day 5 &ndash; Final Pitch</h4><p>Present live to the judging panel and take questions.</p><span className="ms-fdate">8:30 AM &ndash; 4:30 PM</span></div></div>
            <div className="ms-flow-item"><div className="ms-fnum">05</div><div><h4>Results &amp; Prizes</h4><p>Winning teams announced across all four tracks.</p></div></div>
            <div className="ms-flow-item"><div className="ms-fnum">06</div><div><h4>The Path Forward</h4><p>Selected teams move on to product development with REACT.</p></div></div>
          </div>
        </div>
      </section>

      <section className="ms-perks" id="perks">
        <div className="ms-wrap">
          <div className="ms-section-head">
            <div className="ms-eyebrow">What you walk away with</div>
            <h2 style={{ color: "var(--indigo)" }}>Worth more than a certificate</h2>
          </div>
          <div className="ms-perks-grid">
            <div className="ms-perk"><span className="ms-num">01</span><h4>Prize Money</h4><p>&#8377;10,000 for the winning team.</p></div>
            <div className="ms-perk"><span className="ms-num">02</span><h4>Industrial Visits</h4><p>See how the systems you're building on already run at scale.</p></div>
            <div className="ms-perk"><span className="ms-num">03</span><h4>Mentorship</h4><p>Direct time with engineering and product development practitioners across all five days.</p></div>
            <div className="ms-perk"><span className="ms-num">04</span><h4>Visibility</h4><p>Your pitch in front of faculty, industry partners and your department.</p></div>
          </div>
        </div>
      </section>

      <section className="ms-flow" id="beyond" style={{ background: "var(--indigo-deep)" }}>
        <div className="ms-wrap">
          <div className="ms-section-head">
            <div className="ms-eyebrow">For teams who go further</div>
            <h2>The prize is the start, not the finish</h2>
            <p>Selected teams don't have to stop at results day. If your idea has legs, REACT is where it keeps walking.</p>
          </div>
          <div className="ms-perks-grid ms-beyond-grid">
            <div className="ms-perk ms-beyond-perk">
              <span className="ms-num ms-beyond-num">01</span>
              <h4>Product Development with REACT</h4>
              <p>Take your prototype further with hands-on support to turn it into a real product.</p>
            </div>
            <div className="ms-perk ms-beyond-perk">
              <span className="ms-num ms-beyond-num">02</span>
              <h4>Specialised Technical Mentorship</h4>
              <p>Focused, one-on-one guidance on the tech development your idea specifically needs.</p>
            </div>
            <div className="ms-perk ms-beyond-perk">
              <span className="ms-num ms-beyond-num">03</span>
              <h4>International Competitions</h4>
              <p>Selected teams are taken to compete on an international stage.</p>
            </div>
            <div className="ms-perk ms-beyond-perk">
              <span className="ms-num ms-beyond-num">04</span>
              <h4>A Venture of Your Own</h4>
              <p>Encouraged and supported to build your idea into your own start-up, with a full support system behind you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-orgs" id="organizers">
        <div className="ms-wrap">
          <div className="ms-eyebrow">In association with</div>
          <div className="ms-org-row">
            <div className="ms-org-pill">REACT</div>
            <div className="ms-org-pill">Idea Lab</div>
          </div>
        </div>
      </section>

      <section className="ms-final-cta" id="apply">
        <div className="ms-wrap">
          <h2>Ready to build<br />what only you see?</h2>
          <p>Bring your team, pick your track, and see where it goes. Open only to Mechanical and Mechatronics UG 2nd &amp; 3rd years at KCT.</p>
          <a href="/ideathon/mechanical-systems/apply" className="ms-btn ms-btn-ghost" style={{ background: "#fff", color: "var(--kumkum)", borderColor: "#fff" }}>Go to Application Form</a>
          <div className="ms-deadline">Dates and deadline to be announced</div>
        </div>
      </section>

      <footer className="ms-footer">
        <div className="ms-wrap ms-footer-row">
          <div className="ms-logo">IDEA<span style={{ color: "var(--turmeric)" }}>THON</span></div>
          <div className="ms-footer-meta">
            <span>Venue: TBA</span>
            <span>Dates: TBA</span>
            <span style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: "16px", fontWeight: 700, color: "var(--turmeric)", letterSpacing: "0.02em" }}>
              <a href="tel:+919976450087" style={{ color: "inherit", textDecoration: "none" }}>&#128222; 99764 50087</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}