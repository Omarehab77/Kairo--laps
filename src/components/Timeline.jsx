import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Mic, Utensils, Sparkles } from 'lucide-react';

const Timeline = () => {
  const events = [
    { icon: <Rocket className="w-3 h-3 sm:w-4 sm:h-4" />, title: 'KAIRO LABS Launch', date: '2026', color: '#3B82F6' },
    { icon: <Mic className="w-3 h-3 sm:w-4 sm:h-4" />, title: 'Nova Assistant', date: '2026', color: '#06B6D4' },
    { icon: <Utensils className="w-3 h-3 sm:w-4 sm:h-4" />, title: 'Restaurant Demo', date: '2026', color: '#8B5CF6' },
    { icon: <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />, title: 'Future Products', date: 'Coming Soon', color: '#EC4899' },
  ];

  return (
    <section id="journey" className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Our Journey</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Build in <span className="gradient-text-smooth">Public</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector Line - Hidden on mobile */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 hidden md:block" />
          
          {/* Timeline Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: false, amount: 0.2 }}
                className="relative text-center group"
              >
                {/* Icon Circle */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-3 relative z-10 shadow-lg group-hover:shadow-xl transition-all"
                >
                  {event.icon}
                </motion.div>
                
                {/* Connector lines between items - Hidden on mobile */}
                <div className="hidden md:block absolute top-5 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-500/30 to-purple-500/30 -z-0" 
                  style={{ 
                    left: index === events.length - 1 ? 'auto' : '50%', 
                    right: index === 0 ? '50%' : 'auto', 
                    width: index === 0 || index === events.length - 1 ? '50%' : '100%',
                    display: index === events.length - 1 ? 'none' : 'block'
                  }} 
                />
                
                {/* Title */}
                <h3 className="font-semibold text-slate-800 text-xs sm:text-sm px-2">
                  {event.title}
                </h3>
                
                {/* Date */}
                <p className="text-slate-500 text-[10px] sm:text-xs mt-1">
                  {event.date}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;