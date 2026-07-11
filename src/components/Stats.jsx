import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ end, label, suffix = '', color }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    } else {
      setCount(0);
    }
  }, [isInView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="text-center"
    >
      <motion.div
        animate={{ scale: isInView ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold"
        style={{ color }}
      >
        {count}{suffix}
      </motion.div>
      <p className="text-slate-500 mt-1 sm:mt-2 text-xs sm:text-sm">{label}</p>
    </motion.div>
  );
};

const Stats = () => {
  const stats = [
    { end: 50, label: 'AI Models Deployed', suffix: '+', color: '#3B82F6' },
    { end: 30, label: 'Web Platforms', suffix: '+', color: '#06B6D4' },
    { end: 45, label: 'Automation Systems', suffix: '+', color: '#8B5CF6' },
    { end: 98, label: 'Client Satisfaction', suffix: '%', color: '#EC4899' },
  ];

  return (
    <section className="py-12 md:py-20 bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-blue-600 font-semibold text-xs md:text-sm uppercase tracking-wider">Our Impact</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            By the <span className="gradient-text-smooth">Numbers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <Counter key={index} end={stat.end} label={stat.label} suffix={stat.suffix} color={stat.color} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;