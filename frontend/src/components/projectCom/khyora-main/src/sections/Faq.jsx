import { FAQ } from './data.js';

export default function Faq() {
  return (
    <section className="faq" id="faq" data-screen-label="FAQ">
      <div className="wrap faq__grid">
        <h2 className="serif" data-split>Everything you want to know.</h2>
        <div className="acc" id="acc">
          {FAQ.map(([q, a]) => (
            <div className="acc__item" key={q}>
              <button className="acc__q" data-cursor="" aria-expanded="false"><span>{q}</span><span className="acc__icon"></span></button>
              <div className="acc__a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
