import React from 'react';
import { cn } from '../../utils/cn';

export const Table = ({ headers, data, className }) => {
  return (
    <div className={cn("overflow-x-auto rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-colors", className)}>
      <table className="w-full text-left border-collapse bg-white dark:bg-gray-900">
        <thead className="bg-gray-50 dark:bg-gray-800/50">
          <tr>
            {headers.map((header, i) => (
              <th 
                key={header} 
                className={cn(
                  "px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest",
                   i === 0 && "rounded-tl-[2rem]",
                   i === headers.length - 1 && "rounded-tr-[2rem]"
                )}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {data.map((row, i) => (
            <tr 
              key={i} 
              className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
            >
              {Object.values(row).map((cell, j) => (
                <td key={j} className="px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
