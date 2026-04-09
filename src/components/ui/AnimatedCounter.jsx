import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const AnimatedCounter = ({ value, label, suffix = '', duration = 2.5 }) => {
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
    <div ref={ref} className="text-center p-8 bg-white rounded-2xl border border-accent/10 shadow-xl hover:scale-105 transition-all duration-700 relative group overflow-hidden">
      {/* Background soft glow - scaled down */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
      
      <div className="text-4xl md:text-5xl font-display font-black text-primary mb-3 flex justify-center items-baseline">
        <motion.span>{displayValue}</motion.span>
        {suffix && <span className="text-gold ml-1.5 text-2xl mt-4 leading-none">{suffix}</span>}
      </div>
      <p className="text-primary/80 font-black uppercase tracking-[0.2em] text-[9px] md:text-[10px] leading-tight">
        {label}
      </p>
      
      {/* Decorative pulse element - scaled down */}
      <div className="absolute top-6 right-6 w-1 h-1 bg-gold rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
    </div>
  );
};

export default AnimatedCounter;
