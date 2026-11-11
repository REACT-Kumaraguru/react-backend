import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import './App.css';

import { SITE_META } from './components/projectCom/greenloopbattery/content';

// ================= Green Loop Batteries Components =================
import Navbar from './components/projectCom/greenloopbattery/Navbar';
import Hero from './components/projectCom/greenloopbattery/Hero';
import Problem from './components/projectCom/greenloopbattery/Problem';
import About from './components/projectCom/greenloopbattery/About';
import Solution from './components/projectCom/greenloopbattery/Solution';
import HowItWorks from './components/projectCom/greenloopbattery/HowItWorks';
import Features from './components/projectCom/greenloopbattery/Features';
import Technology from './components/projectCom/greenloopbattery/Technology';
import WhyGreenLoop from './components/projectCom/greenloopbattery/WhyGreenLoop';
import FutureVision from './components/projectCom/greenloopbattery/FutureVision';
import Impact from './components/projectCom/greenloopbattery/Impact';
import Contact from './components/projectCom/greenloopbattery/Contact';
import Footer from './components/projectCom/greenloopbattery/Footer';

export function GreenLoopSite() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 74;
      const pos = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: pos - navOffset, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F6F0] text-[#272C29] flex flex-col font-['Manrope'] antialiased selection:bg-[#DCE7D9] selection:text-[#183B2B]">
        {/* Sticky Navigation */}
        <Navbar />

        {/* Main Sections Narrative */}
        <main className="flex-grow">
          <Hero />
          <Problem />
          <About />
          <Solution />
          <HowItWorks />
          <Features />
          <Technology />
          <WhyGreenLoop />
          <FutureVision />
          <Impact />
          <Contact />
        </main>

        {/* Architectural Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

function App() {
  const slugRoute = SITE_META.routePath || `/${SITE_META.slug}`;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={slugRoute} replace />} />
        <Route path={slugRoute} element={<GreenLoopSite />} />
        <Route path="*" element={<Navigate to={slugRoute} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
