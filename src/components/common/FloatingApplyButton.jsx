import React from 'react';
import { motion } from 'framer-motion';
import { PencilLine, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FloatingApplyButton = () => {
  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, type: "spring" }}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-[900]"
    >
      <Link 
        to="/admissions" 
        className="group flex flex-col items-center bg-accent text-white shadow-2xl py-4 md:py-6 px-2 md:px-3 rounded-r-xl md:rounded-r-2xl border-y-2 md:border-y-4 border-r-2 md:border-r-4 border-gold/40 hover:bg-gold hover:text-primary hover:border-white transition-all duration-500"
      >
        <PencilLine className="w-5 h-5 md:w-6 md:h-6 mb-3 md:mb-4 group-hover:-translate-y-1 transition-transform" />
        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          Apply
        </span>
        <ChevronRight className="w-4 h-4 mt-3 md:mt-4 group-hover:translate-y-1 transition-transform rotate-90" />
      </Link>
    </motion.div>
  );
};

export default FloatingApplyButton;
