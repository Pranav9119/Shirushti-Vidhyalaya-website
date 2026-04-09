import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Users, Trophy, Sparkles, ChevronRight, Star, BookOpen, Rocket, Palette, Compass, Microscope, Quote, GraduationCap, Target } from 'lucide-react';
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
    { value: 600, label: "Students Enrolled", suffix: "+" },
    { value: 50, label: "Expert Teachers", suffix: "+" },
    { value: 29, label: "Years Excellence", suffix: "+" },
    { value: 100, label: "Board Pass Rate", suffix: "%" },
  ];

  return (
    <div className="bg-bg min-h-screen">
      
      {/* Hero Section */}
      <Hero 
        schoolName={websiteData.schoolInfo.name.replace(' Matric Higher Secondary School', '')}
        tagline={t('hero.tagline')}
        ctaText={t('hero.cta')}
        image="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Stats Strip - More compact margin */}
      <section className="-mt-12 relative z-20 container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <AnimatedCounter key={i} {...stat} />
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
            <span className="text-primary text-[8px] font-black uppercase tracking-[0.2em]">The {websiteData.schoolInfo.name.split(' ')[0]} Edge</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-primary mb-6 leading-tight uppercase tracking-tight">
            Nurturing Curiosity & <span className="text-accent italic underline decoration-gold/30 underline-offset-4">Excellence</span>
          </h2>
          <p className="text-sm md:text-base text-primary/80 font-medium italic">Our pillars of foundational learning designed for holistic growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-8 rounded-3xl card-hover shadow-xl shadow-primary/5 group"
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



      {/* Academic Wings Showcase */}
      <section className="section-padding bg-bg relative overflow-hidden">
         <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-20">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-primary/10">Curriculum Pathways</span>
               <h2 className="text-3xl md:text-5xl font-display font-medium text-primary mb-6 uppercase tracking-tight">Academic <span className="text-accent italic underline decoration-gold/30">Wings</span></h2>
               <p className="text-sm text-primary/70 font-medium italic">Tailored educational approaches for every stage of development.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                  { name: 'Early Years', icon: <Compass className="w-10 h-10" />, desc: 'Play-based foundational learning focusing on curiosity and basic cognitive skills.', age: 'Kindergarten', color: 'bg-primary' },
                  { name: 'Middle School', icon: <BookOpen className="w-10 h-10" />, desc: 'Structured curriculum building core competencies in science, arts, and languages.', age: 'Grades 1-8', color: 'bg-accent' },
                  { name: 'Higher Sec.', icon: <Microscope className="w-10 h-10" />, desc: 'Advanced board-preparation with integrated STEM and tech focus.', age: 'Grades 9-12', color: 'bg-primary' }
               ].map((wing, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.2 }}
                     className="group relative h-96 rounded-[2.5rem] overflow-hidden"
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

      {/* Visionary Leadership Hub - Scaled down */}
      <section className="section-padding bg-primary overflow-hidden relative border-y-8 border-gold">
         <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-gold rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
         </div>
         <div className="container-custom relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-white/10">Visionary Hub Leadership</span>
               <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 uppercase tracking-tight italic">Guiding Minds, <span className="text-gold">Building Futures Hub</span></h2>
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
                     <div className="relative mb-10 w-full flex justify-center">
                        <div className="aspect-[4/5] w-[260px] rounded-[3.5rem] overflow-hidden shadow-2xl relative z-10 border-[12px] border-white/5 transition-all duration-700 group-hover:border-gold/40 group-hover:scale-105 bg-white/5 flex items-center justify-center">
                           <div className="text-gold/20 group-hover:text-gold/60 transition-all duration-700 group-hover:scale-110">
                              {leader.icon}
                           </div>
                        </div>
                        {/* Decorative Icon Badge */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gold p-5 rounded-2xl shadow-2xl z-20 group-hover:rotate-[15deg] transition-all duration-500 border-4 border-primary">
                           <div className="text-primary"><Star className="w-5 h-5" /></div>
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

      {/* Events Preview - Compact */}
      <section className="section-padding container-custom overflow-hidden">
        <div className="flex flex-col sm:flex-row items-end justify-between mb-16 gap-6">
           <div className="max-w-xl">
              <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-3 block underline underline-offset-8">Calendar HUB</span>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-primary leading-tight uppercase tracking-tight">Happening <span className="text-accent italic underline decoration-gold/30">Very Soon</span></h2>
           </div>
           <Link to="/contact" className="text-primary font-black uppercase text-[10px] tracking-widest border-b border-gold/40 pb-1 hover:text-accent transition-colors">FULL SCHEDULE</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {websiteData.upcomingEvents.slice(0, 3).map((event, i) => (
             <EventCard key={event.id} {...event} index={i} />
          ))}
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
