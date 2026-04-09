import React from 'react';
import { motion } from 'framer-motion';

const PhotoGalleryStrip = ({ images }) => {
  // Triple the images to create a continuous loop effect
  const extendedImages = [...images, ...images, ...images];

  return (
    <div className="relative w-full overflow-hidden whitespace-nowrap pt-12 pb-24 bg-bg">
      <div className="flex animate-scroll-left relative z-10">
        {extendedImages.map((image, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-[400px] h-[300px] mx-8 rounded-[3.5rem] overflow-hidden shadow-2xl transition-all duration-700 group border-[10px] border-white hover:border-gold cursor-pointer"
          >
            <img 
              src={image.src || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80"} 
              alt={image.alt || "School Life Hub"} 
              className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[2000ms]"
            />
            {/* Soft overlay on hover */}
            <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
               <span className="text-white text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">Shirushti Chronicles</span>
            </div>
          </div>
        ))}
      </div>

       {/* Optional Gradient edges for better visual blend */}
       <div className="absolute top-0 left-0 bottom-0 w-60 bg-gradient-to-r from-bg to-transparent z-20 pointer-events-none"></div>
       <div className="absolute top-0 right-0 bottom-0 w-60 bg-gradient-to-l from-bg to-transparent z-20 pointer-events-none"></div>
    </div>
  );
};

export default PhotoGalleryStrip;
