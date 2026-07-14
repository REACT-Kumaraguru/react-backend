import { Fragment, useState } from 'react';
import { TEAM } from './data.js';

export default function Team() {
  const [active, setActive] = useState(0);

  return (
    <section className="team" id="team" data-screen-label="Team">
      <div className="wrap">
        <div className="team__head">
          <div className="reveal"><span className="eyebrow">The People Behind Khyora</span></div>
          <h2 className="serif" data-split>Meet the team.</h2>
          <p className="lead reveal" style={{ maxWidth: '62ch' }}>Meet the passionate innovators developing sustainable hygiene solutions through research, engineering, and environmental responsibility.</p>
        </div>
        <div className="taccordion reveal">
          {TEAM.map(([name, role, photo, bio], i) => (
            <Fragment key={name}>
              <button
                type="button"
                className="tpanel"
                data-active={active === i}
                onClick={() => setActive(i)}
                aria-label={`Show ${name}`}
                data-cursor="view"
              >
                <img className="tpanel__img" src={photo} alt={name} loading="lazy" />
                <span className="tpanel__name">{name}</span>
              </button>
              <div className="tcard" data-open={active === i} aria-hidden={active !== i}>
                <div className="tcard__inner">
                  <span className="tcard__mark" aria-hidden="true">&rdquo;</span>
                  <h4>{name}</h4>
                  <span className="tcard__role">{role}</span>
                  <p>{bio}</p>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
