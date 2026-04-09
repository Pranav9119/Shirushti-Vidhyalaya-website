import React from 'react';
import { motion } from 'framer-motion';
import { 
  Music, 
  Palette, 
  Trophy, 
  Users, 
  Camera, 
  Sparkles, 
  Zap, 
  Rocket, 
  Mic, 
  Tv, 
  Globe, 
  Heart, 
  Target, 
  Star, 
  ChevronRight, 
  Microscope,
  Cpu,
  Volleyball,
  ShieldCheck
} from 'lucide-react';
import websiteData from '../data/websiteData.json';

const StudentLife = () => {
  const clubs = [
    { title: 'Dramatic Arts', icon: <Mic className="w-8 h-8" />, desc: 'Cultivating expression through specialized theater and public speaking modules.', students: '120+' },
    { title: 'Robotics & STEM', icon: <Cpu className="w-8 h-8" />, desc: 'Building the future hubs of technology through specialized coding & AI modules.', students: '90+' },
    { title: 'Fine Arts Studio', icon: <Palette className="w-8 h-8" />, desc: 'Discovering the inner artist through painting, sculpting, and digital media.', students: '110+' },
    { title: 'Musical Symphony', icon: <Music className="w-8 h-8" />, desc: 'Orchestrating harmony through classical and contemporary music training.', students: '80+' }
  ];

  const houseSystem = [
    { name: 'Charity', color: 'bg-red-600', motto: 'Heart of Compassion' },
    { name: 'Honour', color: 'bg-blue-700', motto: 'Pillar of Integrity' },
    { name: 'Loyalty', color: 'bg-emerald-600', motto: 'Bond of Trust' },
    { name: 'Truth', color: 'bg-yellow-400', motto: 'Path of Wisdom' }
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
               <Sparkles className="w-4 h-4" />
               <span>Vibrant Hub Ecosystem</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-5xl md:text-8xl lg:text-9xl font-display font-medium text-white mb-8 leading-none"
            >
               A Day at <span className="text-gold italic underline decoration-white/10 underline-offset-[12px]">Shirushti Hub</span>
            </motion.h1>
            <p className="max-w-2xl mx-auto text-bg/80 font-medium italic text-lg leading-relaxed">
               Beyond the classrooms, we build memories that stay. A holistic environment where every student finds their unique passion.
            </p>
         </div>
         {/* Decorative Blur */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -z-0"></div>
      </section>

      {/* Clubs Grid Section */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-4 block underline underline-offset-8">Passion Hubs</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-primary mb-8 italic">Clubs & Activities</h2>
            <p className="text-primary/80 font-medium italic">Discover your spark in our specialized hobby clubs designed for creative growth.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {clubs.map((club, i) => (
               <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-12 rounded-[4rem] card-hover shadow-2xl shadow-primary/5 flex flex-col group transition-all duration-700 hover:-translate-y-4"
               >
                  <div className="w-20 h-20 rounded-3xl bg-bg flex items-center justify-center mb-10 text-primary group-hover:bg-gold transition-colors duration-500">
                     {club.icon}
                  </div>
                  <h4 className="text-2xl font-display font-bold text-primary mb-6 italic transition-colors group-hover:text-accent lowercase tracking-tighter">{club.title}</h4>
                  <p className="text-sm font-medium text-primary/80 leading-relaxed italic mb-10">{club.desc}</p>
                  <div className="mt-auto pt-6 border-t border-accent/5 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-primary/70 group-hover:text-gold transition-colors underline decoration-gold/0 group-hover:decoration-gold/100 underline-offset-4">
                     <span>{club.students} Members</span>
                     <ChevronRight className="w-4 h-4 animate-pulse" />
                  </div>
               </motion.div>
            ))}
         </div>
      </section>

      {/* House System Highlight */}
      <section className="section-padding bg-primary border-y-8 border-gold overflow-hidden relative">
         <div className="container-custom relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-24">
               <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 block">Legacy Foundations</span>
               <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-10 leading-tight">The House System HUB</h2>
               <p className="text-lg text-bg/80 font-medium italic max-w-xl mx-auto border-l-4 border-gold/30 pl-8 leading-relaxed">
                  Every student belongs to a legacy. A structure designed to foster healthy competition, collective spirit, and house pride.
               </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
               {houseSystem.map((house, i) => (
                  <motion.div 
                     key={i}
                     whileHover={{ y: -10 }}
                     className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] relative group hover:bg-white hover:text-primary transition-all duration-500 overflow-hidden text-center cursor-pointer"
                  >
                     <div className={`w-16 h-1 bg-gold mx-auto mb-10 scale-x-50 group-hover:scale-x-100 transition-transform`}></div>
                     <h4 className="text-3xl font-display font-black uppercase italic tracking-tighter group-hover:text-primary text-white mb-6 underline decoration-gold/30 group-hover:decoration-gold/100 underline-offset-[10px]">{house.name}</h4>
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold/80 group-hover:text-primary mb-12">{house.motto} House</p>
                     <div className={`w-20 h-20 rounded-3xl mx-auto border-4 border-white/10 flex items-center justify-center p-4`}>
                        <div className={`w-full h-full rounded-2xl ${house.color} shadow-2xl`}></div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
         {/* Background Decoration */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-[180px] opacity-10 -z-0"></div>
      </section>

      {/* Sports & Physical Hub Section */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 relative group">
               <div className="aspect-square rounded-[5rem] overflow-hidden shadow-2xl bg-white border-[20px] border-white group-hover:border-gold transition-all duration-700 relative z-10">
                  <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80" alt="Sports Hub" className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[2000ms]" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <Target className="w-20 h-20 text-gold animate-ping" />
                  </div>
               </div>
               {/* Background Shadow */}
               <div className="absolute inset-0 bg-accent rounded-full blur-[150px] opacity-10"></div>
            </div>
            
            <div className="lg:w-1/2">
               <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 block">Beyond Textbooks</span>
               <h2 className="text-4xl md:text-6xl font-display font-medium text-primary mb-10 leading-tight">Athletics <span className="text-accent italic underline decoration-gold/30">Hub Pinnacle</span></h2>
               <p className="text-lg text-primary/80 font-medium italic mb-12 leading-loose">"A healthy mind resides in a healthy body." Shirushti Hub hosts multiple institutional sports events and actively participates in inter-school competitions across the West Zone. We nurture talent in diverse disciplines including Kho-Kho, Volley Ball, Throw Ball, Basketball, Football, Chess, Carrom, Table Tennis, Athletics, and Hand Ball.</p>
               
               <div className="grid grid-cols-2 gap-8">
                  {[
                     { label: 'Synthetic Tracks', icon: <Zap className="w-5 h-5" /> },
                     { label: 'Indoor Arena', icon: <Volleyball className="w-5 h-5" /> },
                     { label: 'Pro Coaching', icon: <Users className="w-5 h-5" /> },
                     { label: 'State Tournaments', icon: <Trophy className="w-5 h-5" /> }
                  ].map((feat, i) => (
                     <div key={i} className="flex items-center space-x-4 bg-white p-6 rounded-3xl border border-accent/5 hover:border-gold transition-all duration-300">
                        <div className="text-gold">{feat.icon}</div>
                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{feat.label}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>



      {/* Student Council Highlight */}
      <section className="section-padding bg-bg border-t-8 border-white/5">
         <div className="container-custom">
            <div className="bg-primary p-12 md:p-24 rounded-[4rem] text-center relative overflow-hidden group border-t-8 border-gold shadow-2xl">
               <div className="relative z-10 max-w-4xl mx-auto">
                  <Star className="w-12 h-12 text-gold mx-auto mb-10 fill-gold" />
                  <h2 className="text-4xl md:text-7xl font-display font-medium text-white mb-10 italic lowercase tracking-tighter">Student Leadership HUB</h2>
                  <p className="text-xl text-bg/80 font-medium italic mb-16 max-w-2xl mx-auto">The Student Council at Shirushti represents the voice of the students, fostering democratic values and organizational skills from an early age.</p>
                  <div className="flex flex-wrap justify-center gap-10">
                     {[
                        { role: 'Head Boy', name: 'Kabir V' },
                        { role: 'Head Girl', name: 'Ishani S' },
                        { role: 'Cultural Prefect', name: 'Rohan R' }
                     ].map((leader, i) => (
                        <div key={i} className="flex flex-col items-center">
                           <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 mb-4 flex items-center justify-center text-gold group-hover:border-gold transition-colors">
                              <ShieldCheck className="w-10 h-10" />
                           </div>
                           <h4 className="text-white font-display font-black text-sm uppercase tracking-tighter italic">{leader.name}</h4>
                           <span className="text-gold/80 text-[9px] font-black uppercase tracking-[0.3em] mt-1">{leader.role}</span>
                        </div>
                     ))}
                  </div>
               </div>
               {/* Background Glimmer */}
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default StudentLife;
