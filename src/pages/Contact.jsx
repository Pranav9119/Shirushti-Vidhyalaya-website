import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Globe, 
  Camera, 
  Users, 
  Headphones,
  CheckCircle2
} from 'lucide-react';
import websiteData from '../data/websiteData.json';

const Contact = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactOptions = [
    { icon: <Phone className="w-6 h-6" />, label: "Call Us Direct", val: websiteData.schoolInfo.phone, info: "Mon - Fri, 8am-4pm" },
    { icon: <Mail className="w-6 h-6" />, label: "Email Support", val: websiteData.schoolInfo.email, info: "Reply within 24 hours" },
    { icon: <MapPin className="w-6 h-6" />, label: "Campus Visit", val: websiteData.schoolInfo.address, info: "Schedule a tour" }
  ];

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
               <Headphones className="w-3.5 h-3.5" />
               <span>Always Here For You HUB</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl md:text-5xl lg:text-5xl font-display font-medium text-white mb-6 uppercase tracking-tighter"
            >
               Connect with <span className="text-gold italic underline decoration-white/10 underline-offset-8">Our Hub</span>
            </motion.h1>
            <p className="max-w-xl mx-auto text-bg/80 font-medium italic text-base leading-relaxed">
               Have questions about admissions, curriculum, or life at the Vidhyalaya? Our dedicated team is here to guide you.
            </p>
         </div>
         {/* Decorative Blur - scaled down */}
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] -z-0"></div>
      </section>

      {/* Quick Contact Cards - Compact */}
      <div className="container-custom -mt-12 relative z-20">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactOptions.map((opt, i) => (
               <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-3xl card-hover shadow-xl shadow-primary/5 flex flex-col items-center text-center group transition-all duration-500 hover:-translate-y-2"
               >
                  <div className="w-14 h-14 rounded-2xl bg-bg flex items-center justify-center mb-6 text-primary group-hover:bg-gold group-hover:rotate-6 transition-all">
                     {opt.icon}
                  </div>
                  <h4 className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-2">{opt.label} HUB</h4>
                  <p className="text-lg md:text-xl font-display font-bold text-primary mb-2 leading-tight italic uppercase">{opt.val}</p>
                  <span className="text-[9px] font-black text-primary/70 uppercase tracking-[0.1em]">{opt.info}</span>
               </motion.div>
            ))}
         </div>
      </div>

      {/* Main Form & Map Area - Compact scale */}
      <section className="section-padding container-custom">
         <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-accent/5 grid grid-cols-1 lg:grid-cols-2">
            
            {/* Form Section - Scaled down */}
            <div className="p-8 md:p-12 relative">
               <h3 className="text-2xl font-display font-bold text-primary mb-8 uppercase tracking-tight">Send a <span className="text-accent underline decoration-gold/20">Secure HUB Message</span></h3>
               <AnimatePresence mode="wait">
                  {!submitted ? (
                     <motion.form 
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                     >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                              <label className="text-[9px] font-black text-primary/80 uppercase tracking-widest">Full Name</label>
                              <input required type="text" className="w-full bg-bg border-none rounded-xl px-6 py-4 text-xs font-bold text-primary focus:ring-2 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10" placeholder="e.g. Rahul Sharma" />
                           </div>
                           <div className="space-y-2">
                              <label className="text-[9px] font-black text-primary/80 uppercase tracking-widest">Phone Number</label>
                              <input required type="tel" className="w-full bg-bg border-none rounded-xl px-6 py-4 text-xs font-bold text-primary focus:ring-2 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10" placeholder="+91 999 000 1111" />
                           </div>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-primary/80 uppercase tracking-widest">Email Address</label>
                           <input required type="email" className="w-full bg-bg border-none rounded-xl px-6 py-4 text-xs font-bold text-primary focus:ring-2 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10" placeholder="rahul@example.com" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-primary/80 uppercase tracking-widest">Message Or Enquiry</label>
                           <textarea required rows="4" className="w-full bg-bg border-none rounded-xl px-6 py-4 text-xs font-bold text-primary focus:ring-2 focus:ring-gold/20 outline-none transition-all placeholder:text-primary/10 resize-none" placeholder="Tell us what you're looking for..."></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full py-4 rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-gold/20 leading-none">
                           Deliver Inquiry <Send className="ml-2 w-4 h-4" />
                        </button>
                     </motion.form>
                  ) : (
                     <motion.div 
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="h-full flex flex-col items-center justify-center text-center bg-bg/50 rounded-[2rem] p-8 border-2 border-dashed border-gold/30"
                     >
                        <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-primary mb-6 shadow-xl animate-bounce-slow">
                           <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h4 className="text-xl font-display font-black text-primary mb-4">Received Successfully HUB!</h4>
                        <p className="text-sm text-primary/90 font-medium italic mb-6 leading-relaxed">Our relations officer has been notified. Expect a call shortly.</p>
                        <button onClick={() => setSubmitted(false)} className="text-gold font-black uppercase text-[10px] tracking-widest border-b border-gold/30 pb-1">SEND ANOTHER</button>
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>

            {/* Map Area */}
            <div className="relative min-h-[400px] h-full bg-primary flex flex-col overflow-hidden group">
               {/* Decorative background grid and map hint */}
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.gold)_0%,transparent_70%)] group-hover:scale-110 transition-transform duration-[2000ms]"></div>
               <div className="absolute inset-0 bg-map-pattern opacity-20"></div>

               <div className="absolute inset-0 bg-primary/90 hover:bg-primary/80 transition-colors duration-700 flex flex-col items-center justify-center p-12 text-center border-l border-white/5 z-10 backdrop-blur-sm">
                  <div className="max-w-xs space-y-6">
                     <div className="mx-auto w-16 h-1 bg-gold rounded-full scale-x-50 group-hover:scale-x-100 transition-transform duration-700 shadow-[0_0_15px_rgba(212,175,55,0.5)]"></div>
                     <h2 className="text-white font-display font-bold text-2xl uppercase tracking-tighter leading-none italic">Locate <br/><span className="text-gold underline decoration-gold/20">Our Campus</span></h2>
                     <p className="text-bg/60 text-[10px] italic leading-relaxed uppercase tracking-widest">{websiteData.schoolInfo.address}</p>
                     
                     <div className="pt-4">
                        <a 
                           href="https://maps.app.goo.gl/4SmzWYa9czZfPF678" 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="inline-flex items-center space-x-3 bg-gold text-primary py-4 px-8 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-xl shadow-gold/20"
                        >
                           <span className="text-xl">📍</span>
                           <span>Open in Google Maps</span>
                        </a>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </section>

      {/* Bottom Legal Stripe - Compact */}
      <section className="pb-24 container-custom">
         <div className="flex flex-col md:flex-row justify-between items-center bg-primary p-8 rounded-[2.5rem] border-t-4 border-gold gap-8">
            <div className="flex items-center space-x-6">
               <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold border border-gold/20">
                  <Clock className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-lg font-display font-bold text-white uppercase tracking-tight leading-none">Main Gate HUB Hours</h4>
                  <p className="text-bg/80 text-[9px] font-black uppercase tracking-[0.2em] leading-none mt-2">Mon - Sat: 07:30 AM - 06:00 PM</p>
               </div>
            </div>
            <div className="flex space-x-4">
               <a href="https://maps.app.goo.gl/4SmzWYa9czZfPF678" target="_blank" rel="noopener noreferrer" className="btn-secondary text-white border-white/10 hover:bg-gold hover:border-gold hover:text-primary transition-all rounded-lg py-3 text-[10px]">📍 Get Directions Hub</a>
               <a href="#" className="btn-primary rounded-lg py-3 text-[10px]">WhatApp Support</a>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;
