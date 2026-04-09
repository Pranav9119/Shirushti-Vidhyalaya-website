import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';

const ChatHub = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-10 right-10 z-[1000] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-[2.5rem] shadow-2xl mb-6 w-80 overflow-hidden border border-blue-500/10"
          >
            <div className="bg-blue-600 p-8 text-white relative">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h4 className="text-xl font-display font-bold mb-1 flex items-center italic">
                <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full mr-3 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                Shirushti Bot Hub
              </h4>
              <p className="text-[10px] font-black text-white/70 uppercase tracking-widest leading-loose">
                Instant Academic Assistant <br/> Response Time: <span className="text-cyan-300">Fast</span>
              </p>
            </div>
            <div className="p-10 space-y-6 bg-slate-50">
              <div className="bg-white p-6 rounded-2xl rounded-tl-none text-sm font-bold italic text-blue-900/70 border-l-4 border-blue-600 shadow-sm">
                Welcome to the Shirushti Innovation Hub! How can I assist you with admissions or campus life today?
              </div>
              <button 
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 active:scale-95"
              >
                ASK A QUESTION <Send className="ml-3 w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl relative group border-4 border-white/10 transition-colors duration-500 
          ${isOpen ? 'bg-blue-600' : 'bg-blue-500 shadow-blue-500/40'}`}
      >
        {!isOpen ? (
          <Bot className="w-10 h-10 transition-transform duration-500 text-white" />
        ) : (
          <X className="w-10 h-10 transition-transform duration-500" />
        )}
        <div className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
           <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
        </div>
      </motion.button>
    </div>
  );
};

export default ChatHub;
