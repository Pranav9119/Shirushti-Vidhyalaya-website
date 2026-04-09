import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[2000] pointer-events-none">
      {/* Primary Laser Layer */}
      <motion.div
        className="h-[4px] bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-600 origin-left shadow-[0_0_15px_rgba(16,185,129,0.7)] relative"
        style={{ scaleX }}
      />
      
      {/* Moving Shimmer Hub Streak */}
      <motion.div 
        animate={{ x: ['-100%', '200%'] }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="absolute top-0 left-0 w-1/4 h-[4px] bg-gradient-to-r from-transparent via-white/80 to-transparent z-10"
      />
    </div>
  );
};
