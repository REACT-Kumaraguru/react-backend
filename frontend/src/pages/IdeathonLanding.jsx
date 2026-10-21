import { useEffect, useRef } from 'react';
import kiLogo from '../assets/hackathon/KILogo.jpeg';
import reactLogo from '../assets/hackathon/react logo.jpeg';
import ideaLab from '../assets/hackathon/idea-lab.png';
import needMission from '../assets/hackathon/NEED MISSION.png';
import { Link } from "react-router-dom";

/* ─── Design tokens ─── */
const T = {
    indigo: '#17213A',
    indigoDeep: '#0D1524',
    ivory: '#F6F1E7',
    ivorySoft: '#FBF8F2',
    turmeric: '#D9A441',
    kumkum: '#B23A48',
    ink: '#201D1A',
    threadGreen: '#5C7A5C',
    threadBlue: '#3E6B8C',
    plum: '#6E4B6E',
    line: 'rgba(23,33,58,0.12)',
};

/* ─── 4 Logos (real images, in order) ─── */
const logos = [
    { src: kiLogo, alt: 'Kumaraguru Institutions' },
    { src: reactLogo, alt: 'REACT' },
    { src: ideaLab, alt: 'AICTE IdeaLab' },
    { src: needMission, alt: 'Need Mission' },
];

/* ─── 4 Competition cards ─── */
const tracks = [
  {
    idx: "01",
    slug: "design-textile",
    title: "Design & Textile",
    color: T.threadGreen,
    depts: ["Fashion Technology", "Textile Technology"],
  },
  {
    idx: "02",
    slug: "engineering-computing",
    title: "Engineering & Computing",
    color: T.threadBlue,
    depts: ["EEE", "ECE", "E&I", "CSC", "IT", "AI & DS"],
  },
  {
    idx: "03",
    slug: "mechanical-systems",
    title: "Mechanical Systems",
    color: T.turmeric,
    depts: ["Mechanical Engineering", "Mechatronics"],
  },
  {
    idx: "04",
    slug: "civil-engineering",
    title: "Civil Engineering",
    color: T.kumkum,
    depts: ["Civil Engineering"],
  },
  {
    idx: "05",
    slug: "kclas",
    title: "KCLAS",
    color: T.plum,
    depts: ["Commerce", "Science", "Arts", "Data Science"],
  },
];

/* ─── Woven SVG hero background ─── */
function WeaveSVG() {
    const warpRef = useRef(null);
    const weftRef = useRef(null);
    const nodesRef = useRef(null);
    useEffect(() => {
        const w = 1200, h = 700, gap = 48;
        let wd = '', hd = '', dots = '';
        for (let x = -gap; x <= w + gap; x += gap) wd += `M${x} 0 L${x} ${h} `;
        for (let y = 0; y <= h; y += gap * 1.4) hd += `M0 ${y} L${w} ${y} `;
        if (warpRef.current) warpRef.current.setAttribute('d', wd);
        if (weftRef.current) weftRef.current.setAttribute('d', hd);
        for (let x = 0; x <= w; x += gap)
            for (let y = 0; y <= h; y += gap * 1.4)
                if (Math.random() > 0.88)
                    dots += `<circle cx="${x}" cy="${y}" r="2.4" opacity="0.5" fill="#D9A441"/>`;
        if (nodesRef.current) nodesRef.current.innerHTML = dots;
    }, []);
    return (
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.45, pointerEvents: 'none' }}
            viewBox="0 0 1200 700" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="ig-fade" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D9A441" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3E6B8C" stopOpacity="0.15" />
                </linearGradient>
            </defs>
            <path ref={warpRef} stroke="url(#ig-fade)" strokeWidth="1.2" fill="none" />
            <path ref={weftRef} stroke="url(#ig-fade)" strokeWidth="1.2" fill="none" />
            <g ref={nodesRef} />
        </svg>
    );
}

/* ─── Main Page ─── */
export default function IdeathonLanding() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');

        .ig-wrap { max-width:1100px; margin:0 auto; padding:0 28px; }

        /* Logo badges */
        .ig-logo-row { display:flex; justify-content:center; gap:32px; flex-wrap:wrap; margin-bottom:52px; align-items:center; }
        .ig-logo-img-wrap {
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          padding:18px 28px;
          background:#ffffff;
          border:2px solid rgba(246,241,231,0.3);
          min-width:160px; height:110px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .ig-logo-img-wrap:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(0,0,0,0.25); }
        .ig-logo-img-wrap img { height:80px; width:auto; max-width:160px; object-fit:contain; display:block; }

        /* Track cards */
        .ig-track-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:18px; }
        .ig-track-card {
          background:${T.ivorySoft}; border:1px solid ${T.line};
          padding:28px 22px 26px;
          display:flex; flex-direction:column; gap:14px;
          transition:transform 0.22s ease, box-shadow 0.22s ease;
        }
        .ig-track-card:hover { transform:translateY(-6px); box-shadow:0 16px 32px rgba(23,33,58,0.13); }
        .ig-swatch { width:32px; height:10px; }
        .ig-track-idx { font-family:"Space Mono",monospace; font-size:11px; color:rgba(32,29,26,0.35); }
        .ig-dept-tags { display:flex; flex-wrap:wrap; gap:6px; padding-top:14px; border-top:1px solid ${T.line}; margin-top:auto; }
        .ig-dept-tag {
          font-family:"Space Mono",monospace; font-size:10px;
          color:${T.indigo}; background:rgba(23,33,58,0.07);
          border:1px solid rgba(23,33,58,0.18); padding:3px 9px; border-radius:2px;
        }
        .ig-track-cta {
          display:flex; align-items:center; gap:6px;
          font-family:"Space Mono",monospace; font-size:12px; text-transform:uppercase; letter-spacing:0.05em;
          color:${T.kumkum}; margin-top:2px;
        }
        .ig-track-card:hover .ig-track-cta { color:${T.indigo}; }

        /* Footer contact number */
        .ig-footer-contact {
          font-family:"Big Shoulders Display",sans-serif;
          font-size:17px; font-weight:700; letter-spacing:0.02em;
          color:${T.turmeric}; text-decoration:none;
        }
        .ig-footer-contact:hover { color:${T.ivory}; }

        @media(max-width:900px){ .ig-track-grid { grid-template-columns:repeat(2,1fr); } }
        @media(max-width:560px){ .ig-track-grid { grid-template-columns:1fr; } .ig-logo-row { gap:12px; } }
      `}</style>

            <main style={{ fontFamily: '"Work Sans",sans-serif', color: T.ink, background: T.ivory, overflowX: 'hidden', minHeight: '100vh' }}>

                {/* ── HERO (dark hero with logos + brief) ── */}
                <section style={{ position: 'relative', background: T.indigo, color: T.ivory, padding: '100px 0 80px', overflow: 'hidden' }}>
                    <WeaveSVG />
                    <div className="ig-wrap" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>

                        {/* 4 Logos */}
                        <div className="ig-logo-row">
                            {logos.map(l => (
                                <div key={l.alt} className="ig-logo-img-wrap">
                                    <img src={l.src} alt={l.alt} />
                                </div>
                            ))}
                        </div>

                        {/* Eyebrow */}
                        <div style={{ fontFamily: '"Space Mono",monospace', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.turmeric, opacity: 0.9, marginBottom: 18 }}>
                            REACT × Kumaraguru Institutions · Five‑Day Ideathon
                        </div>

                        {/* Headline */}
                        <h1 style={{ fontFamily: '"Big Shoulders Display",sans-serif', textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.01em', fontSize: 'clamp(52px,9vw,108px)', fontWeight: 700, marginBottom: 24 }}>
                            Idea<span style={{ color: T.turmeric }}>thon</span>
                        </h1>

                        {/* Brief */}
                        <p style={{ fontFamily: '"Work Sans",sans-serif', fontSize: 'clamp(15px,1.8vw,19px)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65, color: 'rgba(246,241,231,0.82)' }}>
                            A five‑day ideathon for UG students across Kumaraguru Institutions — KCT and KCLAS. Five tracks. Real mentors. Real ideas.
                        </p>

                        {/* CTA */}
                        <a href="#tracks" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontFamily: '"Space Mono",monospace', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em',
                            padding: '13px 28px', background: T.kumkum, color: T.ivorySoft,
                            textDecoration: 'none', borderRadius: 2, border: '1px solid transparent',
                            transition: 'transform 0.15s ease',
                        }}>
                            View Tracks ↓
                        </a>
                    </div>
                </section>

                {/* ── TRACKS ── */}
                <section style={{ padding: '80px 0 100px', background: T.ivory }} id="tracks">
                    <div className="ig-wrap">

                        {/* Section label */}
                        <div style={{ marginBottom: 48, textAlign: 'center' }}>
                            <div style={{ fontFamily: '"Space Mono",monospace', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.kumkum, opacity: 0.85, marginBottom: 14 }}>
                                Hackathon Competitions
                            </div>
                            <h2 style={{ fontFamily: '"Big Shoulders Display",sans-serif', textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.01em', fontSize: 'clamp(30px,4.5vw,52px)', color: T.indigo }}>
                                Choose Your Track
                            </h2>
                        </div>

                        {/* 4 Cards */}
                        <div className="ig-track-grid">
                          {tracks.map((t) => (
                            <Link
                              key={t.idx}
                              to={`/ideathon/${t.slug}`}
                              style={{
                                textDecoration: "none",
                                color: "inherit",
                              }}
                            >
                              <div
                                className="ig-track-card"
                                style={{
                                  borderTop: `3px solid ${t.color}`,
                                  height: "100%",
                                  cursor: "pointer",
                                }}
                              >
                                <div
                                  className="ig-swatch"
                                  style={{ background: t.color }}
                                />

                                <div className="ig-track-idx">{t.idx}</div>

                                <h3
                                  style={{
                                    fontFamily: '"Big Shoulders Display",sans-serif',
                                    textTransform: "uppercase",
                                    lineHeight: 1.05,
                                    fontSize: 22,
                                    color: T.indigo,
                                    letterSpacing: 0,
                                  }}
                                >
                                  {t.title}
                                </h3>

                                <div className="ig-dept-tags">
                                  {t.depts.map((d) => (
                                    <span key={d} className="ig-dept-tag">
                                      {d}
                                    </span>
                                  ))}
                                </div>

                                <div className="ig-track-cta">
                                  Know More →
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                    </div>
                </section>

                {/* ── MINIMAL FOOTER ── */}
                <footer style={{ background: T.indigoDeep, color: 'rgba(246,241,231,0.55)', padding: '32px 0' }}>
                    <div className="ig-wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                        <div style={{ fontFamily: '"Big Shoulders Display",sans-serif', color: T.ivory, fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            IDEA<span style={{ color: T.turmeric }}>THON</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
                            <div style={{ fontFamily: '"Space Mono",monospace', fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                                KCT &amp; KCLAS · 5 Days
                            </div>
                            <a href="tel:+919976450087" className="ig-footer-contact">📞 99764 50087</a>
                        </div>
                    </div>
                </footer>

            </main>
        </>
    );
}
