import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Sparkles } from 'lucide-react';

export const AnnouncementsTicker = ({ announcements }) => {
  if (!announcements || announcements.length === 0) return null;

  return (
    <div className="bg-primary text-white flex items-center overflow-hidden h-12 border-b border-white/5 relative z-20">
      <div className="bg-gold text-primary px-6 h-full flex items-center font-black text-[10px] tracking-[0.2em] uppercase z-20 shrink-0 shadow-2xl relative overflow-hidden group">
         <Sparkles className="w-3 h-3 mr-2 group-hover:scale-125 transition-transform" />
         Current Updates
         {/* Animated shine */}
         <div className="absolute top-0 -left-full bottom-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-full transition-all duration-1000"></div>
      </div>
      
      <div className="flex-1 overflow-hidden relative h-full bg-white/5">
        <motion.div
          animate={{ x: [0, -1500] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex whitespace-nowrap h-full items-center pl-8 text-xs font-bold tracking-tight text-white/80"
        >
          {announcements.map((item, i) => (
            <React.Fragment key={i}>
              <span className="hover:text-gold transition-colors cursor-pointer flex items-center group">
                <span className="w-2 h-2 bg-gold rounded-full mr-4 inline-block opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all"></span>
                {item}
              </span>
              <span className="mx-12 text-white/20 font-light">•</span>
            </React.Fragment>
          ))}
          {/* Duplicate for seamless loop */}
          {announcements.map((item, i) => (
            <React.Fragment key={`copy-${i}`}>
              <span className="hover:text-gold transition-colors cursor-pointer flex items-center group">
                <span className="w-2 h-2 bg-gold rounded-full mr-4 inline-block opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all"></span>
                {item}
              </span>
              <span className="mx-12 text-white/20 font-light">•</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
