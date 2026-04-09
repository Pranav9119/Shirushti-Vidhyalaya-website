import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';

export const ProfessionalHero = ({ 
  title, 
  subtitle, 
  description, 
  image, 
  phoneNumber = "98422 04556"
}) => {
  return (
    <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      {/* Top Info Bar */}
      <div className="bg-primary-900 dark:bg-black py-2.5 text-white border-b border-white/5 overflow-hidden">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs font-semibold uppercase tracking-widest gap-2 sm:gap-0">
            <div className="flex items-center gap-3">
              <span className="flex h-1.5 w-1.5 rounded-full bg-secondary-500 animate-pulse" />
              Admissions Open 2026-27
            </div>
            <div className="flex items-center gap-4">
              <span className="opacity-30 hidden sm:block">|</span>
              <a href={`tel:${phoneNumber.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-secondary-500 transition-colors">
                <Phone className="w-3.5 h-3.5" />
                {phoneNumber}
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Hero Content */}
      <div className="py-16 sm:py-24 lg:py-28 overflow-hidden">
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Left Column: Typography */}
            <div className="flex-1 space-y-8 text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <h4 className="text-secondary-600 dark:text-secondary-500 font-bold uppercase tracking-[0.25em] text-xs sm:text-sm">
                    {subtitle}
                  </h4>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-headings font-bold text-gray-900 dark:text-white leading-[1.2] max-w-xl mx-auto lg:mx-0">
                    {title}
                  </h1>
                </div>

                <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <Link 
                    to="/admissions" 
                    className="w-full sm:w-auto px-10 py-4 bg-primary-900 dark:bg-primary-600 text-white font-bold rounded-xl shadow-lg hover:bg-primary-800 dark:hover:bg-primary-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                  >
                    Admissions Open
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                    to="/about" 
                    className="w-full sm:w-auto px-10 py-4 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center"
                  >
                    Learn More
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Visual */}
            <div className="flex-1 w-full order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.98, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="relative"
              >
                {/* Background soft glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-50 dark:bg-primary-900/10 rounded-full blur-[120px] -z-10" />
                
                <div className="relative rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] group">
                  <img 
                    src={image || '/assets/campus-clean.png'} 
                    alt="Campus Building" 
                    className="w-full h-full object-cover grayscale-[0.1] group-hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[1.5rem] lg:rounded-[2.5rem]" />
                </div>
              </motion.div>
            </div>

          </div>
        </Container>
      </div>
    </section>
  );
};
