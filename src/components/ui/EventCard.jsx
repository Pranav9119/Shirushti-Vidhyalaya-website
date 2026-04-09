import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventCard = ({ title, date, description, type, index }) => {
  const isSpecial = type === 'Special' || type === 'Highlight';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className={`group relative overflow-hidden p-6 md:p-8 rounded-3xl transition-all duration-700 shadow-xl border-2 ${
        isSpecial ? 'bg-primary border-accent text-white shadow-primary/20' : 'bg-white border-accent/5 hover:border-accent hover:shadow-primary/5'
      }`}
    >
      {/* Decorative Shine - Scaled down subtle */}
      <div className={`absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-gold/5 to-transparent transition-all duration-1000 group-hover:left-full z-0`}></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Date and Tag - More compact */}
        <div className="flex justify-between items-start mb-8 w-full">
           <div className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 ${isSpecial ? 'bg-accent/40 border-accent/20 text-gold' : 'bg-gold/10 border-gold/20 text-primary shadow-sm'}`}>
              <span className={`text-[8px] font-black uppercase tracking-widest leading-none mb-1 opacity-70`}>{date.split(' ')[0]}</span>
              <span className={`text-xl font-display font-black leading-none`}>{date.split(' ')[1].replace(',', '')}</span>
           </div>
           {isSpecial && (
              <div className="px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.1em] flex items-center space-x-1.5 bg-gold text-primary shadow-lg animate-pulse">
                 <Sparkles className="w-3 h-3 fill-primary" />
                 <span>Featured HUB</span>
              </div>
           )}
        </div>

        <h3 className={`text-xl font-display font-bold mb-4 italic leading-tight group-hover:translate-x-1 transition-transform duration-500 uppercase tracking-tight ${isSpecial ? 'text-white' : 'text-primary'}`}>
          {title}
        </h3>
        
        <p className={`text-[12px] mb-8 overflow-hidden line-clamp-3 leading-relaxed font-medium italic opacity-60 group-hover:opacity-100 transition-opacity ${isSpecial ? 'text-bg' : 'text-primary'}`}>
          {description || "Join us for an inspiring session and discover the opportunities at the Shirushti hub."}
        </p>

        {/* Footer - Scaled down */}
        <div className="mt-auto pt-6 border-t border-accent/5 flex items-center justify-between">
           <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5 text-[9px] font-black uppercase tracking-[0.1em] opacity-40">
                 <Clock className="w-3.5 h-3.5 text-accent" />
                 <span>09:30 AM Onwards</span>
              </div>
           </div>
           <Link to="/contact" className={`p-3 rounded-lg transition-all duration-500 ${isSpecial ? 'bg-gold text-primary hover:bg-white' : 'bg-primary text-gold hover:bg-gold hover:text-primary hover:shadow-xl'}`}>
              <ChevronRight className="w-4 h-4" />
           </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
