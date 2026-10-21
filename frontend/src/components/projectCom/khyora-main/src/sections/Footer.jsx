import SectionLink from '../components/SectionLink.jsx';
import { SECTIONS } from './routes.js';

const DEFAULT_CLOSING_STATEMENT = "Building the next generation of sustainable hygiene through biodegradable, flushable innovation.";

export default function Footer({ closingStatement = DEFAULT_CLOSING_STATEMENT }) {
  return (
    <footer className="footer" id="contact" data-screen-label="Contact / Footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand reveal">
            <div className="footer__logo serif">Khyora</div>
            <p className="footer__close">{closingStatement}</p>
            <div className="footer__contact">
              <a href="mailto:info.khyora@gmail.com" data-cursor="email">Email: <strong>info.khyora@gmail.com</strong></a>
              <a href="tel:9976139198" data-cursor="call">Phone: <strong>9976139198</strong></a>
            </div>
          </div>
          <div className="footer__col reveal">
            <h5>Explore</h5>
            {SECTIONS.map(({ label, path }) => (
              <SectionLink key={label} path={path} data-cursor="">{label}</SectionLink>
            ))}
          </div>
          <div className="footer__col reveal">
            <h5>Follow the Journey</h5>
            <div className="footer__social">
              <a href="https://www.linkedin.com/company/khyora-startup/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor="">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9z" /></svg>
              </a>
            </div>
            <span className="footer__handle">@KHYORA</span>
          </div>
        </div>
      </div>
      <div className="footer__word"><span className="wm">Khyora — Khyora — Khyora — Khyora — </span></div>
      <div className="wrap">
        <div className="footer__legal">
          <span>© 2026 Khyora. All rights reserved.</span>
          <span><a href="#" data-cursor="">Privacy</a><a href="#" data-cursor="">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
