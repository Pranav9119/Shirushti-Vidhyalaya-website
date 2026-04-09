import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Share2,
  Camera,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  Send,
  GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';
import websiteData from '../../data/websiteData.json';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: 'School', items: [
      { name: 'Home Hub', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'Academics', path: '/academics' },
      { name: 'Admissions', path: '/admissions' },
    ]},
    { title: 'Information', items: [
      { name: 'Student Life', path: '/student-life' },
      { name: 'Results Hub', path: '/results' },
      { name: 'Photo Gallery', path: '/gallery' },
      { name: 'Contact Us', path: '/contact' }
    ]},
  ];

  const socialLinks = [
    { name: 'Instagram', icon: <Camera className="w-4 h-4" /> },
    { name: 'Facebook', icon: <Share2 className="w-4 h-4" /> },
    { name: 'Twitter', icon: <Send className="w-4 h-4" /> }
  ];

  return (
    <footer className="bg-primary text-white pt-16 md:pt-24 pb-12 border-t-[6px] md:border-t-[10px] border-gold relative overflow-hidden">
      {/* Background Micro-Lustre Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container-custom relative z-10">
        


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-12 md:mb-20">
          
          {/* Brand Area */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-4 group">
              <div className="bg-white p-1 rounded-full group-hover:rotate-6 transition-transform shadow-premium flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="Logo" className="h-12 w-12 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-white tracking-widest leading-none uppercase">SHIRUSHTI Hub</span>
                <span className="text-gold text-[9px] font-black tracking-[0.2em] uppercase mt-1">Founders of the New Age</span>
              </div>
            </Link>
            <p className="text-[13px] font-bold text-white leading-relaxed italic border-l-4 border-gold pl-6">
               Since 1997, we have been architecting global leaders through holistic character development and rigorous academic excellence.
            </p>
            <div className="flex items-center space-x-5 pt-4">
               {socialLinks.map((social, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-gold hover:text-primary hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-500">
                     {social.icon}
                  </a>
               ))}
            </div>
          </div>

          {/* Quick Links Areas */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="space-y-8">
              <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-gold border-b border-white/10 pb-4 inline-block">{section.title} HUB</h4>
              <ul className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={i}>
                    <Link to={item.path} className="flex items-center text-[10px] font-black uppercase tracking-widest text-white hover:text-gold transition-all group">
                      <ArrowRight className="w-3.5 h-3.5 mr-3 group-hover:translate-x-2 transition-transform text-gold/50" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & Operating Hours */}
          <div className="space-y-8">
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-gold border-b border-white/10 pb-4 inline-block">Contact HUB</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                   <Clock className="w-4 h-4" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em] leading-none mb-1">Operating Hours</p>
                   <p className="text-[11px] font-bold text-white uppercase italic">Mon-Sat: 08:30 AM - 04:30 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                   <Phone className="w-4 h-4" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em] leading-none mb-1">Support Line</p>
                   <p className="text-[11px] font-bold text-white uppercase italic tracking-wider">{websiteData.schoolInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                   <Mail className="w-4 h-4" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em] leading-none mb-1">Direct Email</p>
                   <p className="text-[11px] font-bold text-white italic lowercase tracking-tight underline decoration-gold/20 decoration-2 underline-offset-4">{websiteData.schoolInfo.email}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Heritage & Badges Strip */}
        <div className="py-8 md:py-12 border-t border-b border-white/10 mb-8 md:mb-12 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 grayscale-[50%] opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 place-items-center">
           <div className="flex items-center space-x-3 text-white font-display italic font-bold">
              <ShieldCheck className="w-8 h-8 text-gold" />
              <span className="text-[12px] md:text-sm">Since 1997</span>
           </div>
           <div className="flex items-center space-x-3 text-white font-display italic font-bold">
              <Star className="w-8 h-8 text-gold" />
              <span className="text-[12px] md:text-sm">100% Board Success</span>
           </div>
           <div className="flex items-center space-x-3 text-white font-display italic font-bold">
              <GraduationCap className="w-8 h-8 text-gold" />
              <span className="text-[12px] md:text-sm">STEM Excellence Hub</span>
           </div>
        </div>

        {/* Legal Strip */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-[9px] md:text-[10px] font-black text-white/60 uppercase tracking-[0.2em] md:tracking-[0.4em] text-center md:text-left">
           <p>© {currentYear} {websiteData.schoolInfo.name}. Site Architected by the School HUB.</p>
           <div className="flex items-center space-x-6 md:space-x-8">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors block border-l border-white/10 pl-6 md:pl-8">Terms of Service</a>
           </div>
        </div>
      </div>
      
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2 -z-0"></div>
    </footer>
  );
};

export default Footer;
