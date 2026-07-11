import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Linkedin, Github, Mail, Phone, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Initialize EmailJS
emailjs.init('a65_KeFAX-CXvH4sC');

// Import your logo - using the path from public folder
const logoPath = '/images/logo.png';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ sent: false, error: false, message: '' });
  const [isLoading, setIsLoading] = useState(false);

  // EmailJS configuration
  const EMAILJS_CONFIG = {
    serviceId: 'service_ufq7ed5',
    adminTemplateId: 'template_0ssotga',
    userTemplateId: 'template_clulnwf',
    publicKey: 'a65_KeFAX-CXvH4sC'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ sent: false, error: false, message: '' });

    if (!form.name || !form.email || !form.message) {
      setStatus({ sent: false, error: true, message: '❌ Please fill in all fields.' });
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus({ sent: false, error: true, message: '❌ Please enter a valid email address.' });
      setIsLoading(false);
      return;
    }

    try {
      const currentDate = new Date().toLocaleString('en-US', { 
        dateStyle: 'full', 
        timeStyle: 'medium' 
      });

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.adminTemplateId,
        {
          user_name: form.name,
          user_email: form.email,
          message: form.message,
          current_date: currentDate
        },
        EMAILJS_CONFIG.publicKey
      );

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.userTemplateId,
        {
          user_name: form.name,
          user_email: form.email,
          message: form.message,
          current_date: currentDate
        },
        EMAILJS_CONFIG.publicKey
      );

      setStatus({ 
        sent: true, 
        error: false, 
        message: '✓ Message sent! Check your email for confirmation.' 
      });
      setForm({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setStatus({ sent: false, error: false, message: '' });
      }, 5000);
      
    } catch (error) {
      console.error('Error:', error);
      setStatus({ 
        sent: false, 
        error: true, 
        message: '❌ Failed to send. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contacts = [
    { 
      icon: <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Instagram', 
      username: '@kairo.labs.ai',
      href: 'https://www.instagram.com/kairo.labs.ai/', 
      color: '#E4405F'
    },
    { 
      icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'LinkedIn', 
      username: 'Kairo Labs',
      href: 'https://www.linkedin.com/company/kairo-labs-eg/posts/?feedView=all', 
      color: '#0077B5'
    },
    { 
      icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'GitHub', 
      username: 'kairolabs',
      href: '#', 
      color: '#333'
    },
    { 
      icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Email', 
      username: 'kairo.labs.eg@gmail.com',
      href: 'mailto:kairo.labs.eg@gmail.com', 
      color: '#EA4335'
    },
    { 
      icon: <Phone className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Phone', 
      username: '+20 15 50234869',
      href: 'tel:+201550234869', 
      color: '#25D366'
    },
    { 
      icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'WhatsApp', 
      username: '+20 15 50234869',
      href: 'https://wa.me/201550234869', 
      color: '#25D366'
    },
  ];

  return (
    <section id="contact" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background orbs - hidden on mobile for performance */}
      <div className="absolute inset-0 pointer-events-none hide-on-mobile">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Connect</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Get in <span className="gradient-text-smooth">Touch</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mt-3 md:mt-4 text-sm md:text-base px-4">
            Have a project in mind? We'd love to hear about it. Reach out to us through any of these channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Left Column - Contact Info */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false }}
            >
              <h3 className="text-lg md:text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <div className="w-1 h-5 md:h-6 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full" />
                Connect With Us
              </h3>
            </motion.div>
            
            {/* Contact cards - responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contacts.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: false }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${contact.color}10, ${contact.color}05)` }}
                  />
                  
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all duration-300 relative z-10"
                    style={{ background: `${contact.color}15`, color: contact.color }}
                  >
                    {contact.icon}
                  </motion.div>
                  
                  <div className="relative z-10 flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs text-slate-400">{contact.title}</p>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors truncate">
                      {contact.username}
                    </p>
                  </div>
                  
                  <motion.div 
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                    className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: contact.color }}
                  >
                    →
                  </motion.div>
                </motion.a>
              ))}
            </div>

            {/* Response time card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: false }}
              className="mt-6 p-3 md:p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100"
            >
              <p className="text-xs md:text-sm text-slate-600">
                <span className="font-semibold text-blue-600">📅 Response Time:</span> We typically respond within 24 hours during business days.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5 md:mb-6">
              {/* Your Logo */}
              <img 
                src={logoPath}
                alt="KAIRO LABS Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover shadow-lg"
                style={{ objectFit: 'cover' }}
                onError={(e) => {
                  console.error('Logo failed to load:', logoPath);
                  e.target.style.display = 'none';
                  const parent = e.target.parentElement;
                  const fallback = document.createElement('div');
                  fallback.className = 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg sm:text-xl font-bold shadow-lg';
                  fallback.innerText = 'KL';
                  parent.insertBefore(fallback, e.target);
                  e.target.remove();
                }}
              />
              <h3 className="text-lg sm:text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Send className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                Send us a Message
              </h3>
            </div>
            
            <AnimatePresence>
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mb-4 p-2.5 sm:p-3 rounded-xl flex items-center gap-2 text-xs sm:text-sm ${
                    status.sent ? 'bg-green-50 text-green-700 border border-green-200' : 
                    status.error ? 'bg-red-50 text-red-700 border border-red-200' : ''
                  }`}
                >
                  {status.sent ? <CheckCircle className="w-4 h-4" /> : status.error ? <AlertCircle className="w-4 h-4" /> : null}
                  <span className="flex-1">{status.message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3 md:space-y-4">
              <div>
                <label className="text-xs sm:text-sm font-medium text-slate-700 mb-1 block">Your Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="text-xs sm:text-sm font-medium text-slate-700 mb-1 block">Email Address *</label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="text-xs sm:text-sm font-medium text-slate-700 mb-1 block">Message *</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm resize-none"
                  required
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 sm:py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 ${
                  isLoading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    Sending...
                  </>
                ) : status.sent ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
              
              <p className="text-xs text-slate-400 text-center mt-3">
                By submitting, you agree to our response within 24 hours. We respect your privacy.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;