import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, BookOpen, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BottomNav = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Academics', path: '/academics', icon: BookOpen },
    { name: 'Admit', path: '/admissions', icon: Users },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 inset-x-0 z-[100] xl:hidden pb-env-safe"
        >
          <div className="bg-primary/90 backdrop-blur-xl border-t border-white/10 px-4 py-3 flex justify-around items-center shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(30); }}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center space-y-1 transition-all duration-300 w-16 ${
                    isActive ? 'text-gold scale-110' : 'text-white/50 hover:text-white/80'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-1.5 rounded-full ${isActive ? 'bg-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'bg-transparent'}`}>
                      <item.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest leading-none ${isActive ? 'text-gold' : ''}`}>
                      {item.name}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BottomNav;
