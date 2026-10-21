import { Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import Home from './pages/Home.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import SanitaryPadPage from './pages/SanitaryPadPage.jsx';
import TissuePage from './pages/TissuePage.jsx';
import TeamPage from './pages/TeamPage.jsx';
import FaqPage from './pages/FaqPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* Route paths are relative (no leading "/") so the same table resolves both at
   the site root and under a mount point like /projects/khyora/*.
   `.khyora-page` is the scope every Khyora style is nested under — without this
   wrapper the design system's rules simply don't apply. */
export default function App() {
  return (
    <div className="khyora-page">
      <ScrollToTop />
      <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="products/flushable-sanitary-pad" element={<SanitaryPadPage />} />
        <Route path="products/flushable-tissue" element={<TissuePage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="faq" element={<FaqPage />} />
      </Routes>
    </div>
  );
}
