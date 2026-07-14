import { useEffect, useState } from "react";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#applications", label: "Applications" },
  { href: "#technology", label: "Technology" },
  { href: "#vision", label: "Vision" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled
            ? "glass rounded-full border border-border/60 px-4 py-2"
            : ""
        }`}
        style={scrolled ? { maxWidth: "min(72rem, calc(100% - 2rem))" } : undefined}
      >
        <div className="flex flex-1">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-[0.2em]">
            <span className="relative inline-block h-2 w-2 rounded-full bg-primary gold-glow" />
            THERBEL
          </a>
        </div>
        <nav className="hidden flex-none items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden flex-1 md:block" />

      </div>
    </header>
  );
}
