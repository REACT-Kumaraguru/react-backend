const ABOUT_FEATURES = [
  ['Flushable Technology', 'Engineered to disperse efficiently in water, enabling easier and more hygienic disposal.', 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'],
  ['100% Plant-Based Materials', 'Made from renewable plant-based fibers instead of petroleum-based plastics.', 'M12 2c3 4 5 7 5 10a5 5 0 0 1-10 0c0-1.6.6-3.2 1.6-4.8M12 2c-2 3-3.4 5.4-4 7.4'],
  ['Biodegradable', 'Breaks down naturally, significantly reducing long-term environmental pollution.', 'M12 21c-5-2-8-6-8-11 4 0 8 3 8 8M12 21c5-2 8-6 8-11-4 0-8 3-8 8M12 21V9'],
  ['Safe for Everyday Use', 'Free from unnecessary plastic layers while maintaining comfort, softness, and reliability.', 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z'],
  ['Performance Without Compromise', 'Delivers high absorbency, durability and comfort comparable to conventional products.', 'M9 12l2 2 4-4M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z'],
  ['Sustainable Design', 'Developed to support a cleaner waste management system and a healthier planet.', 'M4 4v6h6M20 20v-6h-6M5 15a7 7 0 0 0 12 3l3-3M19 9a7 7 0 0 0-12-3L4 9'],
];

export default function About() {
  return (
    <section className="discover" id="about" data-screen-label="About">
      <div className="wrap">
        <div className="discover__head">
          <div className="reveal"><span className="eyebrow">About Khyora</span></div>
          <div className="discover__belief">
            <p className="discover__big serif reveal">Redefining everyday hygiene, from use to disposal.</p>
          </div>
        </div>

        <div className="vm">
          <div className="vm__card reveal" data-cursor="">
            <div className="num">01</div>
            <h3>Our Vision</h3>
            <p>To shape a future where personal hygiene no longer creates a disposal burden. We envision a world where people can access safe and effective hygiene products without worrying about what happens after use, making responsible disposal simple, convenient, and sustainable for everyone.</p>
          </div>
          <div className="vm__card reveal" data-cursor="">
            <div className="num">02</div>
            <h3>Our Mission</h3>
            <p>To rethink everyday hygiene from use to disposal by creating high-performance products from natural and sustainable materials. Through innovation, we aim to deliver the comfort and reliability people expect while enabling simpler disposal and reducing the long-lasting waste.</p>
          </div>
        </div>

        <div className="capabilities-head">
          <h2 className="serif" data-split>What Makes It Work.</h2>
        </div>
        <div className="capabilities">
          {ABOUT_FEATURES.map(([title, desc, path]) => (
            <div className="cap-row reveal" key={title}>
              <span className="cap-row__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </span>
              <div className="cap-row__text">
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
