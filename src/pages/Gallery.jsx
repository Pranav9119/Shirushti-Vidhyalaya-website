import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Layers, X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Filter, Globe } from 'lucide-react';
import websiteData from '../data/websiteData.json';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['All', 'Events', 'Sports', 'Academics', 'Campus'];

  const filteredImages = filter === 'All' 
    ? websiteData.gallery 
    : websiteData.gallery.filter(img => img.category === filter);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(filteredImages[index]);
  };

  const nextImage = () => {
    const nextIdx = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(nextIdx);
    setSelectedImage(filteredImages[nextIdx]);
  };

  const prevImage = () => {
    const prevIdx = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(prevIdx);
    setSelectedImage(filteredImages[prevIdx]);
  };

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
               <Camera className="w-3.5 h-3.5" />
               <span>Visual Chronicles HUB</span>
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl md:text-5xl lg:text-5xl font-display font-medium text-white mb-6 uppercase tracking-tighter"
            >
               Moments at <span className="text-gold italic underline decoration-white/10 underline-offset-8">Shirushti Hub</span>
            </motion.h1>
            <p className="max-w-xl mx-auto text-bg/80 font-medium italic text-base leading-relaxed">
               A glimpse into our vibrant campus life, academic excellence, and the moments that define our journey.
            </p>
         </div>
         {/* Decorative Blur - scaled down */}
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-0"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] -z-0"></div>
      </section>

      {/* Filter Tabs - Scaled down height/padding */}
      <section className="sticky top-16 md:top-20 z-40 bg-bg/80 backdrop-blur-3xl border-b border-accent/10 py-5">
         <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
               <Filter className="w-3.5 h-3.5 text-primary" />
               <h4 className="text-[9px] font-black text-primary uppercase tracking-widest leading-none">Filter Media HUB:</h4>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
               {categories.map((cat) => (
                  <button 
                     key={cat} 
                     onClick={() => setFilter(cat)}
                     className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all duration-300 border ${
                        filter === cat ? 'bg-primary border-primary text-white shadow-xl scale-105' : 'bg-white border-primary/10 text-primary/80 hover:border-gold hover:text-gold'
                     }`}
                  >
                     {cat}
                  </button>
               ))}
            </div>
         </div>
      </section>

      {/* Gallery Grid - More compact gap */}
      <section className="section-padding container-custom min-h-[500px]">
         <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
         >
            <AnimatePresence>
               {filteredImages.map((image, index) => (
                  <motion.div
                     layout
                     key={image.id}
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     transition={{ duration: 0.4 }}
                     onClick={() => openLightbox(index)}
                     className="group relative cursor-pointer"
                  >
                     <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-primary/5 relative z-10 border-[8px] border-white group-hover:border-gold transition-all duration-700">
                        <img 
                           src={image.src} 
                           alt={image.alt || "Gallery HUB Media"} 
                           className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[1px]">
                           <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-primary scale-0 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                             <Maximize2 className="w-5 h-5" />
                           </div>
                        </div>
                     </div>
                     <div className="mt-6 text-center px-2">
                        <span className="text-[8px] font-black text-gold uppercase tracking-[0.2em] mb-1.5 block opacity-60">HUB — {image.category}</span>
                        <h4 className="text-base font-display font-bold text-primary italic lowercase tracking-tight opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 text-center uppercase">
                          {image.alt || "Captured instance"}
                        </h4>
                     </div>
                  </motion.div>
               ))}
            </AnimatePresence>
         </motion.div>

         {/* Empty State - compact */}
         {filteredImages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-48 text-primary/60 space-y-4 italic">
               <Layers className="w-12 h-12 opacity-10" />
               <p className="text-base font-medium">No media found in the {filter} category Hub.</p>
            </div>
         )}
      </section>

      {/* Lightbox Modal - Remains consistent for full-screen viewing */}
      <AnimatePresence>
         {selectedImage && (
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 z-[1000] bg-primary/98 flex items-center justify-center p-4 md:p-8 backdrop-blur-xl"
            >
               <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-6 right-6 z-[1001] w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-primary transition-all duration-300 border border-white/10"
               >
                  <X className="w-6 h-6" />
               </button>

               <div className="relative w-full max-w-5xl h-full flex items-center justify-center group/lb">
                  <AnimatePresence mode="wait">
                     <motion.img 
                        key={selectedImage.src}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        src={selectedImage.src} 
                        className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border-2 border-white/5"
                     />
                  </AnimatePresence>

                  {/* Navigation Arrows - Compact scale */}
                  <button 
                     onClick={prevImage}
                     className="absolute left-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-primary transition-all duration-500 -translate-x-1/2 md:translate-x-4 opacity-70 group-hover/lb:opacity-100"
                  >
                     <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                     onClick={nextImage}
                     className="absolute right-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-primary transition-all duration-500 translate-x-1/2 md:translate-x-[-16px] opacity-70 group-hover/lb:opacity-100"
                  >
                     <ChevronRight className="w-6 h-6" />
                  </button>
                  
                  {/* Info Overlay - Scaled down */}
                  <div className="absolute bottom-6 inset-x-0 text-center text-white p-6">
                     <span className="text-[9px] font-black text-gold uppercase tracking-[0.3em] mb-3 block opacity-50">Vidhyalaya Archives</span>
                     <h2 className="text-xl md:text-2xl font-display font-medium italic lowercase tracking-tight uppercase">{selectedImage.alt || "Captured at Campus Hub"}</h2>
                  </div>
               </div>
            </motion.div>
         )}
      </AnimatePresence>

      {/* Final Section CTA - Scaled down */}
      <section className="pb-24 container-custom">
         <div className="bg-primary p-12 md:p-16 rounded-[3rem] text-center relative overflow-hidden border-t-8 border-gold shadow-2xl">
            <Sparkles className="w-8 h-8 text-gold mx-auto mb-6 animate-bounce-slow" />
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 uppercase tracking-tighter italic leading-none">Capturing the <span className="text-gold">Spirit of HUB</span></h2>
            <p className="text-base text-bg/80 max-w-lg mx-auto font-medium mb-10 italic">Join our community and be a part of the vibrant history we create every single day.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <button className="btn-primary py-4 px-10 rounded-lg text-xs uppercase tracking-widest font-black shadow-lg shadow-gold/20 leading-none">Download Photo HUB Book</button>
               <button className="text-white font-black text-[9px] uppercase tracking-widest border-b border-gold/30 pb-1 hover:text-gold transition-all">Submit Your HUB Media</button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Gallery;
