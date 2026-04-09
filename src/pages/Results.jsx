import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Trophy, 
  Star, 
  Award, 
  TrendingUp, 
  GraduationCap, 
  Users, 
  Target, 
  ShieldCheck, 
  Medal, 
  Sparkles, 
  Globe, 
  ChevronRight, 
  Quote 
} from 'lucide-react';
import websiteData from '../data/websiteData.json';

const Achievements = () => {
  const toppers = [
    { rank: 1, name: 'Rohan Sharma',   score: '98.6%', grade: 'Grade 12', stream: 'Science',  year: '2024' },
    { rank: 2, name: 'Ananya Iyer',    score: '97.4%', grade: 'Grade 10', stream: 'Core',     year: '2024' },
    { rank: 3, name: 'Siddharth V',   score: '96.8%', grade: 'Grade 12', stream: 'Commerce', year: '2024' },
    { rank: 4, name: 'Meenakshi R',   score: '96.2%', grade: 'Grade 10', stream: 'Core',     year: '2024' },
    { rank: 5, name: 'Arjun Prasad',  score: '95.9%', grade: 'Grade 12', stream: 'Science',  year: '2024' },
    { rank: 6, name: 'Kavya S',       score: '95.5%', grade: 'Grade 12', stream: 'Commerce', year: '2024' },
  ];

  const rankColors = ['bg-gold text-primary', 'bg-primary/80 text-white', 'bg-accent/80 text-white', 'bg-primary/20 text-primary', 'bg-primary/20 text-primary', 'bg-primary/20 text-primary'];
  const rankLabels = ['1st', '2nd', '3rd', '4th', '5th', '6th'];

  const trophies = [
    { title: 'Chess Zonal Distinction', year: '2014, 2017', provider: 'Pranavsai Kumar - 2nd & 3rd Prize', icon: <Target className="w-10 h-10" /> },
    { title: 'Kho-Kho West Zone Dynasty', year: '2013-2021', provider: 'U14 (2015), U17 (2013,17), U19 (2019-21)', icon: <Trophy className="w-10 h-10" /> },
    { title: 'Basketball Girls U-14', year: '2023-2024', provider: 'Consecutive Champions', icon: <Medal className="w-10 h-10" /> },
    { title: 'Basketball Boys U-14', year: '2014', provider: 'West Zone Winners', icon: <Medal className="w-10 h-10" /> },
    { title: 'Throw Ball U-19', year: '2022', provider: 'Regional Champions', icon: <TrendingUp className="w-10 h-10" /> },
    { title: 'Special Glory from Education Minister', year: '2024', provider: 'ABHIJITH M secured 100 in Tamil', icon: <Star className="w-10 h-10" /> }
  ];

  return (
    <div className="bg-bg min-h-screen">
      {/* Header with Background Accent */}
      <section className="bg-primary pt-48 pb-28 md:pt-60 md:pb-36 relative overflow-hidden border-b-8 border-gold">
         <div className="container-custom relative z-10 text-center">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-6 py-2 rounded-full mb-8 text-gold uppercase tracking-[0.3em] font-black text-[9px]"
            >
               <Target className="w-4 h-4" />
               <span>Achievement Hub</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-5xl md:text-8xl lg:text-9xl font-display font-medium text-white mb-8 leading-none"
            >
               Achievements <span className="text-gold italic underline decoration-white/10 underline-offset-[12px]">& Laurels</span>
            </motion.h1>
            <p className="max-w-2xl mx-auto text-bg/80 font-medium italic text-lg leading-relaxed">
               Consistently raising the bar of academic performance and holistic development. Our records speak for themselves through global excellence.
            </p>
         </div>
         {/* Decorative Blur */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -z-0"></div>
      </section>



      {/* Board Toppers Section */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-4 block underline underline-offset-8">Sparkling Stars</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium text-primary mb-8 italic">Academic Excellence</h2>
            <p className="text-primary/80 font-medium italic">Meet our brightest minds who conquered the board examinations with sheer brilliance.</p>
         </div>

         {/* Top 3 — large highlight chips */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 max-w-4xl mx-auto">
            {toppers.slice(0, 3).map((topper, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
               >
                  <div className={`relative overflow-hidden rounded-3xl p-8 shadow-xl border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    ${i === 0 ? 'bg-primary border-gold shadow-gold/20' : 'bg-white border-primary/10 hover:border-gold/40'}`}>

                     {/* Rank Badge */}
                     <div className={`absolute top-5 right-5 w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black shadow-lg ${rankColors[i]}`}>
                        {rankLabels[i]}
                     </div>

                     {/* Score */}
                     <div className={`text-5xl font-display font-black mb-4 leading-none ${i === 0 ? 'text-gold' : 'text-primary'}`}>
                        {topper.score}
                     </div>

                     {/* Decorative line */}
                     <div className={`h-px w-10 mb-5 ${i === 0 ? 'bg-gold/40' : 'bg-gold'}`} />

                     {/* Name */}
                     <h4 className={`text-xl font-display font-bold uppercase tracking-tight mb-4 ${i === 0 ? 'text-white' : 'text-primary'}`}>
                        {topper.name}
                     </h4>

                     {/* Tags */}
                     <div className="flex flex-wrap gap-2">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border
                          ${i === 0 ? 'bg-white/10 text-white/80 border-white/20' : 'bg-primary/5 text-primary/70 border-primary/10'}`}>
                           {topper.grade}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border
                          ${i === 0 ? 'bg-gold/20 text-gold border-gold/30' : 'bg-gold/10 text-primary/80 border-gold/20'}`}>
                           {topper.stream}
                        </span>
                     </div>

                     {/* Ping dot */}
                     <div className={`absolute bottom-5 right-5 w-2 h-2 rounded-full ${i === 0 ? 'bg-gold' : 'bg-primary/20 group-hover:bg-gold'} transition-colors`}>
                        {i === 0 && <span className="absolute inset-0 rounded-full bg-gold animate-ping opacity-75" />}
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>

         {/* Rank 4-6 — compact horizontal chips */}
         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {toppers.slice(3).map((topper, i) => (
               <motion.div
                  key={i + 3}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i + 3) * 0.08 }}
                  className="flex items-center space-x-4 bg-white border border-primary/5 hover:border-gold/30 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
               >
                  {/* Rank badge */}
                  <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-[11px] font-black shadow-sm ${rankColors[i + 3]}`}>
                     {rankLabels[i + 3]}
                  </div>
                  <div className="min-w-0">
                     <p className="text-sm font-black text-primary uppercase tracking-tight truncate group-hover:text-accent transition-colors">{topper.name}</p>
                     <div className="flex items-center space-x-2 mt-1">
                        <span className="text-gold font-black text-xs">{topper.score}</span>
                        <span className="text-primary/30 text-xs">•</span>
                        <span className="text-primary/50 text-[9px] font-bold uppercase tracking-wider">{topper.stream}</span>
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>
      </section>

      {/* National Achievement Spotlight */}
      <section className="section-padding bg-bg relative overflow-hidden">
         <div className="container-custom">
            <div className="flex flex-col lg:flex-row items-center gap-16 bg-white p-8 md:p-12 rounded-[4rem] border border-gold/20 shadow-premium relative group">
               {/* Achievement Image */}
               <div className="lg:w-1/2 relative">
                  <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-[12px] border-bg shadow-2xl relative z-10 group-hover:rotate-2 transition-transform duration-700">
                     <img src="/images/campus/ach_1.jpeg" alt="MAHALAKSHMI.M Achievement" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <div className="absolute inset-0 bg-gold rounded-[3rem] -z-0 rotate-[-5deg] scale-105 blur-sm opacity-20"></div>
                  
                  {/* Floating Medals Badge */}
                  <div className="absolute -top-6 -right-6 bg-primary p-6 rounded-3xl shadow-2xl z-20 border-4 border-gold group-hover:-translate-y-2 transition-transform duration-500">
                     <div className="flex space-x-2">
                        <Trophy className="w-6 h-6 text-gold" />
                        <Medal className="w-6 h-6 text-white" />
                        <Star className="w-6 h-6 text-gold" />
                     </div>
                  </div>
               </div>

               {/* Achievement Text */}
               <div className="lg:w-1/2 space-y-8">
                  <div className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full text-gold uppercase tracking-[0.2em] font-black text-[9px]">
                     <Globe className="w-3.5 h-3.5" />
                     <span>National Sporting Glory HUB</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-primary leading-tight uppercase tracking-tighter italic">
                     Making the Nation <span className="text-gold underline decoration-primary/10 underline-offset-8">Proud</span>
                  </h2>
                  <div className="p-8 bg-primary rounded-[2.5rem] text-white border-t-4 border-gold shadow-xl">
                     <p className="text-2xl md:text-3xl font-display font-bold italic mb-4">MAHALAKSHMI.M</p>
                     <p className="text-lg text-white/90 font-medium italic leading-relaxed">
                        Won <span className="text-gold font-black underline decoration-white/20">Gold, Silver and Bronze</span> in the 7th National QWAN-ki-do Championship 2024.
                     </p>
                  </div>
                  <p className="text-sm text-primary/60 font-medium italic border-l-4 border-gold/40 pl-6">
                     Our students continue to dominate diverse disciplines, proving that at Shirushti Hub, we architect leaders for every field of human endeavor.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Featured Academic Achievement - Abhijith M */}
      <section className="section-padding bg-bg relative overflow-hidden pt-0">
         <div className="container-custom">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 bg-white p-8 md:p-12 rounded-[4rem] border border-gold/20 shadow-premium relative group">
               {/* Achievement Image */}
               <div className="lg:w-1/2 relative">
                  <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-[12px] border-bg shadow-2xl relative z-10 group-hover:-rotate-2 transition-transform duration-700">
                     <img src="/images/campus/ach_2.jpeg" alt="ABHIJITH M Achievement" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <div className="absolute inset-0 bg-gold rounded-[3rem] -z-0 rotate-[5deg] scale-105 blur-sm opacity-20"></div>
                  
                  {/* Floating Excellence Badge */}
                  <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-3xl shadow-2xl z-20 border-4 border-gold group-hover:translate-y-2 transition-transform duration-500">
                     <div className="flex space-x-2">
                        <GraduationCap className="w-6 h-6 text-gold" />
                        <Star className="w-6 h-6 text-white" />
                        <Award className="w-6 h-6 text-gold" />
                     </div>
                  </div>
               </div>

               {/* Achievement Text */}
               <div className="lg:w-1/2 space-y-8">
                  <div className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full text-gold uppercase tracking-[0.2em] font-black text-[9px]">
                     <Star className="w-3.5 h-3.5" />
                     <span>State Level Academic Glory HUB</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-primary leading-tight uppercase tracking-tighter italic">
                     Centum Excellence <br/><span className="text-gold underline decoration-primary/10 underline-offset-8">Distinction</span>
                  </h2>
                  <div className="p-8 bg-primary rounded-[2.5rem] text-white border-t-4 border-gold shadow-xl">
                     <p className="text-2xl md:text-3xl font-display font-bold italic mb-4">ABHIJITH M</p>
                     <p className="text-lg text-white/90 font-medium italic leading-relaxed">
                        Secured <span className="text-gold font-black underline decoration-white/20">100/100 in Tamil</span> and received a special recognition from the <span className="text-white font-bold">Educational Minister of Tamil Nadu</span>.
                     </p>
                  </div>
                  <p className="text-sm text-primary/60 font-medium italic border-r-4 border-gold/40 pr-6 text-right">
                     Outperforming peers at a state level and bringing home accolades that define the Shirushti standard of linguistic and academic mastery.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Hall of Laurels Section */}
      <section className="section-padding bg-primary border-y-8 border-gold overflow-hidden relative">
         <div className="container-custom relative z-10">
            <div className="max-w-4xl mx-auto">
               <div className="text-center mb-24">
                  <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 block">Beyond Books</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-10 leading-tight">Our Hall of <br/><span className="text-gold italic underline decoration-white/10">Laurels Hub</span></h2>
                  <p className="text-lg text-white/80 font-medium italic mx-auto max-w-xl">From innovation hubs to environmental excellence, Shirushti earns accolades across every sphere of education.</p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {trophies.map((tr, i) => (
                     <div key={i} className="flex items-center space-x-6 bg-white/5 border border-white/10 p-8 rounded-[3rem] hover:bg-white hover:text-primary transition-all duration-500 group/tr cursor-pointer">
                        <div className="w-16 h-16 shrink-0 bg-gold rounded-3xl flex items-center justify-center text-primary group-hover/tr:rotate-[15deg] transition-all">
                           {tr.icon}
                        </div>
                        <div>
                           <h4 className="text-lg font-display font-bold uppercase tracking-tighter text-white group-hover/tr:text-primary leading-tight">{tr.title}</h4>
                           <span className="text-[9px] font-black text-gold uppercase tracking-widest group-hover/tr:text-primary/80 mt-1 block">{tr.provider} • Class {tr.year}</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>



      {/* Final Achievement CTA */}
      <section className="pb-32 container-custom">
         <div className="bg-primary p-12 md:p-20 rounded-[4rem] text-center border-t-8 border-gold shadow-2xl relative overflow-hidden group">
            <Sparkles className="w-12 h-12 text-gold mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-10 uppercase tracking-tighter">Ready to be our next <span className="text-gold italic underline decoration-white/10">Top Scorer?</span></h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative z-10">
               <Link to="/admissions" className="btn-primary py-5 px-12 rounded-xl text-[10px] uppercase tracking-widest shadow-2xl shadow-gold/30">Connect With Admissions</Link>
               <button className="text-white font-black text-[9px] uppercase tracking-widest border-b-2 border-gold/40 pb-2 hover:text-gold transition-all">Explore Career HUB</button>
            </div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
         </div>
      </section>
    </div>
  );
};

export default Achievements;
