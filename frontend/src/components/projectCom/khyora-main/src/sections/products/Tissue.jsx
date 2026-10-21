const TISSUE_FEATURES = [
  ['Truly Flushable', 'Disperses rapidly after flushing, designed to move safely through standard plumbing.', 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'],
  ['Water Hyacinth Fibre Technology', 'Made from invasive aquatic biomass, turning a waterway problem into a hygiene solution.', 'M12 2c3 4 5 7 5 10a5 5 0 0 1-10 0c0-1.6.6-3.2 1.6-4.8M12 2c-2 3-3.4 5.4-4 7.4'],
  ['Renewable Bio-Based Material', 'Reduces dependence on virgin wood pulp by drawing on an abundant, renewable resource.', 'M4 4v6h6M20 20v-6h-6M5 15a7 7 0 0 0 12 3l3-3M19 9a7 7 0 0 0-12-3L4 9'],
  ['Soft & Comfortable', 'Engineered for everyday softness without compromising on strength.', 'M3 12c3-4 6-4 9 0s6 4 9 0M3 17c3-4 6-4 9 0s6 4 9 0'],
  ['High Absorbency', 'Delivers the absorbency performance users expect from everyday tissue.', 'M4 12a8 8 0 0 1 16 0M4 12a8 8 0 0 0 16 0M12 4v16'],
  ['Biodegradable', 'Breaks down naturally after use, without lingering in the environment.', 'M12 21c-5-2-8-6-8-11 4 0 8 3 8 8M12 21c5-2 8-6 8-11-4 0-8 3-8 8M12 21V9'],
  ['Supports Cleaner Waterways', 'Helps ease pressure on forests and supports cleaner waterways at the source.', 'M3 8c3-2 6-2 9 0s6 2 9 0M3 14c3-2 6-2 9 0s6 2 9 0M3 20c3-2 6-2 9 0s6 2 9 0'],
  ['Future Natural Antibacterial Protection', 'In development: a eucalyptus oil-based finish for natural antibacterial protection.', 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3zM12 9v4M10 11h4'],
];

const TISSUE_COMPARE = [
  ['Made from virgin wood pulp', 'Made from renewable water hyacinth fibre'],
  ['Depends on forest resources', 'Utilizes invasive biomass as a resource'],
  ['Follows a linear resource model', 'Enables a waste-to-resource approach'],
  ['Uses conventional manufacturing methods', 'Uses bio-based fibre technology'],
  ['Designed for standard disposal', 'Engineered to be flushable and biodegradable'],
  ['Contributes to environmental pressure', 'Supports a circular economy'],
];

export default function Tissue() {
  return (
    <>
      {/* HERO */}
      <section className="hero" data-screen-label="Tissue — Hero">
        <div className="blob blob--sage blob1" data-speed="-2.4"></div>
        <div className="blob blob--blush blob2" data-speed="2.0"></div>
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <div className="hero__eyebrow eyebrow reveal">The Future of Flushable Hygiene</div>
            <h1 className="serif" data-split>The Next Generation of Sustainable Tissue</h1>
            <p className="hero__sub lead reveal">Experience a new standard of personal hygiene with a flushable, biodegradable tissue engineered from renewable water hyacinth fibres. Designed for comfort, performance, and a cleaner future.</p>
            <div className="hero__cta reveal">
              <a href="#tissue-discover" className="btn" data-magnetic data-cursor="view"><span>Discover Our Innovation</span></a>
              <a href="#tissue-explore" className="tlink" data-cursor="explore">Explore <span className="arrow">→</span></a>
            </div>
          </div>
          <div className="hero__media">
            <div className="hero__portal" data-speed="0.8">
              <img className="hero__scene" src="/khyora-assets/hero-scene.jpg" alt="" aria-hidden="true" />
              <span className="ripple ripple--1" aria-hidden="true"></span>
              <span className="ripple ripple--2" aria-hidden="true"></span>
              <img className="hero__product" src="/khyora-assets/tissue3.png" alt="Khyora flushable tissue, made from renewable water hyacinth fibres" />
              <span className="hero__contact" aria-hidden="true"></span>
            </div>
            <span className="hero__leaf" aria-hidden="true"></span>
          </div>
        </div>
        <div className="hero__scroll"><span className="ln"></span> Scroll to discover</div>
      </section>

      {/* DISCOVER */}
      <section className="discover" id="tissue-discover" data-screen-label="Tissue — Discover">
        <div className="wrap">
          <div className="tissue-discover__intro">
            <div className="reveal"><span className="eyebrow">Discover Our Innovation</span></div>
            <p className="discover__big serif reveal">Khyora reimagines tissue by replacing resource-intensive materials with an innovative, circular alternative.</p>
          </div>
          <div className="tissue-discover__body">
            <p className="body reveal">For decades, tissue has relied heavily on virgin wood pulp, increasing pressure on forest resources while limiting the use of alternative sustainable fibres.</p>
            <p className="body reveal">We believe everyday hygiene should not come at the expense of the environment. Our innovation transforms invasive water hyacinth into a premium cellulose-based flushable tissue that combines comfort, strength, and responsible disposal.</p>
            <p className="body reveal">By replacing conventional wood-derived fibres with an abundant renewable resource, we create a tissue that supports cleaner waterways, reduces environmental impact, and delivers the performance consumers expect.</p>
          </div>
        </div>
      </section>

      {/* WHY WE'RE DIFFERENT */}
      <section className="discover" style={{ paddingTop: 0 }} data-screen-label="Tissue — Why We're Different">
        <div className="wrap">
          <div className="differ">
            <h2 className="serif" data-split>Beyond Conventional Tissue</h2>
            <div className="compare reveal">
              <div className="compare__row compare__row--head">
                <div className="compare__cell">Conventional Tissue</div>
                <div className="compare__cell compare__cell--accent">Khyora Tissue</div>
              </div>
              {TISSUE_COMPARE.map(([conventional, khyora]) => (
                <div className="compare__row" key={conventional}>
                  <div className="compare__cell">{conventional}</div>
                  <div className="compare__cell compare__cell--accent">{khyora}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="problem" id="tissue-explore" data-screen-label="Tissue — The Problem">
        <div className="blobP" data-speed="-1.8"></div>
        <div className="wrap">
          <div className="problem__grid">
            <div>
              <div className="reveal"><span className="eyebrow">The Problem</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>An Everyday Essential. A Growing Environmental Challenge.</h2>
            </div>
            <div className="reveal">
              <p style={{ marginBottom: '1.3rem' }}>Billions of people rely on tissue products every day, yet many are still made from virgin wood pulp, placing increasing pressure on forest resources.</p>
              <p>At the same time, concerns around flushability, wastewater compatibility, and the environmental impact of hygiene waste continue to grow - creating a need for a next-generation tissue that delivers everyday comfort and strength while enabling rapid disintegration and natural biodegradation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="solution" data-screen-label="Tissue — The Solution">
        <div className="wrap">
          <div className="tissue-solution__grid">
            <div>
              <div className="reveal"><span className="eyebrow">The Solution</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>Designed for Everyday Hygiene and a Sustainable Future</h2>
            </div>
            <div>
              <p className="body reveal">Khyora transforms water hyacinth, an invasive aquatic biomass, into a sustainable tissue solution. Through optimized pulping and sheet-forming technology, our flushable tissue delivers the softness and absorbency users expect while ensuring rapid dispersibility after flushing and natural biodegradation. Ongoing innovations include a eucalyptus oil-based antibacterial finish to further enhance hygiene performance.</p>
              <div className="sol-tags reveal">
                <span>Water hyacinth fibre</span><span>Flushable</span><span>Biodegradable</span><span>Circular economy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT intro */}
      <section className="product-intro" id="tissue-product" data-screen-label="Tissue — Product">
        <div className="wrap">
          <div className="reveal"><span className="eyebrow" style={{ justifyContent: 'center' }}>Product</span></div>
          <h2 className="serif" data-split>Flushable Tissue</h2>
          <p className="lead reveal" style={{ marginInline: 'auto' }}>A bio-based tissue engineered for softness, strength, absorbency, and responsible disposal.</p>
          <div className="product-intro__media reveal">
            <img src="/khyora-assets/tissue3.png" alt="Khyora flushable tissue" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" data-screen-label="Tissue — Features">
        <div className="wrap">
          <div className="features__head">
            <h2 className="serif" data-split>Everyday tissue, thoughtfully reinvented.</h2>
            <p className="lead reveal" style={{ maxWidth: '30ch' }}>Eight reasons Khyora Tissue feels like the obvious next step.</p>
          </div>
          <div className="fgrid" id="fgrid">
            {TISSUE_FEATURES.map(([title, desc, path]) => (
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
      <section className="impact" data-screen-label="Tissue — Impact">
        <div className="wrap">
          <div className="impact__grid">
            <div>
              <div className="reveal"><span className="eyebrow">Impact</span></div>
              <h2 className="serif" data-split style={{ marginTop: '1.4rem' }}>Creating Better Hygiene. Protecting Nature.</h2>
              <p className="body reveal">Every roll represents a step towards a more sustainable future, transforming invasive water hyacinth into a valuable hygiene solution while reducing pressure on forest resources. Through innovative tissue technology, we help create a cleaner environment, support healthier ecosystems, and move towards a more circular way of using resources.</p>
            </div>
            <div className="dissolve-wrap">
              <canvas id="dissolve" data-src="/khyora-assets/tissue3.png"></canvas>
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
