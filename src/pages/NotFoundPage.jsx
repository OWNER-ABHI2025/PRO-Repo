import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  const { isDark } = useTheme();

  const textPrimaryClass = isDark ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="text-center p-20 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center">
      <h1 className={`text-8xl md:text-9xl font-black mb-4 ${textPrimaryClass} transform-gpu`}
          style={{
            textShadow: isDark ? '0 0 30px rgba(255, 0, 0, 0.5)' : '0 8px 20px rgba(0, 0, 0, 0.1)',
            transform: 'perspective(500px) rotateX(15deg)'
          }}>
        404
      </h1>
      <p className={`text-2xl font-semibold mb-6 ${textSecondaryClass}`}>
        Page Not Found
      </p>
      <p className={`text-lg ${textSecondaryClass} max-w-md mx-auto`}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/"
        className={`mt-10 group relative font-bold px-10 py-4 rounded-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:rotate-1 ${
          isDark ? 'bg-gradient-to-r from-white to-gray-100 text-black' : 'bg-gradient-to-r from-gray-900 to-gray-700 text-white'
        }`}
        style={{
          boxShadow: isDark
            ? '0 20px 40px rgba(255, 255, 255, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
            : '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
        }}>
        <span className="relative z-10 flex items-center justify-center gap-3">
          Go to Homepage
        </span>
      </Link>
    </div>
  );
};

export default NotFoundPage;