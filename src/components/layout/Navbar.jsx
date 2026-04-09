import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, GraduationCap, Bell, Globe, Sparkles, BookOpen, Target, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import websiteData from '../../data/websiteData.json';

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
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
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const academicsLinks = [
    { name: 'LKG – UKG', path: '/academics?level=lkg-ukg', icon: <Sparkles className="w-4 h-4" />, desc: 'Foundational Years' },
    { name: 'Grade 1 – 5', path: '/academics?level=grade-1-5', icon: <BookOpen className="w-4 h-4" />, desc: 'Primary Years' },
    { name: 'Grade 6 – 8', path: '/academics?level=grade-6-8', icon: <Target className="w-4 h-4" />, desc: 'Middle School' },
    { name: 'Grade 9 – 10', path: '/academics?level=grade-9-10', icon: <Rocket className="w-4 h-4" />, desc: 'Secondary' },
    { name: 'Grade 11 – 12', path: '/academics?level=grade-11-12', icon: <GraduationCap className="w-4 h-4" />, desc: 'Higher Secondary' },
  ];

  const announcements = websiteData.announcements || ["Admissions Open for 2026-27 | Register Now", "Board Exam Success - 100% Pass Percentage!"];

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.academics'), path: '/academics', dropdown: academicsLinks },
    { name: t('nav.admissions'), path: '/admissions' },
    { name: t('nav.studentLife'), path: '/student-life' },
    { name: t('nav.achievements'), path: '/results' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-[1000] transition-all duration-500`}>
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
        className={`transition-all duration-700 mx-auto mt-4 rounded-2xl border border-white/10 shadow-2xl relative z-30 ${
          isScrolled 
            ? 'py-3 w-[96%] max-w-[1400px] bg-primary shadow-primary/40' 
            : 'py-4 w-[94%] max-w-[1500px] bg-primary/95 backdrop-blur-xl'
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
            <div className="xl:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="p-1.5 rounded-lg text-white/70 hover:text-gold transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar - Scaled down */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-[260px] bg-primary z-[110] shadow-2xl p-8 flex flex-col pt-24"
            >
              <div className="flex flex-col space-y-4">
                 {navLinks.map((route) => (
                    <div key={route.path}>
                       {route.dropdown ? (
                          <div className="flex flex-col space-y-2">
                             <div className="text-gold text-[9px] font-black uppercase tracking-[0.2em] mb-1">{route.name}</div>
                             {route.dropdown.map(d => (
                                <Link key={d.path} to={d.path} className="text-white/60 text-xs font-bold uppercase tracking-widest pl-4 pb-1 hover:text-gold">{d.name}</Link>
                             ))}
                          </div>
                       ) : (
                          <Link to={route.path} className="text-white/70 text-sm font-black uppercase tracking-widest hover:text-gold border-b border-white/5 pb-2 block">{route.name}</Link>
                       )}
                    </div>
                 ))}
                  <Link to="/admissions" onClick={toggleMenu} className="btn-primary mt-6 !py-4 font-black w-full text-center">
                     {t('nav.enquire')}
                  </Link>

                  {/* Mobile Language Switcher */}
                  <button 
                    onClick={() => {
                      setLanguage(language === 'en' ? 'ta' : 'en');
                      toggleMenu();
                    }}
                    className="flex items-center justify-center space-x-2 px-6 py-4 mt-4 rounded-xl bg-white/5 border border-white/10 text-white hover:border-gold hover:text-gold transition-all"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{language === 'en' ? 'தமிழ்' : 'English'}</span>
                  </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
