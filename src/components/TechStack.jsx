import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
  const technologies = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB',
    'Python', 'OpenAI', 'Docker', 'n8n', 'Tailwind', 'Framer Motion', 
    'Machine Learning', 'Deep Learning', 'Computer Vision'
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
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Tech Stack</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Technologies <span className="gradient-text-smooth">We Use</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02, duration: 0.3 }}
              viewport={{ once: false, amount: 0.1 }}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-white/70 backdrop-blur-sm border border-gray-200 shadow-sm cursor-pointer transition-all active:scale-95"
            >
              <span className="font-medium text-slate-700 text-xs sm:text-sm whitespace-nowrap">
                {tech}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;