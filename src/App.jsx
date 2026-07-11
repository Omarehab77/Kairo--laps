import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import WhyKairo from './components/WhyKairo';
import Projects from './components/Projects';
import Process from './components/Process';
import TechStack from './components/TechStack';
import Timeline from './components/Timeline';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact.jsx';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Enhanced animation observer that repeats every time section comes into view
  useEffect(() => {
    const sections = document.querySelectorAll('.section-transition');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Add slight delay for staggered children animations
            const children = entry.target.querySelectorAll('.stagger-item');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('visible');
              }, index * 100);
            });
          } else {
            entry.target.classList.remove('visible');
            const children = entry.target.querySelectorAll('.stagger-item');
            children.forEach((child) => {
              child.classList.remove('visible');
            });
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <div className="animated-bg" />
      <div className="floating-orb orb-1" />
      <div className="floating-orb orb-2" />
      <div className="floating-orb orb-3" />
      <div className="floating-orb orb-4" />

      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <CursorGlow />

      <Navbar />
      <main>
        <div className="section-transition"><Hero /></div>
        <div className="section-transition"><Trust /></div>
        <div className="section-transition"><Services /></div>
        <div className="section-transition"><WhyKairo /></div>
        <div className="section-transition"><Projects /></div>
        <div className="section-transition"><Process /></div>
        <div className="section-transition"><TechStack /></div>
        <div className="section-transition"><Timeline /></div>
        <div className="section-transition"><Stats /></div>
        <div className="section-transition"><Testimonials /></div>
        <div className="section-transition"><FAQ /></div>
        <div className="section-transition"><Contact /></div>
        <div className="section-transition"><CTA /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;