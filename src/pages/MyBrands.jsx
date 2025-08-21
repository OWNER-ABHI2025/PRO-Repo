import React, { useState, useEffect } from 'react';
import { Heart, Instagram, Users, Star, TrendingUp, Award, Target, Activity, ArrowRight, Play, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext'; // Import theme context

const ActvFitBrandPage = () => {
  const { isDark } = useTheme(); // Use theme context
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 6);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Professional card component with premium styling and theme support
  const ProfessionalCard = ({ children, className = "", delay = 0, variant = "default" }) => {
    const variants = {
      default: isDark 
        ? "bg-gray-800 border border-gray-700" 
        : "bg-white border border-gray-100",
      premium: isDark 
        ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700" 
        : "bg-gradient-to-br from-gray-50 to-white border border-gray-200",
      featured: isDark 
        ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600" 
        : "bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100"
    };

    return (
      <div 
        className={`${className} ${variants[variant]} rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        style={{ 
          transitionDelay: `${delay}ms`,
          boxShadow: isDark 
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)'
            : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}
      >
        {children}
      </div>
    );
  };

  // Executive navigation component with theme support
  const ExecutiveNav = ({ icon: Icon, title, subtitle, isActive, onClick }) => (
    <div 
      className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${
        isActive 
          ? (isDark ? 'bg-blue-600 text-white shadow-lg' : 'bg-blue-600 text-white shadow-lg')
          : (isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700' : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200')
      }`}
      onClick={onClick}
    >
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20' : (isDark ? 'bg-blue-900/50' : 'bg-blue-100')}`}>
        <Icon size={20} className={isActive ? 'text-white' : (isDark ? 'text-blue-400' : 'text-blue-600')} />
      </div>
      <div>
        <div className="font-semibold text-sm">{title}</div>
        <div className={`text-xs ${isActive ? 'text-blue-100' : (isDark ? 'text-gray-500' : 'text-gray-500')}`}>{subtitle}</div>
      </div>
    </div>
  );

  // Statistics component with theme support
  const StatCard = ({ value, label, trend, icon: Icon }) => (
    <div className="text-center p-6">
      <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gradient-to-r from-orange-500 via-red-500 to-pink-600'} rounded-full flex items-center justify-center mx-auto mb-4`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className={`text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</div>
      <div className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</div>
      {trend && (
        <div className="flex items-center justify-center space-x-1 text-green-500 text-xs">
          <TrendingUp size={12} />
          <span>{trend}</span>
        </div>
      )}
    </div>
  );

  const philosophicalConcepts = [
    { 
      chapter: "Arjuna-Vishada Yoga", 
      title: "Strategic Beginning", 
      desc: "Initial market confusion transformed into strategic clarity through systematic analysis of challenges and opportunities.", 
      image: '/images/img1.jpg',
      gradient: "from-slate-600 to-slate-800",
      kpi: "Foundation Phase",
      insight: "Crisis as Catalyst"
    },
    { 
      chapter: "Sankhya Yoga", 
      title: "Market Intelligence", 
      desc: "Developed comprehensive understanding of target demographics and established clear brand positioning in the fitness market.", 
      image: "https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=600&h=400&fit=crop", 
      gradient: "from-blue-600 to-indigo-700",
      kpi: "Research Phase",
      insight: "Data-Driven Decisions"
    },
    { 
      chapter: "Karma Yoga", 
      title: "Operational Excellence", 
      desc: "Implemented systematic processes focused on quality delivery and customer satisfaction over short-term gains.", 
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop", 
      gradient: "from-emerald-600 to-teal-700",
      kpi: "Execution Phase",
      insight: "Process Over Profit"
    },
    { 
      chapter: "Jnana Karma Sanyasa", 
      title: "Knowledge Integration", 
      desc: "Synthesized market research, customer feedback, and industry expertise to refine product development strategies.", 
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop", 
      gradient: "from-amber-600 to-orange-700",
      kpi: "Learning Phase",
      insight: "Continuous Improvement"
    },
    { 
      chapter: "Sanyasa Yoga", 
      title: "Strategic Detachment", 
      desc: "Maintained objective decision-making during market volatility, focusing on long-term brand value creation.", 
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", 
      gradient: "from-purple-600 to-violet-700",
      kpi: "Stability Phase",
      insight: "Emotional Intelligence"
    },
    { 
      chapter: "Dhyana Yoga", 
      title: "Strategic Focus", 
      desc: "Developed concentrated market approach through systematic analysis of performance metrics and customer behavior.", 
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop", 
      gradient: "from-rose-600 to-pink-700",
      kpi: "Focus Phase",
      insight: "Laser Precision"
    }
  ];

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    } ${isDark ? 'filter-none' : ''}`} style={isDark ? {filter: 'grayscale(100%) contrast(1.1)'} : {}}>

      {/* Hero Section - Executive Summary */}
      <div className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-800'
              }`}>
                <CheckCircle size={16} />
                <span>Market Leader in Fitness Apparel</span>
              </div>
              
              <h1 className={`text-5xl lg:text-6xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Building India's
                <span className={`block bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 bg-clip-text text-transparent ${isDark ? 'filter grayscale' : ''}`}>
                  Premier Fitness Brand
                </span>
              </h1>
              
              <p className={`text-xl mb-8 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                A strategic journey of transforming traditional fitness apparel through philosophical wisdom, 
                data-driven decisions, and unwavering commitment to excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className={`${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'} text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center space-x-2`}>
                  <Play size={20} />
                  <span>Watch Brand Story</span>
                </button>
                <button className={`border-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center space-x-2 ${
                  isDark ? 'border-gray-600 text-gray-300 hover:border-gray-500' : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}>
                  <span>Download Report</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <ProfessionalCard variant="premium" className="p-2">
                <img 
                  src="/images/img2.jpg"
                  alt="Brand Hero"
                  className={`w-full h-96 object-cover rounded-xl transition-all duration-300 ${
                    isDark ? 'filter grayscale' : ''
                  }`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<div class="w-full h-96 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center"><div class="text-center"><div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"><span class="text-2xl">⚡</span></div><div class="text-xl font-bold text-white">ACTV FIT</div></div></div>`;
                  }}
                />
              </ProfessionalCard>
            </div>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className={`py-16 ${isDark ? 'bg-gray-900/50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Performance Metrics</h2>
            <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Quantifiable results demonstrating our strategic approach to market leadership
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <StatCard value="127%" label="YoY Growth" trend="+23%" icon={TrendingUp} />
            <StatCard value="94%" label="Customer Satisfaction" trend="+12%" icon={Heart} />
          </div>
        </div>
      </div>

      {/* Executive Navigation */}
      <div className={`py-16 ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-6 mb-12">
            <ExecutiveNav 
              icon={Target} 
              title="Strategic Vision" 
              subtitle="Market positioning" 
              isActive={activeSection === 0} 
              onClick={() => setActiveSection(0)} 
            />
            <ExecutiveNav 
              icon={Activity} 
              title="Operational Journey" 
              subtitle="Process excellence" 
              isActive={activeSection === 1} 
              onClick={() => setActiveSection(1)} 
            />
            <ExecutiveNav 
              icon={Award} 
              title="Core Values" 
              subtitle="Brand principles" 
              isActive={activeSection === 2} 
              onClick={() => setActiveSection(2)} 
            />
            <ExecutiveNav 
              icon={Users} 
              title="Market Impact" 
              subtitle="Community building" 
              isActive={activeSection === 3} 
              onClick={() => setActiveSection(3)} 
            />
          </div>
        </div>
      </div>

      {/* Founder Executive Profile */}
      <div className={`py-20 ${isDark ? 'bg-gray-900/50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <ProfessionalCard variant="featured" delay={100}>
            <div className="p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center space-x-4 mb-8">
                    <div className={`w-20 h-20 ${isDark ? 'bg-gray-600' : 'bg-gradient-to-r from-orange-500 via-red-500 to-pink-600'} rounded-full p-1`}>
                      <div className={`w-full h-full rounded-full flex items-center justify-center ${
                        isDark ? 'bg-gray-800' : 'bg-white'
                      }`}>
                        <span className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>OS</span>
                      </div>
                    </div>
                    <div>
                      <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Omkar Ramrao Shitole</h3>
                      <p className={`${isDark ? 'text-gray-400' : 'text-orange-500'} font-semibold`}>Founder & Chief Executive Officer</p>
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Strategic Business Leader</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Executive Summary</h4>
                      <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Visionary entrepreneur who transformed a 45kg fitness journey into India's fastest-growing 
                        premium fitness brand. Expert in strategic business development, operational excellence, 
                        and market expansion.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Strategic Philosophy</h4>
                      <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Leverages ancient wisdom principles with modern business strategies to create 
                        sustainable competitive advantages and build authentic brand communities.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-blue-50'}`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-blue-500'}`}>2017</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Company Founded</div>
                      </div>
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-green-50'}`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-green-500'}`}>Premium+</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Brand Position</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <ProfessionalCard className="p-4">
                    <img 
                      src='/images/img1.jpg'
                      alt="Omkar Shitole - CEO"
                      className={`w-full h-96 object-cover rounded-xl transition-all duration-300 ${
                        isDark ? 'filter grayscale' : ''
                      }`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const bgClass = isDark ? 'from-gray-800 to-gray-900' : 'from-orange-100 to-red-100';
                        const textClass = isDark ? 'text-white' : 'text-gray-800';
                        e.target.parentNode.innerHTML = `<div class="w-full h-96 bg-gradient-to-br ${bgClass} rounded-xl flex items-center justify-center"><div class="text-center"><div class="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4"><span class="text-2xl font-bold text-white">OS</span></div><div class="text-xl font-bold ${textClass}">Omkar Shitole</div><div class="text-gray-600">CEO & Founder</div></div></div>`;
                      }}
                    />
                  </ProfessionalCard>
                </div>
              </div>
            </div>
          </ProfessionalCard>
        </div>
      </div>

      {/* Strategic Framework - Bhagavad Gita Principles */}
      <div className={`py-20 ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Strategic Framework
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Six core principles from ancient wisdom adapted for modern business excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {philosophicalConcepts.map((concept, index) => (
              <ProfessionalCard key={index} delay={100 * (index + 1)} variant="premium">
                <div className="relative">
                  <div className="h-48 relative overflow-hidden rounded-t-2xl">
                    <img 
                      src={concept.image} 
                      alt={concept.title}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        isDark ? 'filter grayscale' : ''
                      }`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentNode.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${concept.gradient} flex items-center justify-center"><div class="text-white text-center"><div class="text-3xl font-bold">${concept.kpi}</div></div></div>`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white font-semibold text-sm mb-1">{concept.kpi}</div>
                      <div className="text-white text-lg font-bold">{concept.title}</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className={`w-2 h-2 ${isDark ? 'bg-gray-400' : 'bg-orange-500'} rounded-full`}></div>
                      <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-orange-500'}`}>{concept.insight}</span>
                    </div>
                    <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{concept.chapter}</h4>
                    <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{concept.desc}</p>
                    
                    <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-green-500'}`} />
                        <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Implemented</span>
                      </div>
                      <ArrowRight className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                    </div>
                  </div>
                </div>
              </ProfessionalCard>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision - Corporate Style */}
      <div className={`py-20 ${isDark ? 'bg-gray-900/50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <ProfessionalCard variant="featured" delay={200}>
              <div className={`p-10`}>
                <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gradient-to-r from-orange-500 to-red-500'} rounded-2xl flex items-center justify-center mb-6`}>
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Strategic Vision</h3>
                <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  To establish ACTV FIT as India's leading premium fitness brand, democratizing access to 
                  high-quality fitness apparel while building sustainable communities focused on holistic wellness.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-green-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Market leadership in premium segment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-green-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Pan-India distribution network</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-green-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Sustainable business practices</span>
                  </div>
                </div>
              </div>
            </ProfessionalCard>

            <ProfessionalCard variant="featured" delay={300}>
              <div className="p-10">
                <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gradient-to-r from-blue-500 to-purple-500'} rounded-2xl flex items-center justify-center mb-6`}>
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Mission Statement</h3>
                <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Delivering exceptional fitness apparel through innovative design, premium materials, and 
                  authentic storytelling that inspires individuals to achieve their potential.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-blue-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Premium quality assurance</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-blue-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Customer-centric innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-blue-500'}`} />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Community-driven growth</span>
                  </div>
                </div>
              </div>
            </ProfessionalCard>
          </div>
        </div>
      </div>

      {/* Call to Action - Executive */}
      <div className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gradient-to-r from-orange-500 via-red-500 to-pink-600'}`}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className="text-4xl font-bold text-white mb-6">
            Partner with India's Fastest Growing Fitness Brand
          </h3>
          <p className={`text-xl mb-8 ${isDark ? 'text-gray-300' : 'text-orange-100'}`}>
            Join our ecosystem of partners, investors, and stakeholders building the future of fitness
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className={`${isDark ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-white text-orange-600 hover:bg-gray-100'} px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center space-x-2`}>
              <span>Schedule Partnership Meeting</span>
              <ArrowRight size={20} />
            </button>
            <button className={`border-2 ${isDark ? 'border-gray-500 text-gray-300 hover:bg-gray-700/30' : 'border-white text-white hover:bg-white/10'} px-8 py-4 rounded-lg font-bold text-lg transition-colors`}>
              Download Investor Deck
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActvFitBrandPage;