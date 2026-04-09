import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Users, Trophy, Sparkles, ChevronRight, Star, BookOpen, Rocket, Palette, Compass, Microscope, Quote, GraduationCap, Target, ArrowRight } from 'lucide-react';
import Hero from '../components/ui/Hero';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { TestimonialsCarousel } from '../components/ui/TestimonialsCarousel';
import EventCard from '../components/ui/EventCard';
import PhotoGalleryStrip from '../components/ui/PhotoGalleryStrip';
import websiteData from '../data/websiteData.json';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: <BookOpen className="w-6 h-6" />, title: "Academic Rigor", desc: "Consistently achieving 100% Board results with top state-level distinctions." },
    { icon: <Rocket className="w-6 h-6" />, title: "Digital Focus", desc: "Integrating coding, robotics, and STEM into everyday learning." },
    { icon: <Palette className="w-6 h-6" />, title: "Creative Arts", desc: "Nurturing expression through dedicated music and fine arts programs." },
    { icon: <Trophy className="w-6 h-6" />, title: "Sporting Glory", desc: "Professional coaching for track and field, football, and yoga." },
  ];

  const stats = [
    { value: 600, label: t('home.stats.enrolled'), suffix: "+" },
    { value: 50, label: t('home.stats.teachers'), suffix: "+" },
    { value: 29, label: t('home.stats.years'), suffix: "+" },
    { value: 100, label: t('home.stats.passRate'), suffix: "%" },
  ];

  return (
    <div className="bg-bg min-h-screen">
      
      {/* Hero Section */}
      <Hero 
        schoolName={websiteData.schoolInfo.name.replace(' Matric Higher Secondary School', '')}
        tagline={t('hero.tagline')}
        ctaText={t('hero.cta')}
        image="/images/campus/shirushti_3.jpeg"
      />

      {/* Stats Strip - More compact margin */}
      <section className="-mt-8 md:-mt-12 relative z-20 container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, i) => (
            <AnimatedCounter key={i} {...stat} index={i} />
          ))}
        </div>
      </section>

      {/* Highlights Section - Scaled down margins */}
      <section className="section-padding container-custom overflow-hidden">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-primary/5 px-4 py-1.5 rounded-full mb-6 animate-pulse-glow"
          >
            <Sparkles className="w-3 h-3 text-gold animate-bounce-slow" />
            <span className="text-primary text-[8px] font-black uppercase tracking-[0.2em]">{t('home.highlightsHeader.badge')}</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-primary mb-4 md:mb-6 leading-tight uppercase tracking-tight">
            {t('home.highlightsHeader.title1')} <span className="text-accent italic underline decoration-gold/30 underline-offset-4">{t('home.highlightsHeader.title2')}</span>
          </h2>
          <p className="text-sm md:text-base text-primary/80 font-medium italic px-4 md:px-0">{t('home.highlightsHeader.desc')}</p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar space-x-6 pb-8 md:grid md:grid-cols-2 lg:grid-cols-4 md:space-x-0 md:pb-0 md:gap-6 -mx-6 px-6 md:mx-0 md:px-0">
          {highlights.map((item, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="min-w-[85vw] sm:min-w-[400px] md:min-w-0 snap-center bg-white p-8 rounded-3xl card-hover shadow-xl shadow-primary/5 group"
            >
               <div className="w-12 h-12 rounded-xl bg-bg flex items-center justify-center mb-6 group-hover:bg-gold group-hover:rotate-6 transition-all duration-500 text-primary">
                  {item.icon}
               </div>
               <h3 className="text-lg font-display font-bold text-primary mb-3 uppercase tracking-tight transition-colors group-hover:text-accent">{item.title}</h3>
               <p className="text-[12px] font-medium text-primary/70 leading-relaxed italic pr-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Scholarship Hub Promo Banner */}
      <section className="pb-16 md:pb-24 container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden group border-t-8 border-gold shadow-2xl"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-gold/20 px-4 py-1.5 rounded-full mb-6">
                <Star className="w-3 h-3 text-gold animate-spin-slow" />
                <span className="text-gold text-[10px] font-black uppercase tracking-widest">{t('home.scholarship.badge')}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 uppercase tracking-tighter">
                {t('home.scholarship.title1')} <span className="text-gold italic">{t('home.scholarship.title2')}</span>
              </h2>
              <p className="text-lg text-white/80 font-medium italic mb-8 max-w-xl">
                 {t('home.scholarship.desc')}
              </p>
              <Link to="/scholarship" className="btn-primary py-4 px-10 rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-gold/20 inline-flex items-center group/btn">
                {t('home.scholarship.btn')} <ArrowRight className="ml-3 w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </div>
            
            <div className="lg:w-1/3 flex justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-[3rem] bg-white/5 border-4 border-white/10 flex items-center justify-center rotate-6 group-hover:rotate-0 transition-transform duration-700">
                <GraduationCap className="w-24 h-24 md:w-32 md:h-32 text-gold animate-bounce-slow" />
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent rounded-full blur-[100px] opacity-20"></div>
        </motion.div>
      </section>



      {/* Academic Wings Showcase */}
      <section className="section-padding bg-bg relative overflow-hidden">
         <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-20">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-primary/10">{t('home.wingsHeader.badge')}</span>
               <h2 className="text-3xl md:text-5xl font-display font-medium text-primary mb-6 uppercase tracking-tight">{t('home.wingsHeader.title1')} <span className="text-accent italic underline decoration-gold/30">{t('home.wingsHeader.title2')}</span></h2>
               <p className="text-sm text-primary/70 font-medium italic">{t('home.wingsHeader.desc')}</p>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar space-x-6 pb-8 md:grid md:grid-cols-3 md:space-x-0 md:pb-0 md:gap-8 -mx-6 px-6 md:mx-0 md:px-0">
               {[
                  { name: t('home.wings.early.name'), icon: <Compass className="w-10 h-10" />, desc: t('home.wings.early.desc'), age: 'LKG - UKG', color: 'bg-primary' },
                  { name: t('home.wings.middle.name'), icon: <BookOpen className="w-10 h-10" />, desc: t('home.wings.middle.desc'), age: '1-8', color: 'bg-accent' },
                  { name: t('home.wings.higher.name'), icon: <Microscope className="w-10 h-10" />, desc: t('home.wings.higher.desc'), age: '9-12', color: 'bg-primary' }
               ].map((wing, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.2 }}
                     className="min-w-[90vw] md:min-w-0 snap-center group relative h-80 md:h-96 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden"
                  >
                     <div className={`absolute inset-0 ${wing.color} transition-colors duration-700`}></div>
                     {/* Glassmorphism content overlay */}
                     <div className="absolute inset-2 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 p-8 flex flex-col justify-between hover:bg-white/10 transition-colors duration-500">
                        <div className="flex justify-between items-start">
                           <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-gold group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                              {wing.icon}
                           </div>
                           <span className="text-[10px] font-black text-white/90 uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">{wing.age}</span>
                        </div>
                        <div>
                           <h3 className="text-2xl font-display font-bold text-white mb-3 uppercase tracking-tight">{wing.name}</h3>
                           <p className="text-sm font-medium text-white/60 italic leading-relaxed group-hover:text-white/90 transition-colors">{wing.desc}</p>
                           <Link to="/academics" className="inline-flex mt-6 items-center text-[10px] font-black text-gold uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                              Explore Program <ChevronRight className="w-3 h-3 ml-2" />
                           </Link>
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Divine Inspiration Section - Bridge between Academics and Leadership */}
      <section className="relative py-24 md:py-48 overflow-hidden border-y-4 md:border-y-8 border-gold">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/campus/god_2.jpg" 
            alt="Divine Inspiration" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[1px]"></div>
          {/* Subtle gradient to blend with sections */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-transparent to-primary"></div>
        </div>
 
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <motion.div 
               animate={{ rotate: [0, 10, -10, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="inline-block mb-6 md:mb-10"
            >
               <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-gold" />
            </motion.div>
             <h2 className="text-3xl md:text-6xl font-display font-medium text-white mb-6 md:mb-10 italic leading-tight uppercase tracking-tighter">
               {t('home.spiritual.quote').split(' ').slice(0, 2).join(' ')} <span className="text-gold underline decoration-white/10 underline-offset-8">{t('home.spiritual.quote').split(' ').slice(2).join(' ')}</span>
             </h2>
             <div className="flex items-center justify-center space-x-4 mb-6 md:mb-10">
                <div className="h-[1px] w-12 bg-white/20"></div>
                <span className="text-gold text-[9px] font-black uppercase tracking-[0.4em]">{t('home.spiritual.badge')}</span>
                <div className="h-[1px] w-12 bg-white/20"></div>
             </div>
             <p className="text-base md:text-xl text-white/80 font-medium italic leading-relaxed max-w-xl mx-auto font-serif px-4 md:px-0">
               {t('home.spiritual.desc')}
             </p>
          </motion.div>
        </div>
        
        {/* Floating Petals Effect (Simplified) */}
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-gold/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-10 left-10 w-24 h-24 bg-accent/20 rounded-full blur-2xl animate-pulse delay-700"></div>
      </section>

      {/* Visionary Leadership Hub - Scaled down */}
      <section className="section-padding bg-primary overflow-hidden relative border-y-4 md:border-y-8 border-gold">
         <div className="absolute inset-0 opacity-[0.03] md:opacity-[0.05] pointer-events-none flex items-center justify-center overflow-hidden">
            {/* School Logo Watermark */}
            <motion.img 
               src="/logo.png" 
               alt="School Watermark" 
               className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] object-contain grayscale brightness-0 invert"
               animate={{ 
                  rotate: 360,
               }}
               transition={{ 
                  duration: 60, 
                  repeat: Infinity, 
                  ease: "linear"
               }}
            />
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-gold rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
         </div>
         <div className="container-custom relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-white/10">{t('home.leadership.badge')}</span>
               <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 uppercase tracking-tight italic">{t('home.leadership.title1')} <span className="text-gold">{t('home.leadership.title2')}</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto">
               {[
                  { ...websiteData.schoolInfo.correspondent, icon: <Users className="w-16 h-16" /> },
                  { ...websiteData.schoolInfo.secretary, icon: <Users className="w-16 h-16" /> }
               ].map((leader, index) => (
                  <motion.div 
                     key={leader.role}
                     initial={{ opacity: 0, scale: 0.9 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ delay: index * 0.2 }}
                     className="flex flex-col items-center group relative"
                  >
                     <div className="relative mb-6 md:mb-10 w-full flex justify-center">
                        <div className="aspect-[4/5] w-[220px] md:w-[260px] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl relative z-10 border-[8px] md:border-[12px] border-white/5 transition-all duration-700 group-hover:border-gold/40 group-hover:scale-105 bg-white/5 flex items-center justify-center">
                           <div className="text-gold/20 group-hover:text-gold/60 transition-all duration-700 group-hover:scale-110">
                              {leader.icon}
                           </div>
                        </div>
                        {/* Decorative Icon Badge */}
                        <div className="absolute -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2 bg-gold p-3 md:p-5 rounded-xl md:rounded-2xl shadow-2xl z-20 group-hover:rotate-[15deg] transition-all duration-500 border-2 md:border-4 border-primary">
                           <div className="text-primary"><Star className="w-4 h-4 md:w-5 h-5" /></div>
                        </div>
                     </div>
                     <div className="text-center mt-4">
                        <h4 className="text-2xl font-display font-medium text-white uppercase tracking-tighter mb-1 transition-colors group-hover:text-gold italic">
                           {leader.name}
                        </h4>
                        <p className="text-[10px] font-black text-gold uppercase tracking-[0.3em] mb-6 underline underline-offset-8 decoration-white/10">{leader.role}</p>
                        
                        <div className="relative p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:bg-white/10 transition-all duration-500">
                           <Quote className="w-8 h-8 text-gold/20 absolute -top-4 -left-2 rotate-180" />
                           <p className="text-[12px] text-bg/90 font-medium italic leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all">
                              {leader.message}
                           </p>
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>


      {/* Gallery Strip - Reduced padding */}
      <div className="pb-16 bg-bg overflow-hidden relative">
         <PhotoGalleryStrip images={websiteData.gallery} />
      </div>





    </div>
  );
};

export default Home;
