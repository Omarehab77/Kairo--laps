import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Globe2, Settings2, Lightbulb } from 'lucide-react';

const WhyKairo = () => {
  const features = [
    { icon: <Bot className="w-5 h-5 sm:w-6 sm:h-6" />, title: 'AI First', description: 'Leverage cutting-edge AI technology', color: '#3B82F6' },
    { icon: <Globe2 className="w-5 h-5 sm:w-6 sm:h-6" />, title: 'Web Experts', description: 'Modern, scalable web solutions', color: '#06B6D4' },
    { icon: <Settings2 className="w-5 h-5 sm:w-6 sm:h-6" />, title: 'Automation', description: 'Streamline your workflow', color: '#8B5CF6' },
    { icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />, title: 'Innovation', description: 'Future-proof your business', color: '#EC4899' },
  ];

  return (
    <section id="about" className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Why <span className="gradient-text-smooth">KAIRO LABS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center cursor-pointer active:scale-[0.98]"
            >
              <div 
                className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 30% 20%, ${feature.color}10, transparent 70%)` }}
              />
              
              {/* Icon Container */}
              <div 
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${feature.color}15`, color: feature.color }}
              >
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 text-slate-800">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-xs sm:text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyKairo;