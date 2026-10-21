import { FEATURES } from '../data.js';

export default function SanitaryPad() {
  return (
    <>
      {/* HERO */}
      <section className="hero" data-screen-label="Sanitary Pad — Hero">
        <div className="blob blob--sage blob1" data-speed="-2.4"></div>
        <div className="blob blob--blush blob2" data-speed="2.0"></div>
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <div className="hero__eyebrow eyebrow reveal">The Future of Menstrual Comfort</div>
            <h1 className="serif" data-split>The World's Next Generation of Menstrual Care</h1>
            <p className="hero__sub lead reveal">Experience exceptional comfort, leak protection, and confidence with a truly flushable bio-based sanitary pad designed for modern lifestyles and a cleaner future.</p>
            <div className="hero__cta reveal">
              <a href="#sanitary-pad-discover" className="btn" data-magnetic data-cursor="view"><span>Discover Our Innovation</span></a>
              <a href="#problem" className="tlink" data-cursor="explore">Explore <span className="arrow">→</span></a>
            </div>
          </div>
          <div className="hero__media">
            <div className="hero__portal" data-speed="0.8">
              <img className="hero__scene" src="/khyora-assets/hero-scene.jpg" alt="" aria-hidden="true" />
              <span className="ripple ripple--1" aria-hidden="true"></span>
              <span className="ripple ripple--2" aria-hidden="true"></span>
              <img className="hero__product" src="/khyora-assets/topsheet.png" alt="Khyora flushable bio-based sanitary pad" />
              <span className="hero__contact" aria-hidden="true"></span>
            </div>
            <span className="hero__leaf" aria-hidden="true"></span>
          </div>
        </div>
        <div className="hero__scroll"><span className="ln"></span> Scroll to discover</div>
      </section>

      {/* DISCOVER */}
      <section className="discover" id="sanitary-pad-discover" data-screen-label="Sanitary Pad — Discover">
        <div className="wrap">
          <div className="discover__head">
            <div className="reveal"><span className="eyebrow">Discover Our Innovation</span></div>
            <div className="discover__belief">
              <p className="discover__big serif reveal">Menstrual care should never force women to choose between comfort and sustainability.</p>
            </div>
          </div>
          <div className="discover__head" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 0 }}>
            <div className="reveal">
              <p className="body">For decades, menstrual products have remained largely unchanged. Women continue to face discomfort, disposal challenges, and products made with synthetic materials that persist in the environment long after use.</p>
            </div>
            <div className="reveal">
              <p className="body">Khyora introduces a truly flushable bio-based sanitary pad that delivers the performance women expect — while eliminating the burden of disposal. By replacing synthetic absorbents with naturally derived alternatives, we built a product designed to return safely to nature after use.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="problem" id="problem" data-screen-label="Sanitary Pad — The Problem">
        <div className="blobP" data-speed="-1.8"></div>
        <div className="wrap">
          <div className="problem__grid">
            <div>
              <div className="reveal"><span className="eyebrow">The Problem</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>A Monthly Necessity. A Long-Term Problem.</h2>
            </div>
            <div className="reveal">
              <p style={{ marginBottom: '1.3rem' }}>Most conventional pads are built around plastic-based layers — films and synthetic fibers that feel sweaty against skin and never truly break down.</p>
              <p>Disposal is its own burden. For women on the move, there's rarely a dignified option, and every discarded pad adds to a fast-growing mountain of menstrual waste that lingers for centuries.</p>
            </div>
          </div>
          <div className="problem__stats">
            <div className="stat reveal"><div className="n">~90%</div><div className="l">of a conventional pad can be plastic by weight</div></div>
            <div className="stat reveal"><div className="n">500+</div><div className="l">years for that plastic to break down in landfill</div></div>
            <div className="stat reveal"><div className="n">Billions</div><div className="l">of pads discarded worldwide every single year</div></div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="solution" data-screen-label="Sanitary Pad — The Solution">
        <div className="wrap">
          <div className="solution__grid">
            <div>
              <div className="reveal"><span className="eyebrow">The Solution</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>Designed Around Women's Needs</h2>
              <p className="body reveal">At the heart of Khyora Sanitary Pad is a bio-based absorbent technology that performs like the products you trust — without the plastic. After use, the pad disintegrates into soft, biodegradable fibers when flushed, for a simpler and more dignified experience from start to finish.</p>
              <div className="sol-tags reveal">
                <span>Bio-based absorbency</span><span>Flushable</span><span>Plastic-free</span><span>Dignified disposal</span>
              </div>
            </div>
            <div className="solution__media">
              <img src="/khyora-assets/core.png" alt="Khyora bio-based absorbent core" data-speed="1.4" />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT intro */}
      <section className="product-intro" id="product" data-screen-label="Sanitary Napkin">
        <div className="wrap">
          <div className="reveal"><span className="eyebrow" style={{ justifyContent: 'center' }}>Our Flushable Sanitary Napkin</span></div>
          <h2 className="serif" data-split>Three Layers. One Effortless Pad.</h2>
          <p className="lead reveal" style={{ marginInline: 'auto' }}>A high-performance sanitary napkin engineered for comfort, protection, and effortless disposal.</p>
        </div>
      </section>

      {/* LAYERS SCENE (signature #1) */}
      <section className="layers" data-screen-label="Layers Scene">
        <div className="layers__sticky">
          <div className="layers__caption">
            <span className="eyebrow">The Anatomy of Khyora Sanitary Pad</span>
            <h3 id="layersTitle">Engineered to come apart.</h3>
          </div>
          <div className="layers__stage" id="layersStage">
            <div className="layer layer--top" id="layTop"><img src="/khyora-assets/topsheet.png" alt="Top layer" /></div>
            <div className="layer layer--core" id="layCore"><img src="/khyora-assets/core.png" alt="Bio-based absorbent core" /></div>
            <div className="layer layer--back" id="layBack"><img src="/khyora-assets/topsheet.png" alt="Backsheet" /></div>

            <div className="leader" id="lead1" style={{ top: '30%', left: '56%' }}><span className="line"></span><span className="badge">1</span><span className="txt">Top Layer</span></div>
            <div className="leader" id="lead2" style={{ top: '50%', left: '58%' }}><span className="line"></span><span className="badge">2</span><span className="txt">Bio-Based<br />Absorbent Core</span></div>
            <div className="leader" id="lead3" style={{ top: '70%', left: '56%' }}><span className="line"></span><span className="badge">3</span><span className="txt">Backsheet</span></div>
          </div>
          <div className="layers__progress"><i><b id="pb0"></b></i><i><b id="pb1"></b></i><i><b id="pb2"></b></i></div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" data-screen-label="Features">
        <div className="wrap">
          <div className="features__head">
            <h2 className="serif" data-split>Everything a modern pad should be.</h2>
            <p className="lead reveal" style={{ maxWidth: '30ch' }}>Eight reasons Khyora Sanitary Pad feels like the obvious next step.</p>
          </div>
          <div className="fgrid" id="fgrid">
            {FEATURES.map(([title, desc, path]) => (
              <article className="fcard reveal" key={title}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                </span>
                <h4>{title}</h4>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="impact" data-screen-label="Sanitary Pad — Impact">
        <div className="wrap">
          <div className="impact__grid">
            <div>
              <div className="reveal"><span className="eyebrow">Impact</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>Creating Comfort Today. Reducing Waste Tomorrow.</h2>
              <p className="body reveal">Our sanitary pad's dual-purpose design delivers the comfort and protection women rely on, then opens a flushable, bio-based pathway to genuinely sustainable menstrual hygiene — without compromise. Used today, returned to nature tomorrow.</p>
            </div>
            <div className="dissolve-wrap">
              <canvas id="dissolve"></canvas>
              <div className="dissolve-msg" id="dissolveMsg">
                <div className="sm">Returns safely to nature</div>
                <div className="serif">Flushed. Dissolved. Gone.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
