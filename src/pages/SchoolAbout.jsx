import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, History, Users, Target, BookOpenText, ShieldCheck, Sparkles, Rocket, ChevronRight, Globe, GraduationCap, Quote } from 'lucide-react';
import websiteData from '../data/websiteData.json';

const SchoolAbout = () => {
  const leadership = [
    { 
      name: websiteData.schoolInfo.correspondent.name, 
      role: websiteData.schoolInfo.correspondent.role, 
      photo: websiteData.schoolInfo.correspondent.photo, 
      quote: "Values define the foundation of a great global leader and a resilient mind." 
    },
    { 
      name: websiteData.schoolInfo.secretary.name, 
      role: websiteData.schoolInfo.secretary.role, 
      photo: websiteData.schoolInfo.secretary.photo, 
      quote: "Innovation in the classroom ensures future world-readiness for every child." 
    }
  ];

  const timeline = [
    { year: '1997', title: 'The Foundation', desc: 'Starting as a small Montessori hub with a vision for excellence.' },
    { year: '2000', title: 'Matric Expansion', desc: 'Achieved recognition and expanded to higher secondary schooling.' },
    { year: '2015', title: 'Innovation Hub', desc: 'Introduced high-tech IoT and Robotics labs for all grade levels.' },
    { year: '2023', title: 'Silver Jubilee', desc: 'Celebrating 25 Years of Excellence in architecting student futures.' }
  ];

  return (
    <div className="bg-bg min-h-screen">
      {/* Header - Scaled down */}
      <section className="bg-primary pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden border-b-8 border-gold">
         <div className="container-custom relative z-10 text-center">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full mb-6 text-gold uppercase tracking-[0.2em] font-black text-[8px]"
            >
               <History className="w-3.5 h-3.5" />
               <span>Legacy Story HUB • Since 1997</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 uppercase tracking-tighter"
            >
               The Saga of <span className="text-gold italic underline decoration-white/10 underline-offset-8">Shirushti Hub</span>
            </motion.h1>
            <p className="max-w-xl mx-auto text-bg/80 font-medium italic text-base leading-relaxed">
               Discover the journey of Shirushti Vidhyalaya from a small spark in 1997 to one of the most innovative educational hubs in the region.
            </p>
         </div>
         {/* Decorative Blur - scaled down */}
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] -z-0"></div>
      </section>

      {/* Vision & Mission - Scaled down */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-8 lg:pr-8">
               <div className="p-8 bg-white rounded-3xl hover:border-gold border-2 border-transparent shadow-xl transition-all duration-700 group">
                  <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-3 block underline underline-offset-4 decoration-primary/10">Our Vision HUB</span>
                  <p className="text-xl md:text-2xl font-display font-medium text-primary italic leading-tight group-hover:text-accent uppercase tracking-tight">"To nurture enlightened, responsible, and innovative leaders who value cultural roots while embracing technology."</p>
                  <div className="mt-6 flex items-center space-x-4 text-[9px] font-black text-primary/70 uppercase tracking-widest">
                     <Target className="w-4 h-4 text-gold animate-pulse" /> <span>Strategic Target 2030</span>
                  </div>
               </div>
               <div className="p-8 bg-primary rounded-3xl border-t-4 border-gold shadow-xl transition-all duration-700 group text-white">
                  <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-3 block underline underline-offset-4 decoration-white/5">Our Mission HUB</span>
                  <p className="text-base md:text-lg font-medium text-bg/80 italic leading-relaxed uppercase tracking-tight">"Providing an eco-friendly, hi-tech environment where students transition into thinkers through inquiry-based learning and discipline."</p>
                  <div className="mt-6 flex items-center space-x-4 text-[9px] font-black text-white/60 uppercase tracking-widest leading-none">
                     <Award className="w-4 h-4 text-gold animate-bounce-slow" /> <span>Academic Excellence Hub</span>
                  </div>
               </div>
            </div>
            
            <div className="relative group">
                <div className="aspect-[4/3] bg-primary rounded-3xl overflow-hidden shadow-2xl border-[8px] border-white group-hover:border-gold transition-all duration-1000 relative z-10 max-w-[500px] mx-auto">
                   <img src="/images/campus/Shirushti_2 (2).jpeg" alt="Shirushti Vidhyalaya Main Campus Building" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" />
                </div>
            </div>
         </div>
      </section>

      {/* School Motto Section */}
      <section className="section-padding bg-primary border-y-8 border-gold overflow-hidden relative">
         <div className="container-custom relative z-10 text-center">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 block">Our Guiding Principles</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-16 italic uppercase tracking-tighter">The <span className="text-gold underline decoration-white/10">Motto</span> of Shirushti</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
               {[
                  { word: 'Honesty', tamil: 'நேர்மை', icon: '⚖️', desc: 'Truthfulness in thought, word, and deed forms the cornerstone of every Shirushti student.' },
                  { word: 'Faith', tamil: 'நம்பிக்கை', icon: '🌟', desc: 'Unwavering belief in oneself and the institution fuels the journey toward excellence.' },
                  { word: 'Devotion', tamil: 'பக்தி', icon: '🔥', desc: 'Deep commitment to learning, purpose, and community defines the spirit of Shirushti.' }
               ].map((value, i) => (
                  <motion.div
                     key={i}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ delay: i * 0.15 }}
                     className="bg-white/5 border border-white/10 hover:border-gold rounded-[3rem] p-10 group transition-all duration-500 hover:bg-white/10"
                  >
                     <div className="text-5xl mb-6">{value.icon}</div>
                     <h3 className="text-3xl font-display font-black text-gold italic uppercase tracking-tighter mb-1">{value.word}</h3>
                     <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-6">{value.tamil}</p>
                     <p className="text-white/70 text-sm font-medium italic leading-relaxed">{value.desc}</p>
                  </motion.div>
               ))}
            </div>
         </div>
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -z-0"></div>
      </section>

      {/* Leadership Section - Dark Executive Hub */}
      <section className="section-padding bg-primary relative overflow-hidden border-y-8 border-gold/10">
         <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-28">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.4em] mb-4 block">Foundation Pillars</span>
               <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 underline decoration-gold/20 underline-offset-[12px] uppercase tracking-tighter">Visionary Leadership Hub</h2>
               <p className="text-bg/60 font-bold italic text-base">Meet the minds architecting the future of excellence at Shirushti Hub.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-5xl mx-auto px-4 md:px-0">
               {leadership.map((leader, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     whileHover={{ y: -10, rotateX: 2, rotateY: 2 }}
                     viewport={{ once: true }}
                     className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[4rem] border border-white/10 shadow-2xl flex flex-col items-center text-center group transition-all duration-700 relative overflow-hidden"
                  >
                     {/* Executive Glow Background */}
                     <div className="absolute top-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
                     
                     <div className="relative mb-12">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] overflow-hidden border-8 border-white/10 shadow-premium relative z-10 group-hover:rotate-6 transition-transform duration-700 bg-primary flex items-center justify-center">
                           <Users className="w-12 h-12 md:w-16 md:h-16 text-white group-hover:text-gold transition-colors" />
                        </div>
                        <div className="absolute inset-0 bg-gold rounded-[2.5rem] -z-0 rotate-[-12deg] scale-105 group-hover:rotate-0 transition-all duration-700 shadow-xl shadow-gold/20"></div>
                     </div>

                     <h4 className="text-xl md:text-3xl font-display font-black text-white uppercase tracking-[0.2em] transition-all group-hover:text-gold leading-tight">
                        {leader.name}
                     </h4>
                     
                     <div className="mt-5 px-8 py-2.5 bg-white/5 border border-white/10 rounded-full inline-block">
                        <span className="text-gold text-[11px] font-black uppercase tracking-[0.4em]">{leader.role}</span>
                     </div>
                     
                     <div className="mt-12 relative max-w-md">
                        <Quote className="absolute -top-8 -left-8 w-12 h-12 text-gold/20 rotate-180" />
                        <p className="text-lg italic font-bold text-bg/70 leading-relaxed group-hover:text-white transition-colors relative z-10 font-serif">
                           "{leader.quote}"
                        </p>
                        <Quote className="absolute -bottom-8 -right-8 w-12 h-12 text-gold/20" />
                     </div>

                     {/* Premium Bottom Bar */}
                     <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* History Timeline - Compact scale */}
      <section className="section-padding bg-primary border-y-4 border-gold overflow-hidden relative">
         <div className="container-custom relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-white/10">Legacy Trail HUB</span>
               <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 italic uppercase tracking-tighter">Through the Decades</h2>
               <p className="text-base text-bg/70 font-medium italic max-w-lg mx-auto border-l-2 border-gold/30 pl-6">
                  Relive the chapters of development that built our Excellence Hub.
               </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
               {timeline.map((item, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? '' : 'md:flex-row-reverse text-right'}`}
                  >
                     <div className="w-24 h-24 flex items-center justify-center shrink-0">
                        <div className="text-5xl lg:text-6xl font-display font-black text-gold/60 italic rotate-[-12deg] group-hover:text-gold transition-colors duration-700 select-none">{item.year}</div>
                     </div>
                     <div className={`p-8 md:p-10 bg-white/5 border border-white/10 rounded-3xl flex-grow hover:bg-white hover:text-primary transition-all duration-700 group cursor-default shadow-xl ${i % 2 === 0 ? 'hover:rotate-1' : 'hover:rotate-[-1]'}`}>
                        <div className="flex flex-col">
                           <h4 className="text-lg font-display font-bold text-white group-hover:text-primary italic transition-colors mb-2 uppercase tracking-tight">{item.title}</h4>
                           <p className="text-sm text-white/80 group-hover:text-primary/60 font-medium italic transition-colors leading-relaxed">{item.desc}</p>
                           <div className={`mt-4 w-10 h-0.5 bg-gold transition-all duration-700 ${i % 2 === 0 ? 'mr-auto' : 'ml-auto'}`}></div>
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Affiliation Section - Compact scale */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="bg-white p-8 md:p-16 rounded-[2.5rem] text-center border border-accent/5 shadow-xl relative group">
            <h2 className="text-3xl md:text-4xl font-display font-medium text-primary mb-10 underline decoration-gold/20 underline-offset-8 uppercase tracking-tight leading-none">Recognized Excellence HUB</h2>
            <div className="flex flex-wrap justify-center gap-8 lg:gap-16 grayscale group-hover:grayscale-0 transition-all duration-700">
               {[
                  { name: 'Matric Board', icon: <GraduationCap className="w-10 h-10" />, info: 'Higher Sec Certified' },
                  { name: 'ISO Standards', icon: <ShieldCheck className="w-10 h-10" />, info: '9001:2024 HUB' },
                  { name: 'Sustainable Hub', icon: <Globe className="w-10 h-10" />, info: 'Partner Hub 2026' },
                  { name: 'Rocket Hub', icon: <Rocket className="w-10 h-10" />, info: 'Platinum Badge' }
               ].map((aff, i) => (
                  <div key={i} className="flex flex-col items-center">
                     <div className="w-16 h-16 bg-bg rounded-2xl flex items-center justify-center text-primary mb-4 transition-all hover:rotate-12 hover:bg-gold hover:text-white">
                        {aff.icon}
                     </div>
                     <h4 className="text-[10px] font-display font-black text-primary uppercase tracking-widest leading-none">{aff.name}</h4>
                     <span className="mt-1 text-[8px] font-black text-primary/60 uppercase tracking-[0.1em]">{aff.info}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Final Call To Hub Section - Scaled down */}
      <section className="pb-24 container-custom">
         <div className="bg-primary p-12 md:p-16 rounded-[3rem] border-t-4 border-gold relative overflow-hidden shadow-2xl text-center group">
            <Sparkles className="w-8 h-8 text-gold mx-auto mb-6 animate-bounce-slow" />
            <h2 className="text-3xl md:text-6xl font-display font-medium text-white mb-6 italic uppercase tracking-tighter leading-none">Architecting the next <br/><span className="text-gold underline decoration-white/10 underline-offset-4">Educational Revolution HUB</span></h2>
            <p className="text-base text-bg/80 font-medium italic mb-10 max-w-lg mx-auto border-l-2 border-gold/10 pl-6">Join the journey of innovation and value-based excellence that started in 1997.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <Link to="/admissions" className="btn-primary py-4 px-10 rounded-lg text-xs font-black uppercase tracking-widest shadow-2xl shadow-gold/20 leading-none flex items-center">
                  GET ADMISSION HUB <ChevronRight className="ml-2 w-4 h-4" />
               </Link>
               <button className="text-white text-[9px] font-black uppercase tracking-widest border-b border-gold/20 pb-1 hover:text-gold transition-colors">VIRTUAL TOUR HUB</button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default SchoolAbout;
