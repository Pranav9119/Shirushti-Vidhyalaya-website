import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ClipboardCheck, 
  UserPlus, 
  CalendarCheck, 
  GraduationCap, 
  FileText, 
  Mail, 
  Phone, 
  User, 
  School,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Clock,
  Download,
  Sparkles,
  ShieldCheck,
  Star
} from 'lucide-react';
import websiteData from '../data/websiteData.json';

const Admissions = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    grade: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const steps = [
    { title: 'Online Inquiry', icon: <Mail className="w-6 h-6" />, desc: 'Submit the digital interest form below to start.' },
    { title: 'Form & Fees', icon: <FileText className="w-6 h-6" />, desc: 'Purchase and submit the official registration form.' },
    { title: 'Interactive Meet', icon: <UserPlus className="w-6 h-6" />, desc: 'An interaction for primary/middle, or a test for high school.' },
    { title: 'Final Enrollment', icon: <ClipboardCheck className="w-6 h-6" />, desc: 'Deposit of admission fee and original docs submission.' }
  ];

  const handleNext = () => currentStep < steps.length && setCurrentStep(prev => prev + 1);
  const handleBack = () => currentStep > 1 && setCurrentStep(prev => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API delay logic here
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
               <GraduationCap className="w-4 h-4" />
               <span>Gateway To Hub</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-5xl md:text-8xl lg:text-9xl font-display font-medium text-white mb-8 leading-none"
            >
               Secure Your <span className="text-gold italic underline decoration-white/10 underline-offset-[12px]">Future Hub</span>
            </motion.h1>
            <p className="max-w-2xl mx-auto text-bg/80 font-medium italic text-lg leading-relaxed">
               Start your child's journey with a seamless, digitally-supported admission process for the 2026-27 academic session.
            </p>
         </div>
         {/* Decorative Blur */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -z-0"></div>
      </section>

      {/* Visual Stepper Area */}
      <section className="section-padding container-custom overflow-hidden">
         <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-medium text-primary mb-8 underline decoration-gold/30 underline-offset-8">Simplified Procedures</h2>
            <p className="text-primary/80 font-medium italic">Four simple steps to join the Shirushti family.</p>
         </div>

         <div className="relative mb-32 group">
            {/* Stepper Progress Connector (PC) */}
            <div className="absolute top-[45px] left-0 w-full h-[6px] bg-primary/5 -translate-y-1/2 z-0 hidden lg:block rounded-full"></div>
            {/* Stepper Progress Connector (Mobile) */}
            <div className="absolute left-[39px] top-0 w-[4px] h-full bg-primary/5 -translate-x-1/2 z-0 block lg:hidden rounded-full"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-20 relative z-10">
               {steps.map((step, index) => {
                  const stepNum = index + 1;
                  const isActive = stepNum === currentStep;
                  const isCompleted = stepNum < currentStep;

                  return (
                     <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex lg:flex-col items-center lg:text-center space-x-10 lg:space-x-0"
                     >
                        {/* Step Disc/Icon */}
                        <div className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center transition-all duration-700 shadow-2xl relative shrink-0 group ${
                           isActive ? 'bg-gold text-primary rotate-[15deg] scale-110 z-20' : 
                           isCompleted ? 'bg-accent/80 text-white' : 'bg-primary/5 text-primary/60'
                        }`}>
                           {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : step.icon}
                           {/* Pulse for active */}
                           {isActive && <div className="absolute inset-0 rounded-[2.5rem] bg-gold/30 animate-ping"></div>}
                        </div>
                        
                        {/* Step Description */}
                        <div className="flex flex-col lg:items-center mt-0 lg:mt-12">
                           <h4 className={`text-xl font-display font-bold uppercase tracking-tighter italic transition-colors duration-500 ${isActive ? 'text-primary' : 'text-primary/60'}`}>
                              {step.title}
                           </h4>
                           <p className="mt-4 text-sm font-medium text-primary/80 leading-relaxed italic max-w-[200px] lg:mx-auto">
                              {step.desc}
                           </p>
                           <div className={`mt-6 w-10 h-1 rounded-full transition-all duration-500 mx-0 lg:mx-auto ${isActive ? 'bg-gold w-20' : 'bg-primary/5 w-10'}`}></div>
                        </div>
                     </motion.div>
                  );
               })}
            </div>
         </div>
      </section>

      {/* Main Grid: Enquiry Form & Download Center */}
      <section className="section-padding bg-bg/50 border-y-8 border-white/5">
         <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
               
               {/* Inquiry Form */}
               <div className="lg:col-span-7">
                  <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl shadow-primary/5 border border-accent/5">
                     <h3 className="text-4xl font-display font-medium text-primary mb-12 uppercase tracking-tighter">Manifest Your <span className="text-accent underline decoration-gold/30">Interest Hub</span></h3>
                     
                     <AnimatePresence mode="wait">
                        {!submitted ? (
                           <motion.form 
                              key="form"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              onSubmit={handleSubmit}
                              className="space-y-12"
                           >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                 <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-primary/80 uppercase tracking-widest pl-4">
                                       <User className="w-4 h-4 text-gold" />
                                       <span>Parent Full Name</span>
                                    </div>
                                    <input required type="text" name="parentName" value={formData.parentName} onChange={handleInputChange} className="w-full bg-bg border-none rounded-xl px-8 py-5 text-sm font-bold text-primary focus:ring-4 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 shadow-inner" placeholder="Rahul Sharma" />
                                 </div>
                                 <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-primary/80 uppercase tracking-widest pl-4">
                                       <Phone className="w-4 h-4 text-gold" />
                                       <span>Phone Number</span>
                                    </div>
                                    <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-bg border-none rounded-xl px-8 py-5 text-sm font-bold text-primary focus:ring-4 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 shadow-inner" placeholder="+91 999 000 1111" />
                                 </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                 <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-primary/80 uppercase tracking-widest pl-4">
                                       <UserPlus className="w-4 h-4 text-gold" />
                                       <span>Child's Full Name</span>
                                    </div>
                                    <input required type="text" name="childName" value={formData.childName} onChange={handleInputChange} className="w-full bg-bg border-none rounded-xl px-8 py-5 text-sm font-bold text-primary focus:ring-4 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 shadow-inner" placeholder="Punit Sharma" />
                                 </div>
                                 <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-primary/80 uppercase tracking-widest pl-4">
                                       <School className="w-4 h-4 text-gold" />
                                       <span>Target Grade</span>
                                    </div>
                                    <select required name="grade" value={formData.grade} onChange={handleInputChange} className="w-full bg-bg border-none rounded-xl px-8 py-5 text-sm font-bold text-primary focus:ring-4 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 shadow-inner appearance-none cursor-pointer">
                                       <option value="">Select Grade</option>
                                       <option value="lkg">LKG - UKG</option>
                                       <option value="g1-5">Grade 1 - 5</option>
                                       <option value="g6-8">Grade 6 - 8</option>
                                       <option value="g9-10">Grade 9 - 10</option>
                                       <option value="g11-12">Grade 11 - 12</option>
                                    </select>
                                 </div>
                              </div>

                              <div className="space-y-4">
                                 <div className="flex items-center space-x-3 text-[10px] font-black text-primary/80 uppercase tracking-widest pl-4">
                                    <Mail className="w-4 h-4 text-gold" />
                                    <span>Parent Email</span>
                                 </div>
                                 <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-bg border-none rounded-xl px-8 py-5 text-sm font-bold text-primary focus:ring-4 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 shadow-inner" placeholder="rahul@example.com" />
                              </div>

                              <button type="submit" className="btn-primary w-full py-6 rounded-2xl text-lg uppercase tracking-widest font-black shadow-2xl shadow-gold/30 flex items-center justify-center group overflow-hidden">
                                 <span className="relative z-10">Deliver Inquiry HUB</span>
                                 <ChevronRight className="ml-3 w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform" />
                              </button>
                           </motion.form>
                        ) : (
                           <motion.div 
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="text-center bg-bg/50 rounded-[3rem] p-16 border-2 border-dashed border-gold/40"
                           >
                              <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center text-primary mb-10 shadow-2xl mx-auto">
                                 <CheckCircle2 className="w-10 h-10" />
                              </div>
                              <h4 className="text-3xl font-display font-medium text-primary mb-6">Received Successfully!</h4>
                              <p className="text-lg text-primary/80 italic font-medium mb-12">"We have received your interest. Our academic coordinator will contact you within 24 hours to guide you through the process."</p>
                              <button onClick={() => setSubmitted(false)} className="text-gold font-black uppercase text-xs tracking-widest border-b-2 border-gold/20 pb-1">SEND ANOTHER INTEREST FORM</button>
                           </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
               </div>

               {/* Resources Sidebar */}
               <div className="lg:col-span-5 flex flex-col space-y-12">
                  
                  {/* Important Dates Card */}
                  <div className="bg-primary p-12 rounded-[3.5rem] border-t-8 border-gold shadow-2xl text-white relative overflow-hidden group">
                     <div className="relative z-10">
                        <div className="flex items-center space-x-4 mb-10">
                           <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gold">
                              <CalendarCheck className="w-8 h-8" />
                           </div>
                           <h4 className="text-2xl font-display font-medium italic underline decoration-gold/30 underline-offset-8">Critical Timeline</h4>
                        </div>
                        <div className="space-y-8">
                           {[
                              { d: 'May 15', e: 'Last Date For Scholarship App' },
                              { d: 'June 01', e: 'New Session 2026 Orientation' },
                              { d: 'June 10', e: 'Classes Begin for Grade 1-12' }
                           ].map((item, i) => (
                              <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 group/item">
                                 <span className="text-gold font-display font-bold text-xl transition-all group-hover/item:text-white">{item.d}</span>
                                 <span className="text-[10px] font-black text-bg/80 uppercase tracking-widest">{item.e}</span>
                              </div>
                           ))}
                        </div>
                     </div>
                     {/* Background Glow */}
                     <div className="absolute top-0 right-0 w-60 h-60 bg-accent rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                  </div>

                  {/* Resource Download Cards */}
                  <div className="bg-white p-12 rounded-[3.5rem] border border-accent/10 shadow-2xl relative overflow-hidden transition-all duration-500 hover:border-gold">
                     <div className="flex items-center space-x-4 mb-10">
                        <div className="w-14 h-14 bg-bg rounded-2xl flex items-center justify-center text-primary group-hover:bg-gold transition-colors">
                           <Download className="w-8 h-8" />
                        </div>
                        <h4 className="text-2xl font-display font-medium text-primary uppercase tracking-tighter italic">Resource Hub</h4>
                     </div>
                     <div className="space-y-6">
                        {[
                           { name: 'Official Prospectus 2026', size: '12.4 MB' },
                           { name: 'Fee Structure PDF', size: '2.1 MB' },
                           { name: 'Application Guide Doc', size: '1.5 MB' }
                        ].map((doc, i) => (
                           <button key={i} className="w-full flex items-center justify-between p-6 bg-bg/50 rounded-2xl border border-primary/5 hover:bg-primary hover:text-white hover:translate-x-3 transition-all group/doc">
                              <div className="flex flex-col text-left">
                                 <span className="text-xs font-black uppercase tracking-widest group-hover/doc:text-gold">{doc.name}</span>
                                 <span className="text-[9px] font-black text-primary/60 uppercase tracking-[0.2em] group-hover/doc:text-white/80 mt-2">{doc.size}</span>
                              </div>
                              <FileText className="w-5 h-5 text-accent group-hover/doc:text-gold" />
                           </button>
                        ))}
                     </div>
                  </div>

               </div>
            </div>
         </div>
      </section>

      {/* Support Strip */}
      <section className="section-padding container-custom">
         <div className="bg-accent p-12 md:p-16 rounded-[3rem] shadow-2xl shadow-accent/20 flex flex-col md:flex-row items-center justify-between gap-12 border-b-8 border-gold">
            <div className="flex items-center space-x-10">
               <div className="w-20 h-20 bg-primary/20 rounded-[2rem] flex items-center justify-center text-gold backdrop-blur-md">
                  <Star className="w-10 h-10 fill-gold" />
               </div>
               <div>
                  <h2 className="text-white font-display font-medium text-4xl leading-tight">Questions on <span className="text-gold italic">Scholarships?</span></h2>
                  <p className="text-bg/90 text-sm font-medium italic mt-2 leading-relaxed">Financial aids are available for meritorious students and siblings.</p>
               </div>
            </div>
            <button className="btn-primary px-12 py-5 rounded-xl shadow-2xl shadow-gold/40 text-xs uppercase tracking-widest whitespace-nowrap">Explore Scholarship Hub</button>
         </div>
      </section>

    </div>
  );
};

export default Admissions;
