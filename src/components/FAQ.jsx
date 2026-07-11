import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What services does KAIRO LABS offer?',
      answer: 'We specialize in AI Solutions, Web Applications, and Automation Systems. From custom chatbots to full-scale platforms, we deliver end-to-end solutions tailored to your business needs.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity. A simple MVP can take 4-6 weeks, while enterprise solutions may take 3-6 months. We provide detailed timelines during consultation.',
    },
    {
      question: 'Do you offer ongoing support?',
      answer: 'Yes! We provide maintenance packages and ongoing support for all our projects, including updates, bug fixes, and feature enhancements.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing including fixed project quotes, hourly rates, and retainer packages. Contact us for a personalized quote based on your requirements.',
    },
  ];

  return (
    <section id="about" className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Frequently Asked <span className="gradient-text-smooth">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              viewport={{ once: false, amount: 0.2 }}
              className="rounded-xl md:rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-4 sm:p-5 text-left flex justify-between items-center hover:bg-white/30 transition-colors gap-3"
              >
                <span className="font-semibold text-slate-800 text-xs sm:text-sm flex-1">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-4 h-4 text-blue-500" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-4 sm:px-5 pb-4 sm:pb-5"
                  >
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;