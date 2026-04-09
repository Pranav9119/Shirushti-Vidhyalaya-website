import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, GraduationCap, Bell, Globe, Sparkles, BookOpen, Target, Rocket, Phone, Mail, Camera, Share2, Home as HomeIcon, Info, Image as ImageIcon, MessageSquare, Award, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import websiteData from '../../data/websiteData.json';

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileDropdownOpen(null);
  }, [location]);

  const toggleMenu = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(40);
    setIsOpen(!isOpen);
  };

  const academicsLinks = [
    { name: 'LKG – UKG', path: '/academics?level=lkg-ukg', icon: <Sparkles className="w-4 h-4" />, desc: 'Foundational Years' },
    { name: 'Grade 1 – 5', path: '/academics?level=grade-1-5', icon: <BookOpen className="w-4 h-4" />, desc: 'Primary Years' },
    { name: 'Grade 6 – 8', path: '/academics?level=grade-6-8', icon: <Target className="w-4 h-4" />, desc: 'Middle School' },
    { name: 'Grade 9 – 10', path: '/academics?level=grade-9-10', icon: <Rocket className="w-4 h-4" />, desc: 'Secondary' },
    { name: 'Grade 11 – 12', path: '/academics?level=grade-11-12', icon: <GraduationCap className="w-4 h-4" />, desc: 'Higher Secondary' },
  ];

  const announcements = websiteData.announcements || ["Admissions Open for 2026-27 | Register Now", "Board Exam Success - 100% Pass Percentage!"];

  const navLinks = [
    { name: t('nav.home'), path: '/', icon: <HomeIcon className="w-4 h-4" /> },
    { name: t('nav.about'), path: '/about', icon: <Info className="w-4 h-4" /> },
    { name: t('nav.academics'), path: '/academics', dropdown: academicsLinks, icon: <GraduationCap className="w-4 h-4" /> },
    { name: t('nav.admissions'), path: '/admissions', icon: <Users className="w-4 h-4" /> },
    { name: t('nav.studentLife'), path: '/student-life', icon: <Target className="w-4 h-4" /> },
    { name: t('nav.achievements'), path: '/results', icon: <Award className="w-4 h-4" /> },
    { name: t('nav.gallery'), path: '/gallery', icon: <ImageIcon className="w-4 h-4" /> },
    { name: t('nav.contact'), path: '/contact', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-[1200] transition-all duration-500`}>
      {/* Absolute background shield - Blocks content overlap with dynamic blur */}
      <div 
        className={`absolute inset-0 bg-bg transition-opacity duration-700 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div 
        className={`absolute inset-0 backdrop-blur-3xl transition-all duration-700 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Notice Ticker at the top - Compact */}
      <div className="bg-accent text-bg py-1 h-8 flex items-center overflow-hidden border-b border-white/10 group relative z-20">
          <div className="bg-gold px-4 h-full flex items-center text-primary font-black text-[8px] uppercase tracking-[0.15em] z-20 shrink-0 relative">
             <Bell className="w-2.5 h-2.5 mr-1.5 animate-bounce-slow" />
             Notice
             {/* Live Pulse Dot */}
             <span className="absolute top-1 right-2 w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
          </div>
          <motion.div
             animate={{ x: [0, -1000] }}
             transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
             className="flex whitespace-nowrap h-full items-center pl-6 text-[11px] font-black tracking-tight text-white"
          >
             {announcements.map((item, i) => (
                <React.Fragment key={`copy-${i}`}>
                   <span>{item}</span>
                   <span className="mx-8 text-gold font-light">•</span>
                </React.Fragment>
             ))}
          </motion.div>
      </div>

      {/* Main Navbar - Floating Pill Shape */}
      <nav 
        className={`transition-all duration-700 mx-auto mt-2 md:mt-4 rounded-xl md:rounded-2xl border border-white/10 shadow-2xl relative z-30 ${
          isScrolled 
            ? 'py-2 md:py-3 w-[95%] md:w-[96%] max-w-[1400px] bg-primary shadow-primary/40' 
            : 'py-3 md:py-4 w-[92%] md:w-[94%] max-w-[1500px] bg-primary/95 backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto px-8 lg:px-12">
          <div className="flex justify-between items-center h-14">
            {/* Logo area */}
            <Link to="/" className="flex items-center space-x-4 group min-w-max">
              <div className="bg-white p-1 rounded-full shadow-lg group-hover:rotate-6 transition-transform duration-300 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="Shirushti" className="h-10 w-10 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base text-white tracking-wider leading-none uppercase">{websiteData.schoolInfo.name.replace(' Matric Higher Secondary School', '')}</span>
                <span className="text-gold text-[8px] font-black tracking-[0.15em] uppercase mt-0.5">Since 1997 • Hub of Excellence</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-1">
              {navLinks.map((route) => (
                <div 
                  key={route.path}
                  className="relative px-1"
                  onMouseEnter={() => route.dropdown && setActiveDropdown(route.path)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 400 }}>
                    <NavLink
                      to={route.path}
                      className={({ isActive }) => `
                        relative px-3 py-2 rounded-lg text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 flex items-center text-shadow-premium
                        ${isActive ? 'text-gold' : 'text-white hover:text-gold'}
                      `}
                    >
                      {route.name}
                      {route.dropdown && <ChevronDown className={`ml-1 w-3 h-3 transition-transform ${activeDropdown === route.path ? 'rotate-180' : ''}`} />}
                      
                      {/* Active State Orbit / Underline */}
                      {location.pathname === route.path && (
                        <motion.div 
                          layoutId="nav-active"
                          className="absolute -bottom-1 left-3 right-3 h-0.5 bg-gold rounded-full z-10"
                        />
                      )}
                    </NavLink>
                  </motion.div>

                  {/* Enhanced Mega Menu Dropdown */}
                  <AnimatePresence>
                    {route.dropdown && activeDropdown === route.path && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden p-3 border border-primary/5"
                      >
                        <div className="grid gap-2">
                          {route.dropdown.map((item) => (
                            <Link 
                              key={item.path} 
                              to={item.path} 
                              className="flex items-center space-x-4 p-3 rounded-xl hover:bg-bg transition-colors group/item"
                            >
                              <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover/item:bg-gold group-hover/item:text-primary transition-all">
                                {item.icon}
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-primary uppercase tracking-wider">{item.name}</p>
                                <p className="text-[9px] text-primary/60 font-medium italic">{item.desc}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA & Language Toggle */}
            <div className="hidden xl:flex items-center space-x-3">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-gold hover:text-gold transition-all"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="text-[9px] font-black uppercase tracking-widest">{language === 'en' ? 'தமிழ்' : 'EN'}</span>
              </button>
              
              <Link to="/admissions" className="btn-primary !px-5 !py-3 !text-[9px] rounded-xl whitespace-nowrap">
                {t('nav.enquire')}
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="xl:hidden flex items-center ml-4">
              <button
                onClick={toggleMenu}
                className={`p-2 rounded-xl transition-all duration-300 w-10 h-10 flex justify-center items-center relative overflow-hidden group border ${
                  isOpen 
                    ? 'bg-gold/20 text-gold border-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.2)]' 
                    : 'bg-white/5 text-white border-white/10 hover:border-gold/50 hover:text-gold hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:bg-white/10'
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 group-hover:scale-110 transition-transform" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar - Moved outside nav to fix CSS transform/backdrop-filter containing block issues */}
      <AnimatePresence>
          {isOpen && (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 bg-bg/90 backdrop-blur-md z-[1001] xl:hidden"
            />
          )}
          {isOpen && (
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              drag="x"
              dragConstraints={{ left: 0, right: 300 }}
              dragElastic={0.05}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.x > 80 || velocity.x > 300) {
                  setIsOpen(false);
                }
              }}
              className="fixed inset-y-0 right-0 w-[300px] sm:w-[350px] bg-primary z-[1002] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col xl:hidden border-l-4 border-gold"
            >
                <div className="flex items-center justify-between p-6 border-b border-white/10 relative overflow-hidden">
                   <div className="absolute inset-0 bg-white/5"></div>
                   <div className="flex items-center space-x-3 relative z-10">
                      <div className="bg-white p-1.5 rounded-xl w-10 h-10 flex items-center justify-center shadow-lg border border-gold/20">
                         <img src="/logo.png" alt="Shirushti" className="w-8 h-8 object-contain" />
                      </div>
                      <span className="font-display font-black text-sm text-white tracking-widest uppercase shadow-black drop-shadow-md">Shirushti Hub</span>
                   </div>
                   <button 
                     onClick={toggleMenu}
                     className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white hover:text-primary hover:bg-gold hover:border-gold shadow-xl transition-all relative z-10"
                     aria-label="Close menu"
                   >
                     <X className="w-6 h-6" />
                   </button>
                </div>

                {/* Drawer Content Area */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col bg-bg/20">
                   <motion.div 
                      className="flex flex-col space-y-4"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 }
                        }
                      }}
                   >
                     {navLinks.map((route) => {
                         const isActive = location.pathname === route.path || (route.path !== '/' && location.pathname.startsWith(route.path));
                         
                         return (
                          <motion.div 
                            key={route.path}
                            variants={{
                              hidden: { opacity: 0, x: 20 },
                              visible: { opacity: 1, x: 0 }
                            }}
                          >
                        {route.dropdown ? (
                           <div className="flex flex-col">
                              <div 
                                className={`flex items-center justify-between text-sm font-black uppercase tracking-widest border-b border-white/5 pb-2 cursor-pointer transition-colors ${isActive ? 'text-gold' : 'text-white/70 hover:text-gold'}`}
                                onClick={() => setMobileDropdownOpen(mobileDropdownOpen === route.path ? null : route.path)}
                              >
                                <div className="flex items-center space-x-3">
                                   <div className={`p-1.5 rounded-lg ${isActive ? 'bg-gold/20 text-gold' : 'bg-white/5 text-white/50'}`}>
                                     {route.icon}
                                   </div>
                                   <span>{route.name}</span>
                                </div>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileDropdownOpen === route.path ? 'rotate-180 text-gold' : ''}`} />
                              </div>
                              <AnimatePresence>
                                {mobileDropdownOpen === route.path && (
                                  <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden flex flex-col space-y-3 pt-3 pl-10"
                                  >
                                    {route.dropdown.map(d => (
                                       <Link key={d.path} to={d.path} onClick={toggleMenu} className="text-white/60 text-xs font-bold uppercase tracking-widest pl-4 pb-1 border-l-2 border-white/10 hover:text-gold hover:border-gold ml-2 transition-all">{d.name}</Link>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                           </div>
                        ) : (
                            <Link to={route.path} onClick={toggleMenu} className={`flex items-center text-sm font-black uppercase tracking-widest border-b border-white/5 pb-2 block transition-colors ${isActive ? 'text-gold' : 'text-white/70 hover:text-gold'}`}>
                              <div className="flex items-center w-full">
                                <div className={`p-1.5 rounded-lg mr-3 ${isActive ? 'bg-gold/20 text-gold shadow-[0_0_10px_rgba(212,175,55,0.2)]' : 'bg-white/5 text-white/50'}`}>
                                  {route.icon}
                                </div>
                                <span className="flex-1">{route.name}</span>
                                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"></span>}
                              </div>
                            </Link>
                        )}
                     </motion.div>
                         );
                     })}
                  <Link to="/admissions" onClick={toggleMenu} className="btn-primary mt-4 !py-4 font-black w-full text-center">
                     {t('nav.enquire')}
                  </Link>

                  {/* Mobile Language Switcher */}
                  <button 
                    onClick={() => {
                      setLanguage(language === 'en' ? 'ta' : 'en');
                      toggleMenu();
                    }}
                    className="flex items-center justify-center space-x-2 px-6 py-4 mt-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-gold hover:text-gold transition-all"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{language === 'en' ? 'தமிழ்' : 'English'}</span>
                  </button>
               </motion.div>

               {/* Drawer Footer Details */}
               <div className="mt-auto pt-8 pb-10 flex flex-col space-y-4">
                  <div className="flex justify-center space-x-4">
                     <a href={`tel:${websiteData.schoolInfo.phone}`} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-primary transition-all duration-300">
                        <Phone className="w-4 h-4" />
                     </a>
                     <a href={`mailto:${websiteData.schoolInfo.email}`} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-primary transition-all duration-300">
                        <Mail className="w-4 h-4" />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-primary transition-all duration-300">
                        <Camera className="w-4 h-4" />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-primary transition-all duration-300">
                        <Share2 className="w-4 h-4" />
                     </a>
                  </div>
                  <p className="text-center text-[9px] font-black uppercase tracking-[0.2em] text-white/30">© {new Date().getFullYear()} Shirushti Hub</p>
               </div>
            </div>
          </motion.div>
          )}
        </AnimatePresence>
    </header>
  );
};

export default Navbar;
