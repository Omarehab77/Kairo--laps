import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageCircle, Globe, Settings, Cloud, Link, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Brain className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'AI Solutions', description: 'Custom AI assistants, chatbots, and intelligent workflows tailored to your business.', color: '#3B82F6' },
    { icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'AI Chatbots', description: 'Smart conversational agents for customer support and engagement.', color: '#06B6D4' },
    { icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'Web Applications', description: 'Modern, fast and scalable web applications for any industry.', color: '#8B5CF6' },
    { icon: <Settings className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'Automation Systems', description: 'Streamline operations with intelligent automation workflows.', color: '#EC4899' },
    { icon: <Cloud className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'SaaS Development', description: 'End-to-end SaaS platform development and deployment.', color: '#F59E0B' },
    { icon: <Link className="w-4 h-4 sm:w-5 sm:h-5" />, title: 'API Integrations', description: 'Seamless integration with third-party services and APIs.', color: '#10B981' },
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-3 md:mb-4">
            Our <span className="gradient-text-smooth">Services</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base px-4">
            Comprehensive solutions to help your business grow and scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-[0.98]"
            >
              <div 
                className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 30% 20%, ${service.color}10, transparent 70%)` }}
              />
              
              {/* Icon Container */}
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300"
                style={{ background: `${service.color}15`, color: service.color }}
              >
                {service.icon}
              </motion.div>
              
              {/* Title */}
              <h3 className="text-base sm:text-lg font-semibold mb-1.5 sm:mb-2 text-slate-800">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                {service.description}
              </p>
              
              {/* Learn More Link */}
              <motion.div 
                whileHover={{ x: 4 }}
                whileTap={{ x: 2 }}
                className="flex items-center text-xs sm:text-sm font-medium transition-all duration-300" 
                style={{ color: service.color }}
              >
                Learn more <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;