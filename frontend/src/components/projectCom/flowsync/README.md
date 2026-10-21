# FlowSync — drop-in folder

Self-contained, with two things that are specific to this one because it's
a **multi-page** mini-site (Home / How It Works / Benefits / Applications),
not a single page like the other two:

1. It needs to be mounted on a **wildcard route** so its own internal pages
   can be reached.
2. Its internal `<Link>`s are hard-coded to `/projects/flowsync/...` — if you
   mount it at a different base path, you need to find/replace that prefix.

## What's inside
```
flowSyncCom/
  FlowSyncApp.jsx      ← has its own <Routes> for the 4 subpages
  flowsync.css         ← all styles, scoped under .flowsync-page
  shared.jsx           ← Nav, Footer, ScrollManager, the useInteractions hook
  pages/               ← Home.jsx, HowItWorks.jsx, Benefits.jsx, Applications.jsx
FlowSync.page.jsx       ← thin wrapper you route to
public-assets/          ← team photos + architecture/wearable diagrams
```

## How to install
1. Copy `flowSyncCom/` into `src/components/projectCom/flowSyncCom/`.
2. Copy `FlowSync.page.jsx` into your pages folder, fixing relative imports
   if you move it.
3. Copy `public-assets/` into `public/flowsync-assets/` (or find/replace
   `/flowsync-assets/` across the copied files).
4. **Mount it on a wildcard route**, because `FlowSyncApp.jsx` renders its
   own nested `<Routes>` for the 4 subpages:
   ```jsx
   import FlowSync from './pages/projects/FlowSync';
   <Route path="/projects/flowsync/*" element={<FlowSync />} />
   ```
   This has to be `/*` (or whatever base path you pick, `+ /*`), not a plain
   path — otherwise only the home view will ever render and the subpages
   will 404.

5. **If you mount it at a path other than `/projects/flowsync`**, update the
   prefix in two places:
   - `shared.jsx` — the `navLinks` array (5 entries) and 2 `<Link to="...">`
     calls in the nav/mobile menu
   - `pages/Applications.jsx`, `pages/Benefits.jsx`, `pages/Home.jsx`,
     `pages/HowItWorks.jsx` — one `<Link to="/projects/flowsync/...">` each

   This is needed because React Router's `<Link to="/x">` is always resolved
   from the site root, even when the component is mounted deep in a nested
   route — unlike `<Route path>` matching, which *is* relative. If you skip
   this step the nav will work but every `<Link>` click will send the user
   to a 404 at the site root instead of staying inside FlowSync.

6. Optional: only the `font-display` Tailwind utility class is used by this
   project (everything else is plain CSS). If you want it to render with
   "Space Grotesk" rather than falling through to your default sans font,
   add this once to your global CSS (Tailwind v4 syntax):
   ```css
   @theme inline {
     --font-display: var(--flw-display, "Space Grotesk", system-ui, sans-serif);
   }
   ```
   This is additive-only and safe — `font-display` isn't a Tailwind default
   key so nothing else could already be using it. `font-mono` (which *is* a
   Tailwind default, and likely used elsewhere in your app) is deliberately
   **not** touched globally — `flowsync.css` already has a scoped override
   for it at the bottom of the file (`.flowsync-page .font-mono { ... }`),
   so you don't need to do anything for that one.

## Dependencies
Needs `react-router-dom` (v6.4+ for nested `<Routes>`/`useLocation`, this was
built against v7). No Tailwind color/shadow tokens to register, no
GSAP/Lenis, no Framer Motion — animation is handled with plain CSS
transitions/keyframes plus `IntersectionObserver`-driven reveal classes,
already wired up with proper cleanup in `shared.jsx`'s `useInteractions`
hook (safe to mount/unmount repeatedly in an SPA router).
