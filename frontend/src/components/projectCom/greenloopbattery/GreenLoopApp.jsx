import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import './greenloop.css';

import Navbar from './Navbar';
import Hero from './Hero';
import Problem from './Problem';
import About from './About';
import Solution from './Solution';
import HowItWorks from './HowItWorks';
import Features from './Features';
import Technology from './Technology';
import WhyGreenLoop from './WhyGreenLoop';
import FutureVision from './FutureVision';
import Impact from './Impact';
import Contact from './Contact';
import Footer from './Footer';

export default function GreenLoopApp() {
  const { hash } = useLocation();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Green Loop Batteries | Circular EV Battery Management';
    return () => {
      document.title = prevTitle;
    };
  }, []);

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
      <div className="greenloop-page min-h-screen bg-[#F7F6F0] text-[#272C29] flex flex-col font-['Manrope'] antialiased selection:bg-[#DCE7D9] selection:text-[#183B2B]">
        <Navbar />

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

        <Footer />
      </div>
    </MotionConfig>
  );
}

