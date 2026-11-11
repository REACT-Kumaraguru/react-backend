import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_CONTENT, SITE_META } from './content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const trackedSections = [
        'hero',
        'problem',
        'about',
        'solution',
        'how-it-works',
        'features',
        'technology',
        'why-green-loop',
        'roadmap',
        'impact',
        'contact'
      ];
      const scrollPos = window.scrollY + 160;

      for (let i = trackedSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(trackedSections[i]);
        if (el && el.offsetTop <= scrollPos) {
          const current = trackedSections[i];
          // Map intermediate narrative sections to nearest nav anchor if not directly in navbar
          if (current === 'about') {
            setActiveSection('problem');
          } else if (current === 'why-green-loop') {
            setActiveSection('technology');
          } else {
            setActiveSection(current);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F6F0]/95 backdrop-blur-md border-b border-[#272C29]/10 py-3 shadow-[0_2px_16px_rgba(24,59,43,0.05)]'
          : 'bg-[#F7F6F0]/92 backdrop-blur-sm py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo & Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleSmoothScroll(e, '#hero')}
            className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B] rounded-sm"
            aria-label={`${SITE_META.fullBrand} Home`}
          >
            <div className="w-8 h-8 rounded-sm border border-[#183B2B]/20 bg-[#183B2B] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#477A55]">
              <svg
                className="w-4 h-4 text-[#F7F6F0]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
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
              <span className="font-bold tracking-tight text-[#272C29] text-sm sm:text-base font-['Manrope']">
                {SITE_META.brandName}
              </span>
              <span className="font-technical text-[8.5px] tracking-[0.2em] text-[#477A55] uppercase mt-0.5">
                {SITE_META.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary Navigation">
            {NAV_CONTENT.links.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`relative px-2 xl:px-2.5 py-1.5 text-[11.5px] xl:text-xs font-medium whitespace-nowrap transition-colors duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B] ${
                    isActive
                      ? 'text-[#183B2B] font-semibold'
                      : 'text-[#272C29]/75 hover:text-[#183B2B]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-[1.5px] bg-[#183B2B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Header CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={NAV_CONTENT.cta.href}
              onClick={(e) => handleSmoothScroll(e, NAV_CONTENT.cta.href)}
              className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold tracking-wide text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
            >
              <span>{NAV_CONTENT.cta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-md border border-[#272C29]/15 text-[#272C29] hover:bg-[#E8E9E3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183B2B]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[57px] max-h-[calc(100vh-57px)] overflow-y-auto bg-[#F7F6F0] border-b border-[#272C29]/15 px-5 py-5 shadow-xl gl-fade-in">
          <nav className="flex flex-col divide-y divide-[#272C29]/10" aria-label="Mobile Navigation">
            {NAV_CONTENT.links.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`py-3 text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#183B2B] font-semibold' : 'text-[#272C29]/80 hover:text-[#183B2B]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#183B2B]" />}
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href={NAV_CONTENT.cta.href}
                onClick={(e) => handleSmoothScroll(e, NAV_CONTENT.cta.href)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold text-[#F7F6F0] bg-[#183B2B] hover:bg-[#477A55] transition-colors"
              >
                <span>{NAV_CONTENT.cta.label}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
