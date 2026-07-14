import KLink from '../khyoraBase.jsx';

const PRODUCTS = [
  {
    slug: 'flushable-sanitary-pad',
    name: 'Flushable Sanitary Napkin',
    blurb: 'Built using natural plant fibers, bio-based absorbent materials, and biodegradable backsheet technology, our sanitary napkins provide excellent absorbency, comfort, leak protection, and rapid disintegration after disposal under suitable flushing conditions.',
    image: '/khyora-assets/topsheet.png',
  },
  {
    slug: 'flushable-tissue',
    name: 'Flushable Tissue',
    blurb: 'Built using natural plant fibers derived from water hyacinth, our flushable tissues provide excellent softness, absorbency, strength during use, and rapid disintegration after disposal under suitable flushing conditions.',
    image: '/khyora-assets/tissue3.png',
  },
];

export default function ProductListing() {
  return (
    <section className="product-listing" data-screen-label="Product">
      <div className="wrap">
        <div className="reveal"><span className="eyebrow" style={{ justifyContent: 'center' }}>Our Products</span></div>
        <h2 className="serif" data-split>Two Ways We're Reimagining Everyday Care.</h2>
        <p className="lead reveal">Flushable, bio-based, plastic-free - explore the Khyora product line.</p>
      </div>
      <div className="wrap">
        <div className="plist">
          {PRODUCTS.map((p) => (
            <article className="plist__card reveal" key={p.slug}>
              <div className="plist__media"><img src={p.image} alt={p.name} /></div>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
              <KLink to={`/products/${p.slug}`} className="btn btn--ghost" data-cursor="view"><span>Know More</span></KLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
