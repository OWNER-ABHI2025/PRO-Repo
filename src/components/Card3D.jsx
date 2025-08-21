import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Card3D = ({ children, className = "", gradient = "" }) => {
  const { isDark } = useTheme();

  return (
    <div className={`${className} transform-gpu transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:rotate-1 ${isDark ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/60 border-gray-700 hover:border-blue-500/50 backdrop-blur-xl' : 'bg-gradient-to-br from-white/90 to-gray-50/80 border-gray-200 hover:border-blue-400/50 backdrop-blur-xl shadow-xl'} border rounded-3xl overflow-hidden relative group`}
         style={{
           boxShadow: isDark
             ? '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
             : '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
           perspective: '1000px'
         }}>
      {gradient && (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Card3D;