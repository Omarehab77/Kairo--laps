import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: 'Nova Virtual Assistant V1',
      features: ['Voice Commands', 'Smart Responses', 'Information Search', 'Application Control'],
      image: '/images/nova.png',
      color: '#3B82F6',
      gradient: 'from-blue-500/20 to-indigo-500/20',
      details: 'Nova is an intelligent virtual assistant that helps users with daily tasks, voice commands, and smart home control. Built with cutting-edge AI technology.',
      icon: '🎙️'
    },
    {
      title: 'Restaurant Automation Demo',
      features: ['Website + AI Chatbot', '24/7 Customer Support', 'Smarter Customer Experience', 'Reservation System'],
      image: '/images/Restaurant Automation Demo.png',
      color: '#06B6D4',
      gradient: 'from-cyan-500/20 to-blue-500/20',
      details: 'Complete restaurant automation solution with AI chatbot for orders, reservations, and customer support. Streamlines operations and enhances customer experience.',
      icon: '🍽️'
    },
    {
      title: 'More Coming Soon',
      features: ['Building in Public 🚀', 'Stay tuned for updates', 'Exciting products ahead', 'Join our journey'],
      image: '/images/sonn.png',
      color: '#8B5CF6',
      gradient: 'from-purple-500/20 to-pink-500/20',
      details: 'We are working on amazing new products. Follow our journey to see what\'s next!',
      icon: '✨',
      isComingSoon: true
    },
  ];

  const ProjectModal = ({ project, onClose }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-[92%] sm:max-w-[90%] md:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}80)` }}
        />
        
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 active:bg-black/30 transition-colors flex items-center justify-center backdrop-blur-sm"
        >
          <X className="w-4 h-4 text-slate-800" />
        </button>
        
        {project.image && (
          <div className="relative h-36 sm:h-40 md:h-48 overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            {project.isComingSoon && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="px-3 py-1.5 md:px-4 md:py-2 bg-white/90 backdrop-blur-sm rounded-full text-purple-600 font-semibold text-xs md:text-sm">
                  Coming Soon
                </span>
              </div>
            )}
          </div>
        )}
        
        <div className="p-4 sm:p-5 md:p-6">
          {!project.image && (
            <div className="text-3xl sm:text-4xl md:text-6xl mb-3 sm:mb-4">{project.icon}</div>
          )}
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4" style={{ color: project.color }}>
            {project.title}
          </h3>
          <p className="text-slate-600 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm md:text-base">
            {project.details}
          </p>
          <div className="space-y-2">
            <p className="font-semibold text-slate-700 text-xs sm:text-sm mb-2">Key Features:</p>
            {project.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-slate-500 text-xs sm:text-sm"
              >
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                <span className="break-words">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <section id="projects" className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center mb-8 md:mb-12"
          >
            <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
              Featured <span className="gradient-text-smooth">Projects</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedProject(project)}
                className="relative group cursor-pointer rounded-xl sm:rounded-2xl overflow-hidden bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 active:scale-[0.98]"
              >
                {/* Project Image Area */}
                <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                  {project.image ? (
                    <>
                      <img 
                        src={project.image} 
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          console.error(`Failed to load image: ${project.image}`);
                          e.target.style.display = 'none';
                          const parent = e.target.parentElement;
                          if (parent) {
                            const fallback = document.createElement('div');
                            fallback.className = 'absolute inset-0 flex items-center justify-center text-4xl md:text-6xl';
                            fallback.textContent = project.icon;
                            parent.appendChild(fallback);
                          }
                        }}
                      />
                      {project.isComingSoon && (
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent flex items-end justify-center pb-3 md:pb-4">
                          <span className="px-3 py-1.5 md:px-4 md:py-2 bg-white/90 backdrop-blur-sm rounded-full text-purple-600 font-semibold text-xs md:text-sm shadow-lg">
                            Coming Soon ✨
                          </span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl">
                      {project.icon}
                    </div>
                  )}
                  
                  {/* Hover overlay - hidden on touch devices for better performance */}
                  <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Content */}
                <div className="p-4 md:p-5">
                  <h3 className="text-sm sm:text-base md:text-lg font-bold mb-2 line-clamp-2" style={{ color: project.color }}>
                    {project.title}
                  </h3>
                  <div className="space-y-1.5 mb-3 md:mb-4">
                    {project.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-500 text-xs">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                    {project.features.length > 2 && (
                      <div className="text-xs text-slate-400">+{project.features.length - 2} more</div>
                    )}
                  </div>
                  
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ x: 2 }}
                    className="flex items-center gap-1 text-xs md:text-sm font-medium mt-2"
                    style={{ color: project.color }}
                  >
                    Learn more <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;