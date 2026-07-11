import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Github, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Social media links
  const socialLinks = {
    instagram: 'https://www.instagram.com/kairo.labs.ai/',
    linkedin: 'https://www.linkedin.com/company/kairo-labs-eg/posts/?feedView=all',
    github: 'https://github.com/kairolabs',
    twitter: 'https://twitter.com/kairolabs'
  };

  return (
    <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200 py-8 md:py-12 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Grid - Stack on mobile, 2 columns on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          {/* Brand Column */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold mb-3 cursor-pointer inline-block sm:block" onClick={() => scrollToSection('home')}>
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">KAIRO</span>
              <span className="text-slate-800"> LABS</span>
            </h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto sm:mx-0">
              AI Solutions • Web Applications • Automation Systems
            </p>
          </div>
          
          {/* Quick Links Column */}
          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-blue-600 transition py-1 px-2 sm:px-0">Home</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-600 transition py-1 px-2 sm:px-0">Services</button></li>
              <li><button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 transition py-1 px-2 sm:px-0">Projects</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition py-1 px-2 sm:px-0">Contact</button></li>
            </ul>
          </div>
          
          {/* Services Column */}
          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">Services</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li className="py-1">AI Solutions</li>
              <li className="py-1">Web Applications</li>
              <li className="py-1">Automation Systems</li>
              <li className="py-1">SaaS Development</li>
            </ul>
          </div>
          
          {/* Connect Column */}
          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">Connect</h4>
            <div className="flex gap-4 justify-center sm:justify-start">
              <motion.a 
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-500 hover:text-pink-600 transition p-2"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-500 hover:text-blue-700 transition p-2"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-500 hover:text-gray-900 transition p-2"
              >
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-500 hover:text-blue-400 transition p-2"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
            
            {/* Contact info */}
            <div className="mt-4 space-y-1">
              <p className="text-xs text-slate-400 break-all">
                <span className="font-semibold">Email:</span> kairo.labs.eg@gmail.com
              </p>
              <p className="text-xs text-slate-400">
                <span className="font-semibold">WhatsApp:</span> +20 15 50234869
              </p>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-200 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-slate-400 text-xs">
          <p>© 2026 KAIRO LABS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;