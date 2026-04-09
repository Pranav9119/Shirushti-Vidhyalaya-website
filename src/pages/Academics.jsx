import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Palette, 
  Cpu, 
  Trophy, 
  ChevronRight, 
  FileText,
  Microscope,
  Calculator,
  Languages,
  Sparkles,
  Target,
  Rocket
} from 'lucide-react';
import websiteData from '../data/websiteData.json';

const Academics = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('level') || 'lkg-ukg');

  useEffect(() => {
    const level = searchParams.get('level');
    if (level) setActiveTab(level);
  }, [searchParams]);

  const tabs = [
    { id: 'lkg-ukg', label: 'LKG – UKG' },
    { id: 'grade-1-5', label: 'Grade 1 – 5' },
    { id: 'grade-6-8', label: 'Grade 6 – 8' },
    { id: 'grade-9-10', label: '9 – 10' },
    { id: 'grade-11-12', label: '11 – 12' },
  ];

  const academicContent = {
    'lkg-ukg': {
      title: 'Foundation years HUB',
      subtitle: 'Where Curiosity Meets Creativity',
      overview: 'Our foundational curriculum blends Montessori and Play-Way methods, fostering sensory exploration and emotional bonding.',
      approach: 'Activity-based inquiry, focusing on fine motor skills and speech development through storytelling.',
      curriculum: 'Holistic progress mapping without formal stress.',
      subjects: [
        { name: 'Foundational Literacy', icon: <BookOpen className="w-4 h-4" /> },
        { name: 'Numerical Concepts', icon: <Calculator className="w-4 h-4" /> },
        { name: 'Art & Expression', icon: <Palette className="w-4 h-4" /> },
        { name: 'Physical Activity HUB', icon: <Trophy className="w-4 h-4" /> },
        { name: 'Story Telling HUB', icon: <Languages className="w-4 h-4" /> }
      ]
    },
    'grade-1-5': {
      title: 'Primary HUB Level',
      subtitle: 'Building Strong Concept Foundations',
      overview: 'Focusing on analytical and critical thinking through integrated thematic modules across core sciences and arts.',
      approach: 'Hands-on experimentation with laboratory interaction once a week.',
      curriculum: 'Matric / NCERT aligned with Global Programs.',
      subjects: [
        { name: 'English Literature', icon: <BookOpen className="w-4 h-4" /> },
        { name: 'Analytical Math', icon: <Calculator className="w-4 h-4" /> },
        { name: 'EVS & Sciences', icon: <Microscope className="w-4 h-4" /> },
        { name: 'Digital Basics HUB', icon: <Cpu className="w-4 h-4" /> },
        { name: 'Creative Arts', icon: <Palette className="w-4 h-4" /> }
      ]
    },
    'grade-6-8': {
      title: 'Middle school HUB',
      subtitle: 'Nurturing Specialized Inquiry',
      overview: 'Introduces advanced scientific reasoning and complex mathematical problem solving while fostering leadership traits.',
      approach: 'Project-based assessments, collaborative labs, and field research initiatives.',
      curriculum: 'Matric Secondary Foundation Curriculum.',
      subjects: [
         { name: 'Physics Labs', icon: <Cpu className="w-4 h-4" /> },
         { name: 'Modern Chem HUB', icon: <Microscope className="w-4 h-4" /> },
         { name: 'World History', icon: <BookOpen className="w-4 h-4" /> },
         { name: 'Adv. Algebra HUB', icon: <Calculator className="w-4 h-4" /> },
         { name: 'Robotics HUB', icon: <Rocket className="w-4 h-4" /> }
      ]
    },
    'grade-9-10': {
        title: 'Secondary Board HUB',
        subtitle: 'Gateway to Global Careers',
        overview: 'Intensive academic preparation for board examinations with specialized career counseling sessions and mentorship.',
        approach: 'Mock tests, time management modules, and regular remedial workshops.',
        curriculum: 'Matric Board Excellence Program.',
        subjects: [
           { name: 'Board Math X', icon: <Calculator className="w-4 h-4" /> },
           { name: 'Science Suite HUB', icon: <Microscope className="w-4 h-4" /> },
           { name: 'Social Studies', icon: <BookOpen className="w-4 h-4" /> },
           { name: 'Comp Application', icon: <Cpu className="w-4 h-4" /> },
           { name: 'Dual Languages HUB', icon: <Languages className="w-4 h-4" /> }
        ]
      },
      'grade-11-12': {
        title: 'Senior Secondary HUB',
        subtitle: 'Specializing for Higher Education',
        overview: 'Expert-led streams in Science and Commerce designed for competitive success in global entrance exams.',
        approach: 'Professional coaching, internship orientations, and university application support.',
        curriculum: 'Higher Secondary Board Excellence.',
        subjects: [
           { name: 'MPC / BiPC Hub', icon: <Microscope className="w-4 h-4" /> },
           { name: 'Accounts / Eco HUB', icon: <Calculator className="w-4 h-4" /> },
           { name: 'Informatics HUB', icon: <Cpu className="w-4 h-4" /> },
           { name: 'Applied Psycho', icon: <GraduationCap className="w-4 h-4" /> },
           { name: 'Career Prep HUB', icon: <ChevronRight className="w-4 h-4" /> }
        ]
      }
  };

  const content = academicContent[activeTab];

  return (
    <div className="bg-bg min-h-screen">
      {/* Header - Scaled down */}
      <section className="bg-primary pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden border-b-8 border-gold text-center">
         <div className="container-custom relative z-10">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full mb-6 text-gold uppercase tracking-[0.2em] font-black text-[8px]"
            >
               <BookOpen className="w-3.5 h-3.5" />
               <span>Knowledge Spectrum HUB</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 uppercase tracking-tighter"
            >
               Academics <span className="text-gold italic underline decoration-white/10 underline-offset-8">HUB Spectrum</span>
            </motion.h1>
            <p className="max-w-xl mx-auto text-bg/80 font-medium italic text-base leading-relaxed">
               A world-class curriculum designed for holistic inquiry and individual growth at Vidhyalaya.
            </p>
         </div>
         {/* Decorative Blur - Scaled down */}
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] -z-0"></div>
      </section>

      {/* Tabs Navigation - Compact Scale */}
      <section className="sticky top-16 md:top-20 z-40 bg-white shadow-xl shadow-primary/5 py-4 overflow-hidden">
         <div className="container-custom overflow-x-auto hide-scrollbar">
            <div className="flex space-x-6 md:space-x-10 min-w-max justify-start lg:justify-center px-4">
               {tabs.map((tab) => (
                  <button 
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={`pb-2 px-1 text-[9px] font-black uppercase tracking-[0.2em] transition-all relative group ${
                        activeTab === tab.id ? 'text-primary' : 'text-primary/60 hover:text-gold'
                     }`}
                  >
                     <span className="relative z-10">{tab.label}</span>
                     {activeTab === tab.id && (
                        <motion.div 
                           layoutId="activeUnderline"
                           className="absolute bottom-[-4px] inset-x-0 h-[3px] bg-gold rounded-full"
                        />
                     )}
                  </button>
               ))}
            </div>
         </div>
      </section>

      {/* Main Tab Content - Scaled down */}
      <section className="section-padding container-custom min-h-[500px] overflow-hidden">
         <AnimatePresence mode="wait">
            <motion.div
               key={activeTab}
               initial={{ opacity: 0, scale: 0.98, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 1.02, y: -20 }}
               transition={{ duration: 0.4 }}
               className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
               <div className="lg:col-span-12 max-w-2xl mx-auto text-center mb-10">
                  <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-primary/5">Tab Spotlight HUB</span>
                  <h2 className="text-3xl md:text-5xl font-display font-medium text-primary mb-6 italic leading-tight uppercase tracking-tight">{content.title}</h2>
               </div>

               <div className="lg:col-span-12 xl:col-span-7">
                  <div className="relative mb-8">
                     <span className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-3 block italic">{content.subtitle}</span>
                     <p className="text-lg md:text-xl text-primary font-medium italic mb-10 leading-relaxed opacity-80 border-l-4 border-gold/20 pl-8 bg-white p-8 rounded-3xl shadow-lg shadow-primary/5">
                        "{content.overview}"
                     </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="p-8 bg-white rounded-2xl shadow-xl shadow-primary/5 border border-accent/5 hover:border-gold transition-all group">
                        <div className="w-12 h-12 bg-bg rounded-xl flex items-center justify-center text-primary group-hover:bg-gold transition-all mb-4 shadow-sm">
                           <Target className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-display font-bold text-primary italic mb-2 uppercase tracking-tight">Teaching HUB Approach</h4>
                        <p className="text-[12px] font-medium text-primary/80 italic leading-relaxed">{content.approach}</p>
                     </div>
                     <div className="p-8 bg-white rounded-2xl shadow-xl shadow-primary/5 border border-accent/5 hover:border-gold transition-all group">
                        <div className="w-12 h-12 bg-bg rounded-xl flex items-center justify-center text-primary group-hover:bg-gold transition-all mb-4 shadow-sm">
                           <Rocket className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-display font-bold text-primary italic mb-2 uppercase tracking-tight">Standard HUB</h4>
                        <p className="text-[12px] font-medium text-primary/80 italic leading-relaxed">{content.curriculum}</p>
                     </div>
                  </div>
               </div>

               <div className="lg:col-span-12 xl:col-span-5 relative mt-8 xl:mt-0">
                  <div className="bg-primary p-10 md:p-12 rounded-3xl text-white shadow-2xl relative z-10 border-t-8 border-gold overflow-hidden">
                     <div className="relative z-10">
                        <h4 className="text-xl font-display font-bold italic underline decoration-gold/20 underline-offset-8 mb-8 flex items-center uppercase tracking-tight">
                           <Sparkles className="w-5 h-5 mr-3 text-gold" /> Core HUB Modules
                        </h4>
                        <div className="space-y-4">
                           {content.subjects.map((sub, i) => (
                              <motion.div 
                                 key={i} 
                                 className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white hover:text-primary transition-all duration-300 cursor-pointer group/sub"
                              >
                                 <div className="flex items-center space-x-4">
                                    <div className="text-gold group-hover/sub:text-primary transition-colors">{sub.icon}</div>
                                    <span className="text-[10px] font-black uppercase tracking-widest">{sub.name}</span>
                                 </div>
                                 <ChevronRight className="w-3.5 h-3.5 opacity-20" />
                              </motion.div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
         </AnimatePresence>
      </section>

      {/* Assessment Section - Scaled down */}
      <section className="section-padding container-custom">
         <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-accent/5">
            <div className="lg:col-span-12 xl:col-span-4 relative text-center">
               <div className="aspect-square bg-primary rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-2xl relative z-10 border border-white/5 max-w-[280px] mx-auto">
                  <FileText className="w-16 h-16 text-gold mb-6" />
                  <h3 className="text-white font-display font-bold text-2xl uppercase leading-tight tracking-tight">Board Prep <br/><span className="text-gold italic">Calendars</span></h3>
                  <p className="text-bg/60 text-[8px] font-black uppercase tracking-widest mt-8">Academic Session HUB 2026</p>
               </div>
            </div>
            
            <div className="lg:col-span-12 xl:col-span-8">
               <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-4 block underline underline-offset-4 decoration-primary/5">Matric Assessment HUB</span>
               <h2 className="text-3xl md:text-4xl font-display font-medium text-primary mb-6 leading-tight uppercase tracking-tight">Exams & Holistic Hub Evaluation</h2>
               <p className="text-base text-primary/80 font-medium italic mb-10 leading-relaxed">We prioritize continuous assessment over final fear. Diagnostic tests help us identify learning gaps early for board success.</p>
               
               <div className="flex flex-wrap gap-4">
                  <button className="btn-primary py-4 px-8 rounded-lg text-[10px] shadow-lg shadow-gold/10">Download HUB Calendar (Primary)</button>
                  <button className="btn-primary py-4 px-8 rounded-lg text-[10px] shadow-lg shadow-gold/10 bg-primary text-white border-none">Download HUB Calendar (Higher)</button>
               </div>
            </div>
         </div>
      </section>

      {/* Inquiry Strip - Compact */}
      <section className="pb-24 container-custom">
         <div className="bg-accent p-12 rounded-[2.5rem] text-center border-b-8 border-gold shadow-2xl relative overflow-hidden group">
            <h2 className="text-white font-display font-medium text-3xl mb-8 italic uppercase tracking-tighter">Join the next wave of <span className="text-gold underline decoration-gold/20">innovators HUB.</span></h2>
            <Link to="/contact" className="btn-primary py-4 px-12 rounded-lg text-xs uppercase tracking-widest shadow-2xl shadow-gold/30 inline-flex items-center group/btn font-black">
               Enquire HUB Seat Availability 
               <ChevronRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Academics;
