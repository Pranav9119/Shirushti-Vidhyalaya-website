import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy, CheckCircle2, Award, ArrowRight, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Scholarship = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-bg min-h-screen">
      {/* Header Section */}
      <section className="bg-primary pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden border-b-8 border-gold">
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-6 py-2 rounded-full mb-8 text-gold uppercase tracking-[0.3em] font-black text-[10px]"
          >
            <Star className="w-4 h-4" />
            <span>{t('scholarshipPage.header.badge')}</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-medium text-white mb-8 uppercase tracking-tighter"
          >
            {t('scholarshipPage.header.title1')} <span className="text-gold italic underline decoration-white/10 underline-offset-[12px]">{t('scholarshipPage.header.title2')}</span>
          </motion.h1>
          <p className="max-w-2xl mx-auto text-bg/80 font-medium italic text-lg leading-relaxed">
            {t('scholarshipPage.header.desc')}
          </p>
        </div>
        
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] -z-0"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -z-0"></div>
      </section>

      {/* Main Scholarship Categories */}
      <section className="section-padding container-custom overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Academic Excellence Scholarship */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl shadow-primary/5 border border-primary/5 relative group hover:border-gold transition-all duration-700 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100%] transition-all group-hover:bg-gold/10"></div>
            <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center mb-10 text-gold group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-xl">
              <GraduationCap className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8 uppercase tracking-tighter italic underline decoration-gold/20 underline-offset-8">
              {t('scholarshipPage.academic.title1')} <br/><span className="text-accent underline-none">{t('scholarshipPage.academic.title2')}</span>
            </h2>
            <p className="text-lg text-primary/80 font-medium italic mb-10 leading-relaxed pr-8">
              {t('scholarshipPage.academic.quote')} {t('scholarshipPage.academic.desc')}
            </p>
            <ul className="space-y-6 mb-12">
              {t('scholarshipPage.academic.points').map((item, i) => (
                <li key={i} className="flex items-start space-x-4">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-black text-primary uppercase tracking-wider">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Sports Merit Scholarship */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary p-12 md:p-16 rounded-[4rem] shadow-2xl relative group overflow-hidden border-t-8 border-gold"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-bl-[100%]"></div>
            <div className="w-20 h-20 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center mb-10 text-gold group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <Trophy className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 uppercase tracking-tighter italic underline decoration-gold/20 underline-offset-8">
              {t('scholarshipPage.sports.title1')} <br/><span className="text-gold underline-none">{t('scholarshipPage.sports.title2')}</span>
            </h2>
            <p className="text-lg text-white/80 font-medium italic mb-10 leading-relaxed pr-8">
              {t('scholarshipPage.sports.quote')} {t('scholarshipPage.sports.desc')}
            </p>
            <ul className="space-y-6 mb-12 text-white/90">
              {t('scholarshipPage.sports.points').map((item, i) => (
                <li key={i} className="flex items-start space-x-4">
                  <Award className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-black uppercase tracking-wider">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA / Application Section */}
      <section className="pb-32 container-custom overflow-hidden">
        <div className="bg-white p-12 md:p-24 rounded-[4rem] text-center border-t-8 border-primary shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <Zap className="w-12 h-12 text-gold mx-auto mb-8 animate-pulse" />
            <h2 className="text-4xl md:text-6xl font-display font-medium text-primary mb-10 uppercase tracking-tighter">
              {t('scholarshipPage.cta.title1')} <br/><span className="text-accent italic underline decoration-gold/30">{t('scholarshipPage.cta.title2')}</span>
            </h2>
            <p className="text-xl text-primary/70 font-medium italic mb-16 max-w-2xl mx-auto">
              {t('scholarshipPage.cta.desc')}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="btn-primary py-5 px-12 rounded-xl text-sm font-black uppercase tracking-widest flex items-center group/btn shadow-2xl">
                {t('scholarshipPage.cta.btn')} <ArrowRight className="ml-3 w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
          {/* Subtle logo background */}
          <div className="absolute inset-0 opacity-[0.02] flex items-center justify-center">
             <img src="/logo.png" alt="Watermark" className="w-[500px] h-[500px] grayscale brightness-0" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Scholarship;
