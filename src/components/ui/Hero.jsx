import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, ArrowRight, ShieldCheck, Star, Trophy, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = ({ schoolName, tagline, ctaText, image }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center bg-bg overflow-hidden pt-20 md:pt-28">
      {/* Cinematic Background Layer */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0 overflow-hidden">
        {/* The Goddess Background Image */}
        <div className="absolute inset-0 opacity-[0.07] md:opacity-[0.1] mix-blend-multiply">
           <img 
              src="/images/campus/god_3.jpg" 
              alt="Background Motif" 
              className="w-full h-full object-cover grayscale brightness-50"
           />
        </div>
        {/* Dynamic Blobs */}
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-gold/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>
      </motion.div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Area */}
          <div className="text-left">
             {/* The "Shirushti Hub" Highlighted Badge */}
             <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold via-accent to-gold p-[1px] rounded-full mb-8 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-gold/50 transition-all duration-500"
             >
                <div className="bg-bg rounded-full px-5 py-2 flex items-center space-x-3">
                   <Star className="w-4 h-4 text-gold fill-gold animate-spin-slow" />
                   <span className="text-primary text-[11px] font-black uppercase tracking-[0.3em]">
                      <span className="text-gold">{schoolName || "Shirushti"}</span> Hub
                   </span>
                </div>
             </motion.div>

             <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-primary mb-6 md:mb-8 leading-[1.1] uppercase tracking-tighter"
             >
                Architecting the <br/>
                <span className="text-white italic underline decoration-gold/40 underline-offset-[8px] md:underline-offset-[12px] drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]">Future</span>
             </motion.h1>

             <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-base md:text-xl text-primary/80 font-bold mb-8 md:mb-12 max-w-xl italic border-l-4 md:border-l-8 border-gold/40 pl-6 md:pl-8 leading-relaxed"
             >
                {tagline || "Providing an world-class learning hub focusing on holistic character development and academic rigor."}
             </motion.p>

             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-8"
             >
                <Link to="/admissions" className="btn-primary w-full sm:w-auto !px-10 !py-5 text-[11px] font-black shadow-premium active:scale-95 transition-all">
                   {ctaText || "Enroll Today"} <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/about" className="text-primary text-[11px] font-black uppercase tracking-[0.3em] border-b-2 border-primary/20 pb-2 hover:border-gold hover:text-accent transition-all duration-500">
                   Discover Our HUB
                </Link>
             </motion.div>
          </div>

          {/* Image Area - Parallax & Floating Stats */}
          <motion.div 
             style={{ y: y2 }}
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1.2 }}
             className="relative"
          >
             <div className="aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-premium relative z-10 border-[10px] md:border-[15px] border-white max-w-[500px] mx-auto bg-primary group">
                <img 
                   src={image || "/images/campus/shirushti_3.jpeg"} 
                   alt="Campus Life" 
                   className="w-full h-full object-cover opacity-95 group-hover:scale-110 transition-transform duration-[5000ms]" 
                />
                
                {/* Floating "Trust" Dashboard Badge */}
                <div className="absolute top-6 right-6 md:top-10 md:right-10 glass-dark rounded-2xl md:rounded-3xl p-3 md:p-5 shadow-2xl border border-white/20 animate-bounce-slow">
                   <div className="flex items-center space-x-2 md:space-x-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gold rounded-lg md:rounded-xl flex items-center justify-center text-primary">
                         <Trophy className="w-4 h-4 md:w-6 h-6" />
                      </div>
                      <div className="text-left font-display">
                         <p className="text-[8px] md:text-[10px] font-black text-gold uppercase tracking-widest leading-none">Ranked #1 Hub</p>
                         <p className="text-xs md:text-sm font-bold text-white italic">Academic Quality</p>
                      </div>
                   </div>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 glass-card rounded-2xl md:rounded-3xl p-4 md:p-8 flex items-center space-x-4 md:space-x-6 shadow-2xl border border-white/40">
                   <div className="w-12 h-12 md:w-16 md:h-16 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center text-gold shadow-lg">
                      <GraduationCap className="w-6 h-6 md:w-8 md:h-8" />
                   </div>
                   <div className="text-left">
                      <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary/60 leading-none mb-1">Hub Heritage</p>
                      <p className="text-sm md:text-lg font-display font-bold text-primary italic leading-none">ESTD. 1997 Excellence</p>
                   </div>
                </div>
             </div>
             
             {/* Large Decorative Accent */}
             <div className="absolute -top-12 -left-12 w-24 h-24 bg-gold rounded-3xl flex items-center justify-center text-primary shadow-2xl rotate-12 z-20 animate-pulse">
                <ShieldCheck className="w-12 h-12" />
             </div>
             <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-accent/20 rounded-full blur-3xl -z-0"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
