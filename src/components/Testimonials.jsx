import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ahmed Hassan',
      content: 'KAIRO LABS transformed our business with their AI solutions. Incredible team to work with!',
      rating: 5,
      color: '#3B82F6'
    },
    {
      name: 'Sarah Mohamed',
      content: 'The automation systems they built saved us countless hours. Highly recommended!',
      rating: 5,
      color: '#06B6D4'
    },
    {
      name: 'Omar Khalid',
      content: 'Professional, creative, and technically excellent. A true partner in our success.',
      rating: 5,
      color: '#8B5CF6'
    },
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
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            What <span className="gradient-text-smooth">Clients Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-[0.98]"
            >
              <div 
                className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 30% 20%, ${testimonial.color}10, transparent 70%)` }}
              />
              
              {/* Stars */}
              <div className="flex gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              
              {/* Testimonial Content */}
              <p className="text-slate-600 mb-3 sm:mb-4 italic text-xs sm:text-sm leading-relaxed">
                "{testimonial.content}"
              </p>
              
              {/* Client Name */}
              <div>
                <p className="font-semibold text-slate-800 text-sm sm:text-base">
                  {testimonial.name}
                </p>
                {testimonial.role && (
                  <p className="text-slate-500 text-xs">{testimonial.role}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;