import React from 'react';
import './IdeathonLanding.css';

const IdeathonLanding = () => {
  return (
    <div className="ideathon-page">
      

<header>
  <nav>
    <div className="logo">IDEA<span>THON</span></div>
    <div className="nav-links">
      <a href="#tracks">Tracks</a>
      <a href="#flow">Format</a>
      <a href="#perks">Why Join</a>
      <a href="#organizers">Organizers</a>
    </div>
    <a href="#apply" className="btn btn-ghost" style={{padding: "10px 18px"}}>Apply</a>
    <button className="mobile-toggle" aria-label="Menu">☰</button>
  </nav>
</header>

<section className="hero">
  <svg className="hero-weave" viewBox="0 0 1200 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D9A441" stopOpacity="0.35"/>
        <stop offset="100%" stopColor="#3E6B8C" stopOpacity="0.15"/>
      </linearGradient>
    </defs>
    <g id="warp" stroke="url(#fade)" strokeWidth="1.2" fill="none"></g>
    <g id="weft" stroke="url(#fade)" strokeWidth="1.2" fill="none"></g>
    <g id="nodes" fill="#D9A441"></g>
  </svg>
  <div className="wrap hero-inner">
    <div className="eyebrow">REACT × FT & Textile Department Association × Idea Lab present</div>
    <h1>Solve what<br/>only you <em>see</em></h1>
    <p className="sub">A five-day ideathon for 2nd and 3rd year UG students of Fashion Technology and Textile Technology at KCT. Eight tracks. Real mentors. And a path that doesn't end when the pitching does.</p>
    <div className="hero-ctas">
      <a href="#apply" className="btn btn-primary">Apply to Compete</a>
      <a href="#tracks" className="btn btn-ghost">Explore the Tracks</a>
    </div>
  </div>
</section>

<div className="stat-strip">
  <div className="wrap">
    <div className="stat"><div className="num" id="stat-tracks">8</div><div className="lbl">Tracks</div></div>
    <div className="stat"><div className="num" id="stat-duration">5 DAYS</div><div className="lbl">3 - 7 Aug 2026</div></div>
    <div className="stat"><div className="num" id="stat-team">TEAMS OF 4</div><div className="lbl">Squad Size</div></div>
    <div className="stat"><div className="num" id="stat-prize">₹10,000</div><div className="lbl">Prize Money</div></div>
  </div>
</div>

<section className="why">
  <div className="wrap why-grid">
    <div className="why-copy">
      <div className="eyebrow">Why this, why now</div>
      <h2 style={{color: "var(--indigo)", fontSize: "clamp(28px,4vw,40px)", marginBottom: "20px"}}>Some problems only you can see</h2>
      <p>Every fabric, garment and factory floor is carrying a problem that most people walk straight past — because most people don't know how to look. You do. Four years into fibre, finish and fit, you can see what a supply chain wastes, what a garment gets wrong, and what a machine could do better, in ways no outsider ever will.</p>
      <p>This ideathon exists to turn that eye into a product. It follows REACT's own way of working: go into the field, find the real problem behind the obvious one, and build something that actually solves it — not a slide deck, a working idea with a future.</p>
      <div className="thread-divider"></div>
      <p style={{fontSize: "15px", color: "rgba(32,29,26,0.6)"}}>Open exclusively to 2nd and 3rd year UG students of Fashion Technology and Textile Technology at KCT.</p>
    </div>
    <div className="why-list">
      <div className="why-item"><div className="tag">Eligibility</div><p>2nd and 3rd year UG students of FT and TXT, KCT only.</p></div>
      <div className="why-item"><div className="tag">Format</div><p>Five days on campus, 8:30 AM - 4:30 PM, with mentoring rounds and a live final pitch.</p></div>
      <div className="why-item"><div className="tag">Backing</div><p>Run in association with REACT, the FT & Textile Department Association, and the Idea Lab.</p></div>
    </div>
  </div>
</section>

<section className="tracks" id="tracks">
  <div className="wrap">
    <div className="section-head">
      <div className="eyebrow">Pick your thread</div>
      <h2>Eight tracks, one loom</h2>
      <p>Every track is its own thread colour. Pick the one your idea is made of, or pull from more than one.</p>
    </div>
    <div className="track-grid">
      <div className="track-card" style={{borderTop: "3px solid var(--thread-green)"}}><div className="swatch" style={{background: "var(--thread-green)"}}></div><h3>Sustainable Textile</h3><p>Fabric that gives back more than it takes — fibres, dyes and processes that don't cost the earth to make.</p></div>
      <div className="track-card" style={{borderTop: "3px solid var(--thread-blue)"}}><div className="swatch" style={{background: "var(--thread-blue)"}}></div><h3>Smart Textiles</h3><p>Cloth that senses, responds and remembers — wearables and fabric electronics that do more than cover skin.</p></div>
      <div className="track-card" style={{borderTop: "3px solid #7A8C5C"}}><div className="swatch" style={{background: "#7A8C5C"}}></div><h3>Sustainable Fashion</h3><p>Style that doesn't outlive its conscience — circularity, repair and design that plans for a second life.</p></div>
      <div className="track-card" style={{borderTop: "3px solid #5A5F6E"}}><div className="swatch" style={{background: "#5A5F6E"}}></div><h3>Apparel Manufacturing</h3><p>Rebuilding the production line, stitch by stitch, with automation that respects the people running it.</p></div>
      <div className="track-card" style={{borderTop: "3px solid #4C6B77"}}><div className="swatch" style={{background: "#4C6B77"}}></div><h3>Technical Textiles</h3><p>Fabric engineered for a job, not just a look — medical, industrial, protective and performance materials.</p></div>
      <div className="track-card" style={{borderTop: "3px solid var(--turmeric)"}}><div className="swatch" style={{background: "var(--turmeric)"}}></div><h3>Retail Innovation</h3><p>Shopping that understands you before you scroll — the store, the app and the supply chain behind both.</p></div>
      <div className="track-card" style={{borderTop: "3px solid var(--kumkum)"}}><div className="swatch" style={{background: "var(--kumkum)"}}></div><h3>Inclusive Apparel</h3><p>Clothing designed for every body and every ability, not sized around an average that fits almost no one.</p></div>
      <div className="track-card" style={{borderTop: "3px solid var(--indigo)"}}><div className="swatch" style={{background: "var(--indigo)"}}></div><h3>Open Innovation</h3><p>Your idea, your track. For everything genuinely new that doesn't sit neatly in the other seven.</p></div>
    </div>
  </div>
</section>

<section className="flow" id="flow">
  <div className="wrap">
    <div className="section-head">
      <div className="eyebrow">How it runs</div>
      <h2>From sign-up to stage</h2>
      <p>A tight, mentored format built to take an idea from a napkin sketch to a pitch a panel will remember.</p>
    </div>
    <div className="flow-list">
      <div className="flow-item"><div className="fnum">01</div><div><h4>Applications Close</h4><p>Form your team, pick your track, and get your application in.</p><span className="fdate" id="flow-reg">31 July 2026</span></div></div>
      <div className="flow-item"><div className="fnum">02</div><div><h4>Day 1 - Kickoff & Briefing</h4><p>Meet your mentors and get the problem statements for your track.</p><span className="fdate">3 August, 8:30 AM - 4:30 PM</span></div></div>
      <div className="flow-item"><div className="fnum">03</div><div><h4>Days 2-4 - Build</h4><p>Prototype, test and refine your idea on campus, mentored throughout.</p><span className="fdate">4-6 August, 8:30 AM - 4:30 PM</span></div></div>
      <div className="flow-item"><div className="fnum">04</div><div><h4>Day 5 - Final Pitch</h4><p>Present live to the judging panel and take questions.</p><span className="fdate">7 August, 8:30 AM - 4:30 PM</span></div></div>
      <div className="flow-item"><div className="fnum">05</div><div><h4>Results & Prizes</h4><p>Winning teams announced across all eight tracks.</p></div></div>
      <div className="flow-item"><div className="fnum">06</div><div><h4>The Path Forward</h4><p>Selected teams move on to product development with REACT.</p></div></div>
    </div>
  </div>
</section>

<section className="perks" id="perks">
  <div className="wrap">
    <div className="section-head">
      <div className="eyebrow">What you walk away with</div>
      <h2 style={{color: "var(--indigo)"}}>Worth more than a certificate</h2>
    </div>
    <div className="perks-grid">
      <div className="perk"><span className="num">01</span><h4>Prize Money</h4><p>₹10,000 for the winning team.</p></div>
      <div className="perk"><span className="num">02</span><h4>Industrial Visits</h4><p>See how the ideas you're building on already run at scale.</p></div>
      <div className="perk"><span className="num">03</span><h4>Mentorship</h4><p>Direct time with textile and product development practitioners across all five days.</p></div>
      <div className="perk"><span className="num">04</span><h4>Visibility</h4><p>Your pitch in front of faculty, industry partners and the department.</p></div>
    </div>
  </div>
</section>

<section className="flow" id="beyond" style={{background: "var(--indigo-deep)"}}>
  <div className="wrap">
    <div className="section-head">
      <div className="eyebrow">For teams who go further</div>
      <h2>The prize is the start, not the finish</h2>
      <p>Selected teams don't have to stop at results day. If your idea has legs, REACT is where it keeps walking.</p>
    </div>
    <div className="perks-grid" style={{gridTemplateColumns: "repeat(2, 1fr)"}}>
      <div className="perk" style={{background: "transparent", borderColor: "rgba(246,241,231,0.18)"}}>
        <span className="num" style={{color: "var(--turmeric)"}}>01</span>
        <h4 style={{color: "var(--ivory)"}}>Product Development with REACT</h4>
        <p style={{color: "rgba(246,241,231,0.72)"}}>Take your prototype further with hands-on support to turn it into a real product.</p>
      </div>
      <div className="perk" style={{background: "transparent", borderColor: "rgba(246,241,231,0.18)"}}>
        <span className="num" style={{color: "var(--turmeric)"}}>02</span>
        <h4 style={{color: "var(--ivory)"}}>Specialised Technical Mentorship</h4>
        <p style={{color: "rgba(246,241,231,0.72)"}}>Focused, one-on-one guidance on the tech development your idea specifically needs.</p>
      </div>
      <div className="perk" style={{background: "transparent", borderColor: "rgba(246,241,231,0.18)"}}>
        <span className="num" style={{color: "var(--turmeric)"}}>03</span>
        <h4 style={{color: "var(--ivory)"}}>International Competitions</h4>
        <p style={{color: "rgba(246,241,231,0.72)"}}>Selected teams are taken to compete on an international stage.</p>
      </div>
      <div className="perk" style={{background: "transparent", borderColor: "rgba(246,241,231,0.18)"}}>
        <span className="num" style={{color: "var(--turmeric)"}}>04</span>
        <h4 style={{color: "var(--ivory)"}}>A Venture of Your Own</h4>
        <p style={{color: "rgba(246,241,231,0.72)"}}>Encouraged and supported to build your idea into your own start-up, with a full support system behind you.</p>
      </div>
    </div>
  </div>
</section>

<section className="orgs" id="organizers">
  <div className="wrap">
    <div className="eyebrow">In association with</div>
    <div className="org-row">
      <div className="org-pill">REACT</div>
      <div className="org-pill">FT & Textile Dept. Association</div>
      <div className="org-pill">Idea Lab</div>
    </div>
  </div>
</section>

<section className="final-cta" id="apply">
  <div className="wrap">
    <h2>Ready to weave<br/>your idea in?</h2>
    <p>Bring your team, pick your track, and see where it goes. Open only to FT and TXT UG 2nd & 3rd years at KCT.</p>
    <a href="application.html" className="btn btn-ghost" style={{background: "#fff", color: "var(--kumkum)", borderColor: "#fff"}}>Go to Application Form</a>
    <div className="deadline" id="deadline-note">Applications close 31 July 2026 — hackathon runs 3-7 August 2026</div>
  </div>
</section>

<footer>
  <div className="wrap footer-row">
    <div className="logo">IDEA<span style={{color: "var(--turmeric)"}}>THON</span></div>
    <div className="footer-meta">
      <span id="footer-venue">Venue: TBA</span>
      <span id="footer-date">3-7 August 2026, 8:30 AM - 4:30 PM</span>
      <span>Contact: [add contact email]</span>
    </div>
  </div>
</footer>

{/* script removed */}


    </div>
  );
};

export default IdeathonLanding;
