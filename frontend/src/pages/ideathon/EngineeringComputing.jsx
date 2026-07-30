import React, { useEffect, useRef } from 'react';
import './EngineeringComputing.css';

export default function EngineeringComputing() {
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
    <div className="ec-page">
      <header className="ec-header">
        <nav className="ec-nav">
          <div className="logo">IDEA<span>THON</span></div>
          <div className="nav-links">
            <a href="#tracks">Tracks</a>
            <a href="#flow">Format</a>
            <a href="#perks">Why Join</a>
            <a href="#organizers">Organizers</a>
          </div>
          <a href="/ideathon/engineering-computing/apply" className="btn btn-ghost" style={{ padding: "10px 18px" }}>Apply</a>
          <button className="mobile-toggle" aria-label="Menu">☰</button>
        </nav>
      </header>

      <section className="hero">
        <svg className="hero-weave" viewBox="0 0 1200 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fade-ec" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9A441" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3E6B8C" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <g id="warp-ec" ref={warpRef} stroke="url(#fade-ec)" strokeWidth="1.2" fill="none"></g>
          <g id="weft-ec" ref={weftRef} stroke="url(#fade-ec)" strokeWidth="1.2" fill="none"></g>
          <g id="nodes-ec" ref={nodesRef} fill="#D9A441"></g>
        </svg>
        <div className="wrap hero-inner">
          <div className="eyebrow">REACT × Idea Lab present</div>
          <h1>Solve what<br />only you <em>see</em></h1>
          <p className="sub">A five-day product development ideathon for 2nd and 3rd year UG students of EEE, ECE, E&amp;I, CSC, IT and AI&amp;DS at KCT. Four tracks. Real mentors. And a path that doesn't end when the pitching does.</p>
          <div className="hero-ctas">
            <a href="#apply" className="btn btn-primary">Apply to Compete</a>
            <a href="#tracks" className="btn btn-ghost">Explore the Tracks</a>
          </div>
        </div>
      </section>

      <div className="stat-strip">
        <div className="wrap">
          <div className="stat"><div className="num">5 DAYS</div><div className="lbl">Dates to be announced</div></div>
          <div className="stat"><div className="num">TEAMS OF 4</div><div className="lbl">Squad Size</div></div>
          <div className="stat"><div className="num">&#8377;10,000</div><div className="lbl">Prize Money</div></div>
          <div className="stat"><div className="num">4</div><div className="lbl">Tracks</div></div>
        </div>
      </div>

      <section className="why">
        <div className="wrap why-grid">
          <div className="why-copy">
            <div className="eyebrow">Why this, why now</div>
            <h2 style={{ color: "var(--indigo)", fontSize: "clamp(28px,4vw,40px)", marginBottom: "20px" }}>Some problems only you can see</h2>
            <p>A robotics engineer notices where a machine hesitates. A power systems student sees where a grid wastes what it generates. A CSC or IT student spots the gap between what a system does and what people actually need it to do. Nobody else in the room sees it quite the way you do &mdash; that's the whole point of studying what you study.</p>
            <p>This ideathon exists to turn that eye into a product. It follows REACT's own way of working: go into the field, find the real problem behind the obvious one, and build something that actually solves it &mdash; not a slide deck, a working idea with a future.</p>
            <div className="thread-divider"></div>
            <p style={{ fontSize: "15px", color: "rgba(32,29,26,0.6)" }}>Open exclusively to 2nd and 3rd year UG students of EEE, ECE, E&amp;I, CSC, IT and AI&amp;DS at KCT.</p>
          </div>
          <div className="why-list">
            <div className="why-item"><div className="tag">Eligibility</div><p>2nd and 3rd year UG students of EEE, ECE, E&amp;I, CSC, IT and AI&amp;DS, KCT only.</p></div>
            <div className="why-item"><div className="tag">Format</div><p>Five days on campus, 8:30 AM &ndash; 4:30 PM, with mentoring rounds and a live final pitch.</p></div>
            <div className="why-item"><div class="tag">Backing</div><p>Run in association with REACT and the Idea Lab.</p></div>
          </div>
        </div>
      </section>

      <section className="tracks" id="tracks">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Pick your track</div>
            <h2>Four tracks, one build</h2>
            <p>Each track is a system that's overdue for a rethink. Bring the engineering skillset you already have.</p>
          </div>
          <div className="track-grid">
            <div className="track-card" ref={el => trackRefs.current[0] = el} style={{ borderTop: "3px solid var(--thread-blue)" }}>
              <div className="swatch" style={{ background: "var(--thread-blue)" }}></div>
              <h3>Robotics &amp; Autonomous Systems</h3>
              <p>Machines that move, decide and adapt on their own, in environments that don't wait for instructions.</p>
            </div>
            <div className="track-card" ref={el => trackRefs.current[1] = el} style={{ borderTop: "3px solid var(--thread-green)" }}>
              <div className="swatch" style={{ background: "var(--thread-green)" }}></div>
              <h3>Renewable Energy Systems</h3>
              <p>Power that doesn't cost the planet to make &mdash; generation, storage and distribution rebuilt for what's next.</p>
            </div>
            <div className="track-card" ref={el => trackRefs.current[2] = el} style={{ borderTop: "3px solid var(--kumkum)" }}>
              <div className="swatch" style={{ background: "var(--kumkum)" }}></div>
              <h3>Smart Healthcare</h3>
              <p>Care that responds before the emergency does &mdash; devices, monitoring and systems built around the patient.</p>
            </div>
            <div className="track-card" ref={el => trackRefs.current[3] = el} style={{ borderTop: "3px solid var(--turmeric)" }}>
              <div className="swatch" style={{ background: "var(--turmeric)" }}></div>
              <h3>Smart Cities</h3>
              <p>Infrastructure built to think, not just stand &mdash; traffic, utilities and public systems that respond in real time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flow" id="flow">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">How it runs</div>
            <h2>From sign-up to stage</h2>
            <p>A tight, mentored format built to take an idea from a rough sketch to a pitch a panel will remember.</p>
          </div>
          <div className="flow-list">
            <div className="flow-item"><div className="fnum">01</div><div><h4>Applications Close</h4><p>Form your team, pick your track, and get your application in.</p><span className="fdate">Deadline to be announced</span></div></div>
            <div className="flow-item"><div className="fnum">02</div><div><h4>Day 1 &ndash; Kickoff &amp; Briefing</h4><p>Meet your mentors and get the problem statements for your track.</p><span className="fdate">8:30 AM &ndash; 4:30 PM</span></div></div>
            <div className="flow-item"><div className="fnum">03</div><div><h4>Days 2&ndash;4 &ndash; Build</h4><p>Prototype, test and refine your idea on campus, mentored throughout.</p><span className="fdate">8:30 AM &ndash; 4:30 PM daily</span></div></div>
            <div className="flow-item"><div className="fnum">04</div><div><h4>Day 5 &ndash; Final Pitch</h4><p>Present live to the judging panel and take questions.</p><span className="fdate">8:30 AM &ndash; 4:30 PM</span></div></div>
            <div className="flow-item"><div className="fnum">05</div><div><h4>Results &amp; Prizes</h4><p>Winning teams announced across all four tracks.</p></div></div>
            <div className="flow-item"><div className="fnum">06</div><div><h4>The Path Forward</h4><p>Selected teams move on to product development with REACT.</p></div></div>
          </div>
        </div>
      </section>

      <section className="perks" id="perks">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What you walk away with</div>
            <h2 style={{ color: "var(--indigo)" }}>Worth more than a certificate</h2>
          </div>
          <div className="perks-grid">
            <div className="perk"><span className="num">01</span><h4>Prize Money</h4><p>&#8377;10,000 for the winning team.</p></div>
            <div className="perk"><span className="num">02</span><h4>Industrial Visits</h4><p>See how the systems you're building on already run at scale.</p></div>
            <div className="perk"><span className="num">03</span><h4>Mentorship</h4><p>Direct time with engineering and product development practitioners across all five days.</p></div>
            <div className="perk"><span className="num">04</span><h4>Visibility</h4><p>Your pitch in front of faculty, industry partners and your department.</p></div>
          </div>
        </div>
      </section>

      <section className="flow" id="beyond" style={{ background: "var(--indigo-deep)" }}>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">For teams who go further</div>
            <h2>The prize is the start, not the finish</h2>
            <p>Selected teams don't have to stop at results day. If your idea has legs, REACT is where it keeps walking.</p>
          </div>
          <div className="perks-grid ec-beyond-grid">
            <div className="perk beyond-perk">
              <span className="num beyond-num">01</span>
              <h4>Product Development with REACT</h4>
              <p>Take your prototype further with hands-on support to turn it into a real product.</p>
            </div>
            <div className="perk beyond-perk">
              <span className="num beyond-num">02</span>
              <h4>Specialised Technical Mentorship</h4>
              <p>Focused, one-on-one guidance on the tech development your idea specifically needs.</p>
            </div>
            <div className="perk beyond-perk">
              <span className="num beyond-num">03</span>
              <h4>International Competitions</h4>
              <p>Selected teams are taken to compete on an international stage.</p>
            </div>
            <div className="perk beyond-perk">
              <span className="num beyond-num">04</span>
              <h4>A Venture of Your Own</h4>
              <p>Encouraged and supported to build your idea into your own start-up, with a full support system behind you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="orgs" id="organizers">
        <div className="wrap">
          <div className="eyebrow">In association with</div>
          <div className="org-row">
            <div className="org-pill">REACT</div>
            <div className="org-pill">Idea Lab</div>
          </div>
        </div>
      </section>

      <section className="final-cta" id="apply">
        <div className="wrap">
          <h2>Ready to build<br />what only you see?</h2>
          <p>Bring your team, pick your track, and see where it goes. Open only to EEE, ECE, E&amp;I, CSC, IT and AI&amp;DS UG 2nd &amp; 3rd years at KCT.</p>
          <a href="/ideathon/engineering-computing/apply" className="btn btn-ghost" style={{ background: "#fff", color: "var(--kumkum)", borderColor: "#fff" }}>Go to Application Form</a>
          <div className="deadline">Dates and deadline to be announced</div>
        </div>
      </section>

      <footer className="ec-footer">
        <div className="wrap footer-row">
          <div className="logo">IDEA<span style={{ color: "var(--turmeric)" }}>THON</span></div>
          <div className="footer-meta">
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