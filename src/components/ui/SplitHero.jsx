import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '../layout/Container';

export const SplitHero = ({ 
  title, 
  subtitle, 
  description, 
  image, 
  primaryAction, 
  secondaryAction 
}) => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-white dark:bg-gray-900 overflow-hidden pt-16 lg:pt-0 font-sans">
      {/* Background soft gradients */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-primary-50/50 dark:bg-primary-900/10 -skew-x-12 translate-x-20 hidden lg:block" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary-50/30 dark:bg-secondary-900/5 rounded-full blur-[120px]" />
      
      <Container className="relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/30 rounded-full mb-8 border border-primary-100 dark:border-primary-800">
                <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-xs font-bold text-primary-700 dark:text-primary-300 uppercase tracking-widest whitespace-nowrap">
                  Admissions Open 2026-27
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl xl:text-8xl font-headings font-extrabold text-gray-900 dark:text-white leading-[1.05] tracking-tight mb-6">
                {title} 
                <span className="block text-primary-600 dark:text-primary-400 mt-2">
                  {subtitle}
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl mb-12 leading-relaxed">
                {description}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link 
                  to={primaryAction?.link || '#'} 
                  className="w-full sm:w-auto px-10 h-16 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg shadow-xl shadow-primary-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] group"
                >
                  {primaryAction?.label || 'Get Started'}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  to={secondaryAction?.link || '#'} 
                  className="w-full sm:w-auto px-8 h-16 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center justify-center font-bold text-lg transition-all hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-lg"
                >
                  {secondaryAction?.label || 'Explore'}
                </Link>
              </div>

              {/* Stats/Badges */}
              <div className="mt-16 flex items-center gap-8 justify-center lg:justify-start border-t border-gray-100 dark:border-gray-800 pt-10">
                <div>
                  <div className="text-3xl font-bold font-headings text-gray-900 dark:text-white">100%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Success Rate</div>
                </div>
                <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
                <div>
                  <div className="text-3xl font-bold font-headings text-gray-900 dark:text-white">25+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Global Awards</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Image/Illustration */}
          <div className="flex-1 w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.165, 0.84, 0.44, 1] }}
              className="relative"
            >
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary-100 dark:bg-secondary-900/20 rounded-full blur-[80px] -z-10 animate-pulse" />
              
              <div className="relative rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white dark:border-gray-800 rotate-2 hover:rotate-0 transition-transform duration-700 ease-out group">
                <img 
                  src={image || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80'} 
                  alt="Modern Campus" 
                  className="w-full aspect-[4/5] lg:aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                
                {/* Floating badge */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/20 backdrop-blur-md border border-white/30 p-6 rounded-[2rem] text-white">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary-600 font-bold text-xl shadow-lg">
                      5★
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider opacity-80 underline underline-offset-4 mb-1">Top Rated School</div>
                      <div className="text-lg font-bold">Consistently #1 in State</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience marker */}
              <div className="absolute -top-6 -left-6 bg-secondary-500 text-white w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-2xl rotate-[-15deg] hidden sm:flex">
                <span className="text-2xl font-bold">25+</span>
                <span className="text-[10px] uppercase font-bold text-center leading-tight">Years Excellence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};
