import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';

// Import from your ThemeContext
import { useTheme } from '../context/ThemeContext';

const Portfolio = () => {
  const { isDark, toggleTheme } = useTheme(); // Use toggleTheme
  
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      alert('Message sent! Thank you for reaching out.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields.');
    }
  };

  const bgClass = isDark ? 'bg-black text-white' : 'bg-white text-black';
  const cardBgClass = isDark ? 'bg-gray-900' : 'bg-gray-100';
  const inputBgClass = isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-300 text-black';
  const buttonClass = isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800';

  const videoFilterClass = isDark
    ? 'filter brightness-80 contrast-120 saturate-95'
    : 'filter brightness-130 contrast-115 saturate-120';

  // Custom Logo Component
  const CustomLogo = () => (
    <div className="relative w-48 h-48">
      {/* Outer ring with gradient */}
      <div className={`absolute inset-0 rounded-full border-4 ${
        isDark 
          ? 'border-gradient-to-r from-white via-gray-300 to-white' 
          : 'border-gradient-to-r from-gray-800 via-gray-600 to-gray-800'
      }`}
      style={{
        background: isDark 
          ? 'conic-gradient(from 0deg, #ffffff, #e5e7eb, #ffffff, #e5e7eb, #ffffff)'
          : 'conic-gradient(from 0deg, #1f2937, #4b5563, #1f2937, #4b5563, #1f2937)',
        padding: '3px',
        borderRadius: '50%'
      }}>
        {/* Inner circle with image */}
        <div className="w-full h-full rounded-full overflow-hidden relative">
          {/* Background image - zoomed and grayscale */}
          <img 
            src="/images/img1.jpg" 
            alt="Omkar Shitole"
            className="w-full h-full object-cover scale-110 filter grayscale"
          />
          
          {/* Black fade overlay from edges to center */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/30 to-black/80"></div>
          
          {/* Additional edge fade */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(circle at center, transparent 60%, black 100%)'
          }}></div>
        </div>
      </div>
      
      {/* Animated elements */}
      <div className="absolute inset-0">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation, index) => (
          <div
            key={index}
            className={`absolute w-2 h-2 rounded-full ${isDark ? 'bg-white' : 'bg-black'} opacity-60`}
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-90px)`,
              animation: `pulse 2s ease-in-out infinite ${index * 0.25}s`
            }}
          />
        ))}
      </div>
      
      {/* CSS for animation */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) rotate(${0}deg) translateY(-90px) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) rotate(${0}deg) translateY(-90px) scale(1.2); }
        }
      `}</style>
    </div>
  );

  return (
    <div className={`${isDark ? 'dark' : 'light'} min-h-screen ${bgClass} overflow-x-hidden font-sans`}>

      {/* Hero Section with Enhanced Video */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          {/* Fallback background for when video is loading */}
          <div
            className={`absolute inset-0 ${isDark
              ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800'
              : 'bg-gradient-to-br from-gray-100 via-white to-gray-200'
              }`}
          />

          <video
            src="/images/Home-V1.MP4"
            autoPlay
            loop
            muted
            playsInline
            className={`w-full h-full object-cover object-center transition-all duration-700 ${videoFilterClass}`}
            style={{
              // Additional CSS filters for fine-tuning - optimized for dark gym video
              filter: isDark
                ? 'brightness(0.8) contrast(1.2) saturate(0.95)'
                : 'brightness(1.3) contrast(1.15) saturate(1.2) hue-rotate(5deg)'
            }}
          />

          {/* Dynamic overlays based on mode - optimized for dark gym video */}
          {isDark ? (
            <>
              {/* Dark mode: Minimal overlays to preserve gym atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/30"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
            </>
          ) : (
            <>
              {/* Light mode: Stronger overlays needed for dark gym video */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/20"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-black/30"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/40"></div>
            </>
          )}

          {/* Additional texture overlay */}
          <div
            className={`absolute inset-0 opacity-20 ${isDark ? 'bg-black' : 'bg-white'}`}
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 0%, transparent 50%),
                               radial-gradient(circle at 80% 80%, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 0%, transparent 50%)`,
              mixBlendMode: isDark ? 'screen' : 'multiply'
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight transition-all duration-500 ${isDark
                ? 'text-white drop-shadow-2xl'
                : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'
              }`}
            style={{
              textShadow: isDark
                ? '0 4px 8px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.6)'
                : '0 2px 4px rgba(0,0,0,0.9), 0 1px 2px rgba(0,0,0,0.7)'
            }}
          >
            FROM STRUGGLE TO STRENGTH
          </h1>

          <button
            className={`${isDark
                ? 'bg-white/20 text-white border-white/30 hover:bg-white/30 hover:border-white/50 backdrop-blur-md'
                : 'bg-black/80 text-white border-black/50 hover:bg-black/90 hover:border-black/70 backdrop-blur-sm'
              } px-8 py-3 rounded-sm transition-all duration-300 text-lg font-medium border`}
          >
            Discover My Story
          </button>
        </div>

        <div className={`absolute bottom-0 left-0 right-0 h-32 ${isDark
            ? 'bg-gradient-to-t from-black to-transparent'
            : 'bg-gradient-to-t from-white to-transparent'
          }`}></div>
      </section>

      {/* About Omkar Shitole */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-16 text-center font-mono uppercase">
            <span className="tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] block sm:inline whitespace-nowrap">
              A B O U T
            </span>
            <span className="mx-2 sm:mx-4 hidden sm:inline">&nbsp;</span>
            <span className="tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] block sm:inline whitespace-nowrap">
              O M K A R
            </span>
            <span className="mx-2 sm:mx-4 hidden sm:inline">&nbsp;</span>
            <span className="tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] block sm:inline whitespace-nowrap">
              S H I T O L E
            </span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image and Basic Info */}
            <div className="text-center lg:text-left">
              <div className="w-96 h-56 mx-auto lg:mx-0 mb-8 overflow-hidden rounded-lg shadow-lg relative">
                <img 
                  src="/images/img1.jpg" 
                  alt="Mr. Omkar Ramrao Shitole"
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isDark ? 'filter grayscale' : ''
                  }`}
                />
              </div>
              
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>Mr. Omkar Ramrao Shitole</h3>
              <p className={`text-lg md:text-xl mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>Entrepreneur | Pimpri-Chinchwad, Pune</p>
              
              {/* Statistics */}
              <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
                <div className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'monospace' }}>30</div>
                  <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>Years Old</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'monospace' }}>15+</div>
                  <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>Years in Business</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'monospace' }}>PC</div>
                  <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>Pimpri-Chinchwad</div>
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className={`text-base md:text-lg leading-relaxed space-y-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
            style={{
              fontFamily: 'monospace',
              letterSpacing: '0.05em'
            }}>
              <p>
                MR. OMKAR RAMRAO SHITOLE WAS BORN IN PIMPRI-CHINCHWAD, PUNE. MR. OMKAR SHITOLE IS ONE OF THE RENOWNED ENTREPRENEURS OF PIMPRI CHINCHWAD CITY. AT JUST 30 YEARS OLD, HE HAS BUILT HIS BUSINESS EMPIRE AT A REMARKABLY YOUNG AGE, DEMONSTRATING EXCEPTIONAL VISION AND DETERMINATION.
              </p>
              
              <p>
                HIS ENTREPRENEURIAL JOURNEY BEGAN EARLY - AT THE AGE OF 15, HE BECAME DEEPLY INTERESTED IN BUSINESS, SHOWING AN INNATE UNDERSTANDING OF COMMERCE AND OPPORTUNITY THAT WOULD SHAPE HIS FUTURE SUCCESS.
              </p>
              
              <p>
                FOLLOWING IN THE FOOTSTEPS OF HIS FATHER, MR. RAMRAO MANIKRAO SHITOLE, WHO IS ALSO A RENOWNED BUSINESSMAN IN PIMPRI CHINCHWAD CITY, MR. OMKAR SHITOLE ENTERED THE BUSINESS WORLD WITH DETERMINATION AND VISION. BUILDING UPON HIS FAMILY'S LEGACY, HE HAS SUCCESSFULLY TAKEN THE BUSINESS TO GREAT HEIGHTS, ESTABLISHING HIMSELF AS A PROMINENT FIGURE IN THE LOCAL BUSINESS COMMUNITY.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Quote Section */}
      <section className={`py-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <blockquote 
            className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-black'
            }`}
            style={{
              fontFamily: 'monospace',
              letterSpacing: '0.05em',
              lineHeight: '1.3'
            }}
          >
            "FOCUS ON YOUR WORK,<br />
            NOT ON THE REWARDS.<br />
            SUCCESS FOLLOWS DEDICATION."
          </blockquote>
          
          <p className={`text-base tracking-wider ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
          style={{
            fontFamily: 'monospace',
            letterSpacing: '0.1em'
          }}>
            — INSPIRED BY BHAGAVAD GITA
          </p>
        </div>
      </section>

      {/* Split Section - Brand & Collaborations */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Brand Section with Improved Logo */}
            <div className="flex flex-col items-center text-center">
              <div className={`mb-8 flex items-center justify-center`}>
                <CustomLogo />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                PERSONAL<br />
                BRAND<br />
                JOURNEY
              </h2>

              <p className={`text-lg mb-8 max-w-md ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Building authentic connections through meaningful content and inspiring stories of transformation.
              </p>

              <button className={`${buttonClass} px-8 py-3 rounded-sm transition-all duration-300`}>
                Learn More
              </button>
            </div>

            {/* Collaborations */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Collaborations</h2>

              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-sm ${inputBgClass} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-sm ${inputBgClass} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full px-4 py-3 border rounded-sm ${inputBgClass} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-vertical`}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className={`${buttonClass} px-8 py-3 rounded-sm transition-all duration-300 flex items-center hover:shadow-lg`}
                >
                  Send <Send size={16} className="ml-2" />
                </button>
              </div>

              <div className={`mt-8 pt-8 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className="text-lg font-semibold mb-4">Subscribe for Thoughts & Updates</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Stay connected with the latest insights and updates from my personal journey.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;