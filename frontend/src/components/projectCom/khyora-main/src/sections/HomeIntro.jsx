/* Home's sole content block. A compact, horizontally-arranged layout
   (heading + tags beside the body copy) so the page reads wide rather
   than spreading tall down the screen. */
export default function HomeIntro() {
  return (
    <section className="home-intro" id="khyora" data-screen-label="Home — Intro">
      <div className="blob blob--sage home-intro__blob1" data-speed="-1.4"></div>
      <div className="blob blob--oat home-intro__blob2" data-speed="1.2"></div>
      <div className="wrap home-intro__grid">
        <div className="home-intro__head reveal">
          <span className="eyebrow">Khyora</span>
          <h1 className="serif" data-split>Redefining Everyday Hygiene Through Nature</h1>
          <div className="sol-tags">
            <span>Plant-Based</span><span>Flushable</span><span>Biodegradable</span>
          </div>
        </div>
        <div className="home-intro__body">
          <p className="lead reveal">Khyora is a sustainable hygiene innovation company dedicated to transforming disposable hygiene products into environmentally responsible solutions. We believe the hygiene products people use every day should care for both people and the environment. We develop next-generation flushable hygiene products using plant-based fibres and biodegradable materials, delivering exceptional performance while eliminating long-term environmental waste.</p>
        </div>
      </div>
    </section>
  );
}
