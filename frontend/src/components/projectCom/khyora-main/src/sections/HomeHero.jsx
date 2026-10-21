import KLink from '../khyoraBase.jsx';

/* Home's opening statement — full-height, bold, and built to pull the
   eye (and the scroll) further into the page. Deliberately distinct from
   .hero (used by the product pages): no floating product portal, just an
   immersive brand-level moment. */
export default function HomeHero() {
  return (
    <section className="home-hero" data-screen-label="Home — Hero">
      <div className="blob blob--sage home-hero__blob1" data-speed="-1.8"></div>
      <div className="blob blob--blush home-hero__blob2" data-speed="1.6"></div>
      <div className="blob blob--oat home-hero__blob3" data-speed="1.1"></div>
      <div className="wrap home-hero__inner">
        <h1 className="serif" data-split>The Future of Flushable Hygiene Starts Here</h1>
        <p className="home-hero__sub lead reveal">Plant-based flushable sanitary napkins and tissues engineered for superior performance, effortless disposal, and a cleaner planet. Designed for people. Built for nature.</p>
        <div className="home-hero__cta reveal">
          <a href="#khyora" className="btn" data-magnetic data-cursor="view"><span>Discover Khyora</span></a>
          <KLink to="/products" className="tlink" data-cursor="explore">Explore <span className="arrow">→</span></KLink>
        </div>
      </div>
      <div className="hero__scroll"><span className="ln"></span> Scroll to discover</div>
    </section>
  );
}
