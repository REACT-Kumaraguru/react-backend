import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import KLink from '../khyoraBase.jsx';
import SectionLink from './SectionLink.jsx';
import { SECTIONS } from '../sections/routes.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const scrollToTop = () => window.scrollTo(0, 0);
  const close = () => setOpen(false);
  const closeAndScrollToTop = () => { setOpen(false); scrollToTop(); };

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <nav className={`nav${open ? ' nav--open' : ''}`} id="nav" data-screen-label="Nav">
      <KLink to="/" className="nav__brand" data-cursor="home" onClick={closeAndScrollToTop}>Khyora</KLink>
      <div className="nav__links">
        {SECTIONS.map(({ label, path }) => (
          <SectionLink key={label} path={path} onClick={scrollToTop}>{label}</SectionLink>
        ))}
      </div>
      <a href="#contact" className="btn nav__cta" data-magnetic data-cursor="" onClick={close}>
        <span>Contact</span>
      </a>
      <button
        type="button"
        className="nav__burger"
        id="burger"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span></span><span></span><span></span>
      </button>

      <div className="nav__mobile" aria-hidden={!open}>
        {SECTIONS.map(({ label, path }) => (
          <SectionLink key={label} path={path} onClick={closeAndScrollToTop}>{label}</SectionLink>
        ))}
        <a href="#contact" className="btn nav__mobile-cta" data-cursor="" onClick={close}>
          <span>Contact</span>
        </a>
      </div>
    </nav>
  );
}
