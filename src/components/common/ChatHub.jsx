import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, MessageCircle, Info, Phone, GraduationCap, MapPin, Clock, RotateCcw } from 'lucide-react';
import websiteData from '../../data/websiteData.json';

const ChatHub = () => {
  const [isOpen, setIsOpen] = useState(false);
  const initialMessage = { 
    id: 1, 
    text: "Vanakkam! Welcome to Shirushti Vidhyalaya. I'm here to assist you with any school-related queries. How can I help you today?", 
    sender: 'bot',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  const [messages, setMessages] = useState([initialMessage]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleReset = () => {
    setMessages([initialMessage]);
    setLastTopic(null);
    setIsTyping(false);
  };

  const suggestions = [
    { label: "Admission Process", query: "What is the admission process?" },
    { label: "Fee Structure", query: "What is the fee?" },
    { label: "School Timings", query: "What are the school timings?" },
    { label: "Leadership", query: "Who are the leaders of the school?" },
  ];

  const [lastTopic, setLastTopic] = useState(null);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const query = text.toLowerCase().trim();
      const isTamil = /[\u0B80-\u0BFF]/.test(text) || query.includes('vanakkam') || query.includes('epadi') || query.includes('tamil');
      
      const knowledgeBase = [
        {
          id: 'admission',
          keywords: ['admission', 'apply', 'join', 'seat', 'enroll'],
          answer: "Admissions for 2026-27 are open for all grades. You can apply online via our website or visit the school office with required documents.",
          tamil: "2026-27 கல்வியாண்டிற்கான சேர்க்கை அனைத்து வகுப்புகளுக்கும் நடைபெறுகிறது. நீங்கள் இணையதளம் வழியாகவோ அல்லது பள்ளி அலுவலகத்திற்கு நேரில் வந்தோ விண்ணப்பிக்கலாம்."
        },
        {
          id: 'fees',
          keywords: ['fee', 'cost', 'pay', 'term', 'price'],
          answer: "Fee structures vary by grade level and term. Could you please specify which class you are inquiring about?",
          tamil: "ஒவ்வொரு வகுப்புக்கும் கட்டண விவரங்கள் மாறுபடும். நீங்கள் எந்த வகுப்புக்கான விவரங்களை அறிய விரும்புகிறீர்கள்?"
        },
        {
          id: 'leadership',
          keywords: ['who', 'correspondent', 'secretary', 'principal', 'leader', 'head', 'name', 'founder', 'ponnusamy', 'anitha'],
          answer: `Our school is led by:\n• Correspondent: T R Ponnusamy\n• Secretary: Rajeshwari Ponnusamy\n• Principal: Dr. R. Anitha`,
          tamil: `பள்ளி நிர்வாகிகள்:\n• தாளாளர்: திரு. T.R. பொன்னுசாமி\n• செயலாளர்: திருமதி. ராஜேஸ்வரி பொன்னுசாமி\n• முதல்வர்: டாக்டர். R. அனிதா`
        },
        {
          id: 'timing',
          keywords: ['time', 'opening', 'close', 'hour', 'schedule'],
          answer: "The school operates from 9:00 AM to 4:00 PM, Monday to Saturday. Office hours are also the same for parents and visitors.",
          tamil: "பள்ளி திங்கள் முதல் சனி வரை காலை 9:00 மணி முதல் மாலை 4:00 மணி வரை இயங்கும்."
        },
        {
          id: 'academics_early',
          keywords: ['lkg', 'ukg', 'kindergarten', 'pre-school', 'nursery'],
          answer: "Our Early Years program (LKG-UKG) uses Montessori and Play-Way methods. It focuses on foundations, storytelling, and sensory exploration.",
          tamil: "எங்கள் மழலையர் கல்வி (LKG-UKG) விளையாட்டு வழி கல்வி முறையில் (Play-Way) கற்பிக்கப்படுகிறது. இது கதை சொல்லுதல் மற்றும் அடிப்படைத் திறன்களை வளர்ப்பதில் கவனம் செலுத்துகிறது."
        },
        {
          id: 'academics_primary',
          keywords: ['primary', 'elementary', '1-5', 'grade 1', 'grade 5'],
          answer: "For Grades 1-5, we focus on English literature, analytical math, and environmental sciences. We also introduce 'Digital Basics' to build tech-savviness.",
          tamil: "1 முதல் 5-ஆம் வகுப்பு வரை ஆங்கிலம், கணிதம் மற்றும் அறிவியல் பாடங்களில் கவனம் செலுத்துகிறோம். அடிப்படைத் தொழில் நுட்ப அறிவும் வழங்கப்படுகிறது."
        },
        {
          id: 'academics_middle',
          keywords: ['middle', '6-8', 'grade 6', 'grade 8'],
          answer: "Grades 6-8 feature specialized labs for Physics and Chemistry. Students also explore Robotics and advanced mathematics.",
          tamil: "6 முதல் 8-ஆம் வகுப்பு வரை இயற்பியல் மற்றும் வேதியியல் ஆய்வகப் பயிற்சிகள் வழங்கப்படுகின்றன. ரோபாட்டிக்ஸ் மற்றும் மேம்பட்ட கணிதமும் கற்பிக்கப்படுகிறது."
        },
        {
          id: 'academics_higher',
          keywords: ['higher', '9-12', 'grade 10', 'grade 12', 'board', 'senior'],
          answer: "Grades 9-12 focus on Board Examination excellence with career prep modules. We offer Science and Commerce streams for Senior Secondary levels.",
          tamil: "9 முதல் 12-ஆம் வகுப்பு வரை பொதுத்தேர்வு மற்றும் உயர்கல்விக்கான சிறப்புப் பயிற்சிகள் வழங்கப்படுகின்றன. அறிவியல் மற்றும் வணிகக் கல்விப் பிரிவுகள் உள்ளன."
        },
        {
          id: 'achievements',
          keywords: ['achievement', 'result', 'rank', 'prize', 'award', 'sports', 'winner'],
          answer: "We achieved a 100% board pass result in 2024. Our students also excel in Zonal Chess and National QWAN-ki-do championships.",
          tamil: "2024-ஆம் ஆண்டு பொதுத்தேர்வில் எங்களது மாணவர்கள் 100% தேர்ச்சி பெற்றுள்ளனர். விளையாட்டு மற்றும் கலைப் போட்டிகளிலும் மாநில அளவில் வெற்றி பெற்றுள்ளோம்."
        },
        {
          id: 'contact',
          keywords: ['contact', 'phone', 'call', 'number', 'email', 'reach'],
          answer: `You can reach us at 98422 04556 or email shirushti@gmail.com. Our office is open to assist you during school hours.`,
          tamil: `எங்களை 98422 04556 என்ற எண்ணிலோ அல்லது shirushti@gmail.com என்ற மின்னஞ்சலிலோ தொடர்பு கொள்ளலாம்.`
        },
        {
          id: 'scholarship',
          keywords: ['scholarship', 'discount', 'concession', 'free', 'merit', 'help', 'money', 'financial'],
          answer: "We offer scholarships for 11th & 12th based on 10th-grade board percentages. Students with sports certificates (Zonal/State level) are also eligible for aid.",
          tamil: "10-ஆம் வகுப்பு மதிப்பெண்கள் அடிப்படையில் 11 மற்றும் 12-ஆம் வகுப்புகளுக்கு கல்வி உதவித்தொகை வழங்கப்படுகிறது. விளையாட்டு சான்றிதழ் உள்ள மாணவர்களுக்கும் சலுகைகள் உண்டு."
        },
        {
          id: 'address',
          keywords: ['location', 'address', 'place', 'where', 'coimbatore'],
          answer: "We are located at Kamaraj Nagar, Selvapuram, Coimbatore - 641026. Feel free to visit us for a campus tour.",
          tamil: "எங்கள் பள்ளி கோயம்புத்தூர், செல்வபுரம், காமராஜ் நகரில் அமைந்துள்ளது. நீங்கள் எப்போது வேண்டுமானாலும் பள்ளிக்கு வரலாம்."
        },
        {
          id: 'history',
          keywords: ['history', 'found', 'start', 'year', 'old', 'born'],
          answer: "Shirushti Vidhyalaya was founded in 1997. We have been architecting student success for over 25 years.",
          tamil: "சிருஷ்டி வித்யாலயா 1997-ஆம் ஆண்டு தொடங்கப்பட்டது. நாங்கள் 25 ஆண்டுகளாகச் சிறந்த கல்விச் சேவையை வழங்கி வருகிறோம்."
        }
      ];

      // Logic to find the best match
      let bestMatch = null;
      let maxScore = 0;

      knowledgeBase.forEach(item => {
        let score = 0;
        item.keywords.forEach(keyword => {
          if (query.includes(keyword)) score++;
        });
        if (score > maxScore) {
          maxScore = score;
          bestMatch = item;
        }
      });

      let botResponse = "";
      
      // Special Greetings Handling
      if (query === 'hi' || query === 'hello' || query === 'hey' || query === 'vanakkam') {
        botResponse = isTamil ? "வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?" : "Hello! How can I assist you today?";
      } 
      // Specific context follow-up for fees
      else if (lastTopic === 'fees' && (/\d+/.test(query) || query.includes('lkg') || query.includes('ukg'))) {
        botResponse = isTamil 
          ? "குறிப்பிட்ட வகுப்பிற்கான கட்டண விபரங்களுக்குத் தயவுசெய்து எங்களை 98422 04556 என்ற எண்ணில் அழைக்கவும்."
          : "Thank you for specifying. For the exact fee structure for that grade, please call our office at 98422 04556.";
      }
      // Unrelated Queries
      else if (query.includes('joke') || query.includes('weather') || query.includes('sing') || query.includes('food')) {
        botResponse = isTamil ? "மன்னிக்கவும், நான் பள்ளி தொடர்பான கேள்விகளுக்கு மட்டுமே பதிலளிக்க முடியும்." : "I am here to assist with school-related queries only.";
      }
      // Best match found
      else if (bestMatch) {
        botResponse = isTamil ? bestMatch.tamil : bestMatch.answer;
        setLastTopic(bestMatch.id);
      } 
      // Fallback
      else {
        botResponse = isTamil 
          ? "மன்னிக்கவும், அதற்கான விடை என்னிடம் இல்லை. உதவிக்கு 98422 04556 என்ற எண்ணை அழைக்கவும்."
          : "I'm not sure about that. Please contact our school office at 98422 04556 for more detailed information.";
      }

      const botMsg = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleWhatsAppRedirect = () => {
    const message = encodeURIComponent("Hello Shirushti Vidhyalaya! I have a query regarding admissions.");
    window.open(`https://wa.me/${websiteData.schoolInfo.phone.replace(/\s+/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-24 xl:bottom-6 right-4 md:right-6 z-[1000] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl mb-4 w-[350px] md:w-[400px] overflow-hidden border border-primary/10 flex flex-col h-[500px]"
          >
            <div className="bg-primary p-6 text-white relative">
              <div className="absolute top-4 right-4 flex items-center space-x-2">
                <button 
                  onClick={handleReset}
                  title="Reset Conversation"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <Bot className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-display font-bold">School Assistant</h4>
                  <div className="flex items-center text-[10px] text-gold/80 font-bold uppercase tracking-widest">
                    <span className="w-2 h-2 bg-gold rounded-full mr-2 animate-pulse"></span>
                    Professional Receptionist
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-tr-none shadow-lg' 
                        : 'bg-white text-primary border border-primary/5 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <p className="leading-relaxed font-medium">{msg.text}</p>
                    <span className={`text-[9px] mt-1 block opacity-50 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-primary/5 shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions & Input */}
            <div className="p-4 bg-white border-t border-primary/5">
              <div className="flex flex-wrap gap-2 mb-4">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(s.query)}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-primary/5 hover:bg-primary/10 text-primary rounded-full text-[11px] font-bold transition-colors border border-primary/10"
                  >
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <input 
                  type="text"
                  inputMode="text"
                  enterKeyHint="send"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend(inputValue)}
                  placeholder="Ask a school query..."
                  className="flex-grow bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                />
                <button 
                  onClick={() => {
                    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(20);
                    handleSend(inputValue);
                  }}
                  className="bg-primary text-white p-3 rounded-xl hover:bg-accent transition-colors shadow-lg shadow-primary/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-primary/5 text-center">
                <button 
                  onClick={handleWhatsAppRedirect}
                  className="flex items-center justify-center space-x-2 py-1 text-gold hover:text-gold/80 text-[9px] font-black uppercase tracking-widest transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact Office on WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(40);
          setIsOpen(!isOpen);
        }}
        className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-white shadow-2xl relative group transition-all duration-500 overflow-hidden
          ${isOpen ? 'bg-primary' : 'bg-primary shadow-primary/40'}`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary via-accent to-gold opacity-30 group-hover:opacity-50 transition-opacity"></div>
        {isOpen ? (
          <X className="w-8 h-8 relative z-10" />
        ) : (
          <div className="relative z-10 flex flex-col items-center">
            <Bot className="w-8 h-8 md:w-10 md:h-10" />
            <span className="text-[8px] font-black uppercase tracking-tighter mt-0.5">Assistant</span>
          </div>
        )}
        
        {!isOpen && (
          <span className="absolute top-4 right-4 w-3 h-3 bg-gold rounded-full border-2 border-white animate-ping"></span>
        )}
      </motion.button>
    </div>
  );
};

export default ChatHub;

