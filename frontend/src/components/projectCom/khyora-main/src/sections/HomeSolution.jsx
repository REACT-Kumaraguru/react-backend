import KLink from '../khyoraBase.jsx';

/* Closing "Our Solution" statement for Home, followed by a two-up
   summary of both products, with a CTA into the product listing —
   the last thing a visitor sees before the footer. */
export default function HomeSolution() {
  return (
    <section className="home-solution" data-screen-label="Home — Solution">
      <div className="wrap home-solution__inner">
        <div className="reveal"><span className="eyebrow">Our Solution</span></div>
        <p className="lead reveal">Khyora combines material science with sustainable innovation to develop next-generation hygiene products. By turning underutilized natural resources into high-value materials, we are changing how everyday hygiene products are designed and manufactured.</p>

        <div className="home-solution__products">
          <div className="reveal">
            <h4>Flushable Sanitary Napkins</h4>
            <p>A high-performance sanitary pad engineered for comfort, protection, and effortless disposal.</p>
          </div>
          <div className="reveal">
            <h4>Flushable Tissues</h4>
            <p>A bio-based tissue engineered for softness, strength, absorbency, and responsible disposal.</p>
          </div>
        </div>

        <KLink to="/products" className="btn" data-magnetic data-cursor="view"><span>View Products</span></KLink>
      </div>
    </section>
  );
}
