import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const AnimatedCounter = ({ value, label, suffix = '', icon, duration = 2.5, index = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const springValue = useSpring(0, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001,
  });

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, springValue, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative group overflow-hidden"
    >
      {/* Glass Card */}
      <div className="relative bg-white rounded-3xl p-8 shadow-xl shadow-primary/5 border border-primary/5 hover:border-gold/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/10 overflow-hidden">
        
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 rounded-t-3xl" />

        {/* Background decoration */}
        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary/5 rounded-full group-hover:bg-gold/10 transition-colors duration-500" />
        <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/5 rounded-full" />

        {/* Content */}
        <div className="relative z-10">
          {/* Number */}
          <div className="flex items-baseline justify-center mb-3 space-x-1">
            <div className="text-5xl md:text-6xl font-display font-black text-primary leading-none tabular-nums">
              <motion.span>{displayValue}</motion.span>
            </div>
            {suffix && (
              <span className="text-3xl font-black text-gold leading-none">{suffix}</span>
            )}
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center space-x-2 mb-3">
            <div className="h-px w-6 bg-gold/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <div className="h-px w-6 bg-gold/30" />
          </div>

          {/* Label */}
          <p className="text-primary/70 font-black uppercase tracking-[0.2em] text-[9px] md:text-[10px] text-center leading-tight">
            {label}
          </p>
        </div>

        {/* Ping animation on hover */}
        <div className="absolute top-5 right-5 w-2 h-2 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="absolute inset-0 rounded-full bg-gold animate-ping opacity-75" />
        </div>
      </div>
    </motion.div>
  );
};

export default AnimatedCounter;
