import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Palette, Code, Rocket } from 'lucide-react';

const Process = () => {
  const steps = [
    { icon: <Lightbulb className="w-5 h-5 md:w-6 md:h-6" />, title: 'Understand', description: 'Deep dive into your business needs' },
    { icon: <Palette className="w-5 h-5 md:w-6 md:h-6" />, title: 'Design', description: 'Create beautiful, intuitive interfaces' },
    { icon: <Code className="w-5 h-5 md:w-6 md:h-6" />, title: 'Build', description: 'Develop robust, scalable solutions' },
    { icon: <Rocket className="w-5 h-5 md:w-6 md:h-6" />, title: 'Launch', description: 'Deploy and iterate for success' },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Our Process</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            How <span className="gradient-text-smooth">We Work</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector Line - hidden on mobile */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600/20 via-blue-600 to-indigo-600/20 hidden md:block" />
          
          {/* Process Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: false, amount: 0.2 }}
                className="text-center relative group"
              >
                <div className="relative z-10">
                  {/* Icon Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg group-hover:shadow-xl transition-all"
                  >
                    {step.icon}
                  </motion.div>
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center text-blue-600 font-bold text-xs sm:text-sm shadow-md">
                    {index + 1}
                  </div>
                </div>
                
                {/* Step Title */}
                <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-slate-800">
                  {step.title}
                </h3>
                
                {/* Step Description */}
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;