import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Share2, Lightbulb, TrendingUp } from 'lucide-react';

const Trust = () => {
  const cards = [
    {
      icon: <Building2 className="w-4 h-4 sm:w-5 sm:h-5" />,
      title: 'Building in Public',
      description: 'We share our journey openly and transparently with our community.',
      color: '#3B82F6',
      delay: 0
    },
    {
      icon: <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />,
      title: 'Sharing our Journey',
      description: 'Growing and learning together with our community every day.',
      color: '#06B6D4',
      delay: 0.1
    },
    {
      icon: <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5" />,
      title: 'Creating Real Products',
      description: 'Solving real problems with practical, innovative solutions.',
      color: '#8B5CF6',
      delay: 0.2
    },
    {
      icon: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />,
      title: 'Continuous Growth',
      description: 'Constantly improving and evolving our products and skills.',
      color: '#EC4899',
      delay: 0.3
    },
  ];

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay, duration: 0.5, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2, margin: "-50px" }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-4 sm:p-5 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer active:scale-[0.98]"
            >
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 30% 20%, ${card.color}10, transparent 70%)` }}
              />
              
              {/* Icon Container */}
              <div 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${card.color}15`, color: card.color }}
              >
                {card.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-sm sm:text-base font-semibold mb-1 text-slate-800">
                {card.title}
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;