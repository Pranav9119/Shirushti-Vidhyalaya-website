import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-gray-50">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-gray-200 border-t-primary-600 rounded-full"
        />
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 border-4 border-transparent border-t-secondary-500 rounded-full"
          style={{ transform: 'rotate(45deg)' }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;
