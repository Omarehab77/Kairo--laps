import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const floatingCards = [
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-3.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z"/>
          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-3.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z"/>
          <path d="M12 5h1M12 9h2M12 13h2M12 17h1M11 5h1M10 9h2M10 13h2M11 17h1"/>
        </svg>
      ),
      title: 'AI Solutions', 
      desc: 'Intelligent systems and AI-powered solutions for your business.',
      color: '#1E3A8A',
      accentColor: '#3B82F6',
      hologramColor: '#60A5FA',
      positionClass: 'top-[8%] left-[30%]',
      rotateX: 6,
      rotateY: -6,
      rotateZ: 2,
      zIndex: 10,
      floatDelay: 0,
      floatOffset: -10
    },
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>
          <path d="M12 2v20M2 12h20"/>
        </svg>
      ),
      title: 'Web Applications', 
      desc: 'Modern, fast and scalable web applications built for performance.',
      color: '#2563EB',
      accentColor: '#06B6D4',
      hologramColor: '#22D3EE',
      positionClass: 'bottom-[15%] left-[5%]',
      rotateX: 10,
      rotateY: 18,
      rotateZ: -4,
      zIndex: 9,
      floatDelay: 0.5,
      floatOffset: 8
    },
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.15a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
          <path d="M13 10l-4 4h3v3l4-4h-3v-3z" fill="currentColor"/>
        </svg>
      ),
      title: 'Automation Systems', 
      desc: 'Automate tasks and save valuable time with smart workflows.',
      color: '#7C3AED',
      accentColor: '#8B5CF6',
      hologramColor: '#A78BFA',
      positionClass: 'bottom-[10%] right-[5%]',
      rotateX: 8,
      rotateY: -14,
      rotateZ: 3,
      zIndex: 8,
      floatDelay: 1,
      floatOffset: -8
    },
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      {/* Animated Background Elements - Hidden on mobile for performance */}
      <div className="absolute inset-0 overflow-hidden hide-on-mobile">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-400/20 rounded-full blur-[100px] animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400/15 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
              className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 border border-gray-200/60 shadow-sm"
            >
              <motion.span 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-blue-500 rounded-full"
              />
              <span className="text-[9px] sm:text-[10px] font-semibold text-blue-600 tracking-wider uppercase">AI • WEB • AUTOMATION</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 80 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-slate-900 tracking-tight leading-[1.2]"
            >
              Building{' '}
              <motion.span 
                className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent inline-block"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% auto" }}
              >
                AI Solutions
              </motion.span>
              <br />
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Web Applications
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                & Automation Systems
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-slate-500 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed"
            >
              We turn ideas into products and help businesses automate, scale, and grow smarter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                View Projects 
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('contact')}
                className="border border-gray-300 bg-white/60 backdrop-blur-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm text-slate-700 hover:border-blue-400 hover:bg-white/80 transition-all duration-300"
              >
                Get in Touch
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - 3D Cards (Desktop only) */}
          <div className="hidden lg:block lg:col-span-6 relative h-[540px] w-full" style={{ perspective: '1300px' }}>
            
            {/* Multi-colored Glowing Orbs */}
            <motion.div
              animate={{ y: [0, -20, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] left-[10%] w-24 h-24 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)' }}
            />
            <motion.div
              animate={{ y: [0, 15, 0], x: [0, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[40%] right-[5%] w-28 h-28 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)' }}
            />
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[20%] left-[15%] w-20 h-20 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)' }}
            />
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, -8, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute top-[55%] right-[20%] w-16 h-16 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)' }}
            />

            {/* 3D Wireframe Cube */}
            <motion.div 
              animate={{ rotateX: 360, rotateY: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[15%] right-[10%] w-12 h-12 opacity-40 text-blue-400 pointer-events-none z-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 7v10M12 12v10M22 7v10"/>
              </svg>
            </motion.div>

            {/* Glass Cards with Full Animations */}
            {floatingCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateX: card.rotateX, rotateY: card.rotateY, rotateZ: card.rotateZ }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, card.floatOffset, 0]
                }}
                transition={{ 
                  opacity: { duration: 0.6, delay: card.floatDelay },
                  scale: { duration: 0.6, delay: card.floatDelay },
                  y: { repeat: Infinity, duration: 5 + index, ease: "easeInOut", delay: card.floatDelay }
                }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateX: 0, 
                  rotateY: 0, 
                  rotateZ: 0,
                  y: -15,
                  boxShadow: '0 30px 50px rgba(15,23,42,0.15), inset 0 1px 2px rgba(255,255,255,0.8)',
                  transition: { duration: 0.25, ease: "easeOut" } 
                }}
                className={`absolute ${card.positionClass} p-4 w-[235px] rounded-2xl cursor-pointer group`}
                style={{
                  zIndex: card.zIndex,
                  transformStyle: 'preserve-3d',
                  background: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: `1px solid ${card.accentColor}25`,
                  boxShadow: '0 20px 35px -12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)'
                }}
              >
                {/* Animated Shine Overlay */}
                <motion.div 
                  className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
                </motion.div>

                {/* Hologram Circle with Pulse */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                  className="absolute -top-6 -right-6 w-16 h-16 rounded-full"
                  style={{ background: `radial-gradient(circle, ${card.hologramColor} 0%, transparent 70%)` }}
                />
                
                {/* Background Ambient Glow on Hover */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 20%, ${card.accentColor}10, transparent 70%)` }}
                />

                {/* Decorative Line Left */}
                <div 
                  className="absolute top-4 left-0 w-1 h-8 rounded-r-full"
                  style={{ background: card.accentColor }}
                />
                
                {/* Small Color Dot */}
                <motion.div 
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{ background: card.accentColor }}
                />

                {/* Icon Container with Rotate Animation */}
                <motion.div 
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-10 h-10 rounded-xl bg-white shadow-md flex items-center justify-center mb-3 relative overflow-hidden"
                  style={{ 
                    boxShadow: `0 2px 8px ${card.color}20`,
                    color: card.color
                  }}
                >
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{ background: `radial-gradient(circle, ${card.color} 0%, transparent 70%)` }}
                  />
                  {card.icon}
                </motion.div>
                
                {/* Title */}
                <h3 className="text-[15px] font-bold mb-1" style={{ color: card.color }}>
                  {card.title}
                </h3>
                
                {/* Decorative Underline */}
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: 32 }}
                  transition={{ delay: card.floatDelay + 0.3, duration: 0.5 }}
                  className="h-0.5 rounded-full mb-2"
                  style={{ background: card.accentColor }}
                />
                
                {/* Description */}
                <p className="text-slate-500 text-[11px] leading-relaxed mb-3">
                  {card.desc}
                </p>

                {/* Arrow Button */}
                <motion.div 
                  whileHover={{ x: 4, y: -4 }}
                  className="w-6 h-6 rounded-full bg-white border border-gray-100 flex items-center justify-center ml-auto text-xs font-bold shadow-sm transition-all"
                  style={{ color: card.accentColor, boxShadow: `0 2px 6px ${card.accentColor}15` }}
                >
                  ↗
                </motion.div>

                {/* Bottom Glow */}
                <div 
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full opacity-40"
                  style={{ background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)` }}
                />

                {/* Floating Particle Effect */}
                <motion.div
                  animate={{ y: [-10, -20, -10], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="absolute -top-4 left-1/2 w-1 h-1 rounded-full"
                  style={{ background: card.accentColor }}
                />
              </motion.div>
            ))}

            {/* Glowing Podium Base */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[340px] h-[35px] bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-cyan-400/30 backdrop-blur-md rounded-full border border-white/40 shadow-lg z-0"
            />
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[280px] h-[20px] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-md rounded-full"
            />
            <div className="absolute bottom-[7%] left-1/2 -translate-x-1/2 w-[220px] h-[10px] bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 blur-lg rounded-full" />
          </div>

          {/* Mobile Cards - Simple grid layout for phones */}
          <div className="lg:hidden mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm"
                  style={{ borderTop: `3px solid ${card.accentColor}` }}
                >
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${card.accentColor}15`, color: card.accentColor }}
                  >
                    {card.icon}
                  </div>
                  <h3 className="text-base font-bold mb-1" style={{ color: card.color }}>
                    {card.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;