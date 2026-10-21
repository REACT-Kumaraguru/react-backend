# Shrimp Feeder — drop-in folder

Self-contained, but this one **does need one small addition to your global
CSS** — the page uses a handful of Tailwind utility classes (`bg-ink`,
`text-accent`, `animate-cue`, `shadow-soft`, `max-w-site`, etc.) whose custom
color/animation *names* have to be registered with Tailwind once, globally,
before Tailwind will generate them. The **values** stay fully scoped to this
page — see below.

## What's inside
```
shrimpFeederCom/
  ShrimpFeederApp.jsx
  shrimp-feeder.css     ← all styles, scoped under .shrimp-feeder-page
  components/           ← Tilt, ScrollProgress, CountUp, HeroMotes, icons, motion.jsx
  sections/              ← Nav, Hero, Engineering, ProductCutaway, Footer, etc.
  data.js
ShrimpFeeder.page.jsx    ← thin wrapper you route to
public-assets/           ← pond/farm photos + team photos
```

## How to install
1. Copy `shrimpFeederCom/` into `src/components/projectCom/shrimpFeederCom/`.
2. Copy `ShrimpFeeder.page.jsx` into your pages folder, fixing the relative
   import paths if you move it.
3. Copy `public-assets/` into `public/shrimpfeeder-assets/` (or find/replace
   `/shrimpfeeder-assets/` across the copied files if you use a different
   path).
4. **Requires Tailwind v4** (`@theme inline { ... }` syntax). Add this block
   to your project's global CSS file (the one with `@import "tailwindcss";`)
   — anywhere at the top level, order doesn't matter:

   ```css
   @theme inline {
     --color-ink: var(--ink);
     --color-ink-2: var(--ink-2);
     --color-steel: var(--steel);
     --color-steel-soft: var(--steel-soft);
     --color-paper: var(--paper);
     --color-paper-2: var(--paper-2);
     --color-accent: var(--accent);
     --color-accent-br: var(--accent-br);
     --color-accent-ink: var(--accent-ink);
     --color-on-dark: var(--on-dark);
     --color-on-dark-mut: var(--on-dark-mut);
     --color-on-light: var(--on-light);
     --color-on-light-mut: var(--on-light-mut);

     --shadow-soft: 0 24px 60px -28px rgba(0, 0, 0, 0.55);
     --max-width-site: 1240px;
     --ease-smooth: cubic-bezier(0.22, 0.61, 0.36, 1);

     --animate-cue: sf2-cue 2.4s cubic-bezier(0.22, 0.61, 0.36, 1) infinite;
     --animate-spin-slow: sf2-spin 22s linear infinite;
     --animate-float: sf2-floatBob 8s ease-in-out infinite;
     --animate-glow: sf2-glowPulse 6s ease-in-out infinite;
   }
   @keyframes sf2-cue {
     0% { transform: translateY(0); }
     60%, 100% { transform: translateY(80px); }
   }
   @keyframes sf2-spin {
     to { transform: rotate(360deg); }
   }
   @keyframes sf2-floatBob {
     0%, 100% { transform: translateY(0); }
     50% { transform: translateY(-16px); }
   }
   @keyframes sf2-glowPulse {
     0%, 100% { opacity: .55; transform: scale(1); }
     50% { opacity: 1; transform: scale(1.06); }
   }
   ```

   **Why this is safe:** every `--color-*` entry points at a plain
   `var(--x)`, and `--x` (e.g. `--ink`, `--paper`) is only ever *defined*
   inside `.shrimp-feeder-page` in `shrimp-feeder.css`. So the utility class
   `bg-ink` exists everywhere in your app once you add this block, but it
   only *renders* the Shrimp Feeder colors on elements that sit inside this
   page — everywhere else the variable is simply unset. The `@keyframes` are
   prefixed `sf2-*` so they won't collide with any other animation in your
   app.

   **The only real risk:** if your app already uses the plain names `--ink`,
   `--paper`, `--accent`, etc. for something else at `:root` — rename them
   consistently in both this block and in `shrimp-feeder.css` if so.

5. Route to it, e.g.:
   ```jsx
   import ShrimpFeeder from './pages/projects/ShrimpFeeder';
   <Route path="/projects/shrimp-feeder" element={<ShrimpFeeder />} />
   ```

## Dependencies
Needs `framer-motion`. No GSAP/Lenis — this one is built entirely on
Framer Motion hooks, which clean themselves up automatically on unmount, so
there's nothing special to wire up for SPA navigation safety.
