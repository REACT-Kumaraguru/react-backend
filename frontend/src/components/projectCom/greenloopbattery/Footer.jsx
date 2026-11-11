import React from 'react';
import { ArrowUp } from 'lucide-react';
import { FOOTER_CONTENT, NAV_CONTENT, SITE_META } from './content';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 74;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#183B2B] text-[#F7F6F0] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F7F6F0]/15">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm border border-[#DCE7D9]/25 bg-[#122D20] flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-[#F7F6F0]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19.5 11.5A7.5 7.5 0 0 0 6.7 6.2" />
                  <path d="M4.5 12.5A7.5 7.5 0 0 0 17.3 17.8" />
                  <polyline points="6.5 3.5 6.5 6.5 9.5 6.5" />
                  <polyline points="17.5 20.5 17.5 17.5 14.5 17.5" />
                  <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#DCE7D9" stroke="none" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold tracking-tight text-[#F7F6F0] text-base">
                  {SITE_META.fullBrand}
                </span>
                <span className="font-technical text-[9px] tracking-[0.2em] text-[#DCE7D9]/75 uppercase mt-1">
                  {FOOTER_CONTENT.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#DCE7D9]/85 leading-relaxed max-w-sm">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Section Links */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#DCE7D9]/70">
              Sections
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {NAV_CONTENT.links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-[#DCE7D9]/80 hover:text-[#F7F6F0] transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#DCE7D9]/70">
              Contact
            </h2>
            <div className="font-technical text-xs text-[#DCE7D9]/85 space-y-2.5">
              <div>
                <span className="block text-[10px] text-[#DCE7D9]/55 uppercase">Email</span>
                <a
                  href={`mailto:${FOOTER_CONTENT.emailPlaceholder}`}
                  className="hover:text-[#F7F6F0] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F0]"
                >
                  {FOOTER_CONTENT.emailPlaceholder}
                </a>
              </div>
              <div>
                <span className="block text-[10px] text-[#DCE7D9]/55 uppercase">LinkedIn</span>
                <a
                  href={FOOTER_CONTENT.socialPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F6F0] underline underline-offset-4 break-all transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F0]"
                >
                  {FOOTER_CONTENT.socialDisplay || FOOTER_CONTENT.socialPlaceholder}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-technical text-[#DCE7D9]/70">
          <div>
            © {new Date().getFullYear()} {SITE_META.fullBrand}. All rights reserved.
          </div>

          <div>{FOOTER_CONTENT.tagline}</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#F7F6F0]/20 text-[#DCE7D9] hover:bg-[#DCE7D9] hover:text-[#183B2B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F0]"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
