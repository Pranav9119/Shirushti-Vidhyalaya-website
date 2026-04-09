import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../common/Card';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const FeatureCard = ({ icon, title, description, linkText, linkUrl, delay = 0, index = 0 }) => {
  return (
    <Card 
      className={`border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 group hover:shadow-2xl transition-all duration-500 rounded-[2rem] p-2 ${index % 2 !== 0 ? 'lg:-translate-y-6' : ''}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
      >
        <CardContent className="p-8">
          <div className="w-16 h-16 bg-primary-50 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-8 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 shadow-sm">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-headings">{title}</h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
            {description}
          </p>
          {linkText && linkUrl && (
            <Link to={linkUrl} className="inline-flex items-center text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wide uppercase group/link">
              {linkText} 
              <ChevronRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
            </Link>
          )}
        </CardContent>
      </motion.div>
    </Card>
  );
};
