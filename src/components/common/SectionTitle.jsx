import React from 'react';
import { cn } from '../../utils/cn';

export const SectionTitle = ({
  subtitle,
  title,
  description,
  centered = true,
  className
}) => {
  return (
    <div className={cn("mb-16", centered && "text-center", className)}>
      {subtitle && (
        <h2 className="text-sm font-bold text-primary-600 tracking-wide uppercase mb-2">
          {subtitle}
        </h2>
      )}
      <p className="text-3xl font-headings leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </p>
      {description && (
        <p className={cn("mt-4 text-lg text-gray-600", centered ? "max-w-2xl mx-auto" : "max-w-2xl")}>
          {description}
        </p>
      )}
    </div>
  );
};
