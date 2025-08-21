import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', name: 'Home' },
    { path: '/ourfirms', name: 'Our Firms' },
    { path: '/timeline', name: 'Journey' },
    { path: '/actv-fit-brand', name: 'Upcoming Brands' }, // <-- changed here
    { path: '/contact', name: 'Contact' },

  ];

  const linkStyle = `transition-colors duration-300 ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'
    }`;

  const activeLinkStyle = {
    color: '#F97316', // Always orange for active link in both modes
    textShadow: isDark ? '0 0 5px rgba(249, 115, 22, 0.7)' : '0 0 5px rgba(249, 115, 22, 0.15)',
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300
        bg-[#18181b]/90 border-b border-gray-800 backdrop-blur-lg
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img
                src="/images/logo1.png"
                alt="Logo"
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={linkStyle}
                style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-orange-400
                bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-700 hover:scale-110 hover:ring-4 hover:ring-orange-500/40
              `}
              aria-label="Toggle theme"
              style={{ boxShadow: '0 2px 12px #0004' }}
            >
              <span className="transition-transform duration-300 flex items-center justify-center">
                {isDark
                  ? <Sun size={22} className="text-orange-400 drop-shadow" />
                  : <Moon size={22} className="text-gray-300 drop-shadow" />
                }
              </span>
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-full transition-colors duration-300 hover:bg-gray-800"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden pb-4 px-2 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={`block px-4 py-2 rounded-md text-base font-medium ${linkStyle}`}
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              onClick={() => setIsMenuOpen(false)} // Close menu on click
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;