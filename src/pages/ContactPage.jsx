import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Mail, Phone, Instagram, Send } from 'lucide-react';
import Card3D from '../components/Card3D'; // Corrected import path

const ContactPage = () => {
  const { isDark } = useTheme();

  // Updated color classes to match home page dark mode styling
  const textPrimaryClass = isDark ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-gray-400' : 'text-gray-600';
  const bgClass = isDark ? 'bg-black text-white' : 'bg-white text-gray-900';
  const cardBgClass = isDark ? 'bg-gray-900' : 'bg-gray-100';
  const inputBgClass = isDark ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500';
  const buttonClass = isDark 
    ? 'bg-white text-black hover:bg-gray-200' 
    : 'bg-black text-white hover:bg-gray-800';

  return (
    <div className={`${isDark ? 'dark' : 'light'} min-h-screen ${bgClass} font-sans`}>
      <div className="w-full px-6 py-20">
        <div className="text-center mb-16">
          <h1 className={`text-5xl font-bold mb-6 ${textPrimaryClass} transform-gpu`}
              style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
            <span className={isDark 
              ? "text-white" 
              : "bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
            }>
              LET'S CONNECT
            </span>
          </h1>
          <p className={`text-xl ${textSecondaryClass} max-w-2xl mx-auto`}
             style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
            ALLOW DIRECT ENGAGEMENT WHILE MAINTAINING A PROFESSIONAL BOUNDARY.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <Card3D className={`p-8 h-full ${cardBgClass} rounded-lg shadow-lg`}>
            <h2 className={`text-3xl font-bold mb-4 ${textPrimaryClass}`}
                style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
              INQUIRIES & COLLABORATIONS
            </h2>
            <p className={`${textSecondaryClass} mb-6`}
               style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
              FILL OUT THE FORM BELOW FOR SPEAKING INVITES OR POTENTIAL PARTNERSHIPS.
            </p>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" 
                       className={`block text-sm font-medium mb-2 ${textSecondaryClass}`}
                       style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                  NAME
                </label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  className={`w-full p-3 rounded-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${inputBgClass}`}
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              <div>
                <label htmlFor="email" 
                       className={`block text-sm font-medium mb-2 ${textSecondaryClass}`}
                       style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                  EMAIL
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  className={`w-full p-3 rounded-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${inputBgClass}`}
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              <div>
                <label htmlFor="message" 
                       className={`block text-sm font-medium mb-2 ${textSecondaryClass}`}
                       style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                  MESSAGE
                </label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  className={`w-full p-3 rounded-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-vertical ${inputBgClass}`}
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              <button
                type="submit"
                className={`w-full font-bold px-6 py-4 rounded-sm transition-all duration-300 hover:scale-105 transform-gpu flex items-center justify-center ${buttonClass}`}
                style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}
              >
                SEND MESSAGE <Send size={16} className="ml-2" />
              </button>
            </form>
          </Card3D>

          <Card3D className={`p-8 h-full ${cardBgClass} rounded-lg shadow-lg`}>
            <h2 className={`text-3xl font-bold mb-4 ${textPrimaryClass}`}
                style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
              FIND ME ONLINE
            </h2>
            <p className={`${textSecondaryClass} mb-8`}
               style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
              CONNECT WITH ME ON SOCIAL MEDIA AND STAY UPDATED.
            </p>

            <ul className="space-y-6">
              <li className="flex items-center space-x-4">
                <div className={`p-3 rounded-full ${isDark ? 'bg-white/10 text-white' : 'bg-blue-500/10 text-blue-500'}`}>
                  <Instagram size={24} />
                </div>
                <div>
                  <p className={`font-semibold ${textPrimaryClass}`}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    PERSONAL INSTAGRAM
                  </p>
                  <p className={textSecondaryClass}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    @omkarshitole.official
                  </p>
                </div>
              </li>
              <li className="flex items-center space-x-4">
                <div className={`p-3 rounded-full ${isDark ? 'bg-white/10 text-white' : 'bg-red-500/10 text-red-500'}`}>
                  <Instagram size={24} />
                </div>
                <div>
                  <p className={`font-semibold ${textPrimaryClass}`}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    ACTV FIT INSTAGRAM
                  </p>
                  <p className={textSecondaryClass}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    @actvfit.brand
                  </p>
                </div>
              </li>
              <li className="flex items-center space-x-4">
                <div className={`p-3 rounded-full ${isDark ? 'bg-white/10 text-white' : 'bg-green-500/10 text-green-500'}`}>
                  <Mail size={24} />
                </div>
                <div>
                  <p className={`font-semibold ${textPrimaryClass}`}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    EMAIL
                  </p>
                  <p className={textSecondaryClass}
                     style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                    contact@actvfit.com
                  </p>
                </div>
              </li>
            </ul>
          </Card3D>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;