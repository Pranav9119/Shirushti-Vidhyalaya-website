import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, Sparkles } from 'lucide-react';

export const TestimonialsCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 12000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const next = () => setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative max-w-6xl mx-auto py-8 md:py-12 md:px-4">
      <div className="bg-primary rounded-[2.5rem] md:rounded-[5rem] p-8 md:p-24 shadow-2xl relative overflow-hidden border-t-8 border-gold">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent rounded-full blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold rounded-full blur-[150px] opacity-10 translate-y-1/2 -translate-x-1/2"></div>
        <Quote className="absolute top-12 left-12 w-40 h-40 text-white/5 rotate-12" />
        <Quote className="absolute bottom-12 right-12 w-40 h-40 text-white/5 -rotate-12" />

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <div className="flex justify-center space-x-2 mb-8 md:mb-12">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-gold text-gold animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
              
              <p className="text-xl sm:text-2xl md:text-5xl font-display font-medium text-white italic mb-12 md:mb-20 leading-tight lowercase tracking-tighter">
                "{testimonials[currentIndex].quote}"
              </p>
              
              <div className="flex flex-col items-center">
                <div className="relative mb-8 md:mb-10 group">
                   <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-[2rem] overflow-hidden border-4 border-white/10 shadow-2xl relative z-10 transition-transform duration-700 group-hover:rotate-12">
                      <img src={testimonials[currentIndex].photo || `https://i.pravatar.cc/300?u=${currentIndex}`} alt={testimonials[currentIndex].author} className="w-full h-full object-cover" />
                   </div>
                   <div className="absolute inset-0 bg-gold rounded-2xl md:rounded-[2rem] rotate-[-12deg] -z-0 scale-105 transition-transform duration-700 group-hover:rotate-0"></div>
                </div>
                <h4 className="text-2xl md:text-3xl font-display font-bold text-white lowercase tracking-tight italic flex items-center">
                  <Sparkles className="w-4 h-4 mr-3 md:mr-4 text-gold" />
                  {testimonials[currentIndex].author}
                </h4>
                <span className="text-[10px] font-black text-gold/80 uppercase tracking-[0.2em] md:tracking-[0.3em] mt-3 leading-none">{testimonials[currentIndex].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows (Desktop) */}
        <div className="absolute top-1/2 -translate-y-1/2 left-8 z-20 hidden md:block">
          <button 
            onClick={prev}
            className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-primary transition-all duration-500 group"
          >
            <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-8 z-20 hidden md:block">
          <button 
            onClick={next}
            className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-primary transition-all duration-500 group"
          >
            <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-6 mt-16">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 rounded-full transition-all duration-700 ${i === currentIndex ? 'bg-gold w-16' : 'bg-primary/10 w-8 hover:bg-gold/30'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
