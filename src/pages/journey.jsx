import React, { useState, useEffect } from 'react';
import { Heart, Users, Star, TrendingUp, Award, Target, Activity, ArrowRight, Play, CheckCircle, Compass, Shield, Lightbulb, MessageSquare, Calendar, BarChart3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ClientJourneyPage = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isDark } = useTheme();

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Professional card component with premium styling
  const ProfessionalCard = ({ children, className = "", delay = 0, variant = "default" }) => {
    const variants = {
      default: isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200",
      premium: isDark ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700" : "bg-gradient-to-br from-white to-gray-100 border border-gray-200",
      featured: isDark ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600" : "bg-gradient-to-br from-white to-gray-100 border border-gray-300"
    };

    return (
      <div 
        className={`${className} ${variants[variant]} rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        style={{ 
          transitionDelay: `${delay}ms`,
          boxShadow: isDark ? '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)' : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.05)'
        }}
      >
        {children}
      </div>
    );
  };

  // Executive navigation component
  const ExecutiveNav = ({ icon: Icon, title, subtitle, isActive, onClick }) => (
    <div 
      className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${
        isActive 
          ? isDark 
            ? 'bg-blue-600 text-white shadow-lg'
            : 'bg-gray-800 text-white shadow-lg'
          : isDark
            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700'
            : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-200'
      }`}
      onClick={onClick}
    >
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20' : isDark ? 'bg-blue-900/50' : 'bg-gray-200'}`}>
        <Icon size={20} className={isActive ? 'text-white' : isDark ? 'text-blue-400' : 'text-gray-800'} />
      </div>
      <div>
        <div className="font-semibold text-sm">{title}</div>
        <div className={`text-xs ${isActive ? 'text-gray-100' : isDark ? 'text-gray-500' : 'text-gray-500'}`}>{subtitle}</div>
      </div>
    </div>
  );

  const journeyStages = [
    { 
      chapter: "From Confusion to Clarity", 
      title: "Finding Direction", 
      desc: "Began in deep uncertainty with financial struggles and personal challenges. Standing at the edge of a battlefield without a weapon, but realizing that circumstances don't define us—our response to them does.", 
      gradient: isDark ? "from-slate-600 to-slate-800" : "from-gray-900 to-gray-500",
      kpi: "Foundation Phase",
      insight: "Crisis as Catalyst",
      quote: "My life would no longer be steered by hesitation, but by purpose"
    },
    { 
      chapter: "Lessons in Growth", 
      title: "Building Resilience", 
      desc: "Immersed in learning from every source: books, conversations, and observations. Developed the ability to balance emotion with reason, using passion as fuel and logic as compass.", 
      gradient: isDark ? "from-blue-600 to-indigo-700" : "from-gray-900 to-gray-500",
      kpi: "Learning Phase",
      insight: "Continuous Improvement",
      quote: "True growth comes when you allow both passion and logic to work together"
    },
    { 
      chapter: "Strength Through Connection", 
      title: "Family Foundation", 
      desc: "Understanding that the story isn't mine alone. Shaped by family who challenged, guided, and stood beside in silence. Father's relentless determination and sister's quiet strength became foundational.", 
      gradient: isDark ? "from-emerald-600 to-teal-700" : "from-gray-900 to-gray-500",
      kpi: "Support Phase",
      insight: "Shared Willpower",
      quote: "Support doesn't always need to be loud to be powerful"
    },
    { 
      chapter: "Becoming Unshakable", 
      title: "Mental Transformation", 
      desc: "From physically weak and lacking confidence to building a mindset that could withstand doubt and focus on long-term vision. Real transformation built on discipline and persistence.", 
      gradient: isDark ? "from-amber-600 to-orange-700" : "from-gray-900 to-gray-500",
      kpi: "Strength Phase",
      insight: "Discipline Over Comfort",
      quote: "Persistence often turns skepticism into respect"
    },
    { 
      chapter: "Living by Principles", 
      title: "Authentic Leadership", 
      desc: "Three guiding principles: authenticity in actions, strength through effort, and inclusivity through respect. Ethics became the compass for every decision.", 
      gradient: isDark ? "from-purple-600 to-violet-700" : "from-gray-900 to-gray-500",
      kpi: "Leadership Phase",
      insight: "Character & Integrity",
      quote: "It's not enough to succeed; how we succeed matters more"
    }
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white'
          : 'bg-gradient-to-br from-gray-100 via-white to-gray-200 text-gray-900'
      }`}
      style={isDark ? { filter: 'grayscale(100%) contrast(1.1)' } : {}}
    >
      {/* Hero Section - Executive Summary */}
      <div className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-gray-200 text-gray-800'
              }`}>
                <CheckCircle size={16} />
                <span>Personal Transformation Journey</span>
              </div>
              <h1 className={`text-5xl lg:text-6xl font-bold mb-6 leading-tight ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Client Journey
                <span className={`block bg-gradient-to-r ${isDark ? 'from-orange-500 via-red-500 to-pink-600' : 'from-gray-900 via-gray-500 to-gray-700'} bg-clip-text text-transparent`}>
                  From Confusion to Clarity
                </span>
              </h1>
              <p className={`text-xl mb-8 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                A strategic transformation process that turns uncertainty into purpose, 
                challenges into opportunities, and individual growth into lasting impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className={`${
                  isDark
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-800 hover:bg-gray-900 text-white'
                } px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center space-x-2`}>
                  <Play size={20} />
                  <span>Start Your Journey</span>
                </button>
                {/* Removed Learn More button */}
              </div>
            </div>
            <div className="relative">
              <ProfessionalCard variant="premium" className="p-2">
                <div className={`w-full h-96 ${isDark ? 'bg-gradient-to-br from-orange-500 to-red-500' : 'bg-gradient-to-br from-gray-900 to-gray-500'} rounded-xl flex items-center justify-center`}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Compass className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-white">Journey Map</div>
                    <div className="text-white/80">Transformation Process</div>
                  </div>
                </div>
              </ProfessionalCard>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Navigation */}
      <div className={`${isDark ? 'py-16 bg-gray-800/50' : 'py-16 bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-6 mb-12">
            <ExecutiveNav 
              icon={Compass} 
              title="Finding Direction" 
              subtitle="Clarity from confusion" 
              isActive={activeSection === 0} 
              onClick={() => setActiveSection(0)} 
            />
            <ExecutiveNav 
              icon={Lightbulb} 
              title="Learning & Growth" 
              subtitle="Building resilience" 
              isActive={activeSection === 1} 
              onClick={() => setActiveSection(1)} 
            />
            <ExecutiveNav 
              icon={Heart} 
              title="Connection" 
              subtitle="Family & support" 
              isActive={activeSection === 2} 
              onClick={() => setActiveSection(2)} 
            />
            <ExecutiveNav 
              icon={Shield} 
              title="Becoming Strong" 
              subtitle="Mental transformation" 
              isActive={activeSection === 3} 
              onClick={() => setActiveSection(3)} 
            />
            <ExecutiveNav 
              icon={Star} 
              title="Living Principles" 
              subtitle="Authentic leadership" 
              isActive={activeSection === 4} 
              onClick={() => setActiveSection(4)} 
            />
          </div>
        </div>
      </div>

      {/* Journey Stage Details */}
      <div className={`${isDark ? 'py-20 bg-gray-900/50' : 'py-20 bg-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <ProfessionalCard variant="featured" delay={100}>
            <div className="p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center space-x-4 mb-8">
                    <div className={`w-20 h-20 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-full p-1`}>
                      <div className={`w-full h-full rounded-full flex items-center justify-center ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                        <span className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{activeSection + 1}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{journeyStages[activeSection].chapter}</h3>
                      <p className={`font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{journeyStages[activeSection].title}</p>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{journeyStages[activeSection].kpi}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Stage Overview</h4>
                      <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {journeyStages[activeSection].desc}
                      </p>
                    </div>
                    
                    <div className={`${isDark ? 'bg-gray-900/50 border-gray-600/30' : 'bg-gray-100 border-gray-300'} rounded-2xl p-6 border`}>
                      <h4 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Key Insight</h4>
                      <p className={`italic text-lg font-medium ${isDark ? 'text-emerald-400' : 'text-gray-700'}`}>
                        "{journeyStages[activeSection].quote}"
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-200'}`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{journeyStages[activeSection].insight}</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Core Principle</div>
                      </div>
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-200'}`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Stage {activeSection + 1}</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Journey Progress</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <ProfessionalCard className="p-4">
                    <div className={`w-full h-96 bg-gradient-to-br ${journeyStages[activeSection].gradient} rounded-xl flex items-center justify-center transition-all duration-300 ${isDark ? 'filter grayscale' : ''}`}>
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          {activeSection === 0 && <Compass className="w-10 h-10 text-white" />}
                          {activeSection === 1 && <Lightbulb className="w-10 h-10 text-white" />}
                          {activeSection === 2 && <Heart className="w-10 h-10 text-white" />}
                          {activeSection === 3 && <Shield className="w-10 h-10 text-white" />}
                          {activeSection === 4 && <Star className="w-10 h-10 text-white" />}
                        </div>
                        <div className="text-xl font-bold text-white">{journeyStages[activeSection].title}</div>
                        <div className="text-white/80">{journeyStages[activeSection].kpi}</div>
                      </div>
                    </div>
                  </ProfessionalCard>
                </div>
              </div>
            </div>
          </ProfessionalCard>
        </div>
      </div>

      {/* Strategic Framework - Three Core Values */}
      <div className={`${isDark ? 'py-20 bg-gray-800/50' : 'py-20 bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Living by Principles
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Three guiding principles that shape every decision and action in the journey
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Authenticity",
                subtitle: "Being True to Values",
                desc: "Ensuring actions match words. Building confidence through genuine effort rather than appearance. Living by example and maintaining integrity in every interaction.",
                icon: CheckCircle,
                gradient: isDark ? "from-blue-600 to-indigo-700" : "from-gray-900 to-gray-500",
                insight: "Actions Speak Louder"
              },
              {
                title: "Strength in Effort",
                subtitle: "Discipline & Persistence",
                desc: "Confidence comes not from appearance but from the work put in. Building a mindset that can withstand doubt and focus on long-term vision instead of short-term comfort.",
                icon: Shield,
                gradient: isDark ? "from-emerald-600 to-teal-700" : "from-gray-900 to-gray-500",
                insight: "Effort Over Image"
              },
              {
                title: "Inclusivity",
                subtitle: "Respect Through Dedication",
                desc: "Understanding that respect is earned through dedication, not status. Creating environments where others can grow alongside you through mutual support.",
                icon: Users,
                gradient: isDark ? "from-purple-600 to-violet-700" : "from-gray-900 to-gray-500",
                insight: "Earned Respect"
              }
            ].map((principle, index) => (
              <ProfessionalCard key={index} delay={100 * (index + 1)} variant="premium">
                <div className="relative">
                  <div className={`h-48 bg-gradient-to-br ${principle.gradient} flex items-center justify-center rounded-t-2xl ${isDark ? 'filter grayscale' : ''}`}>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <principle.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-xl font-bold text-white">{principle.title}</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-gray-400' : 'bg-gray-400'}`}></div>
                      <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{principle.insight}</span>
                    </div>
                    <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{principle.subtitle}</h4>
                    <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{principle.desc}</p>
                    
                    <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                        <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Core Value</span>
                      </div>
                      <ArrowRight className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-500'}`} />
                    </div>
                  </div>
                </div>
              </ProfessionalCard>
            ))}
          </div>
        </div>
      </div>

      {/* Vision & Mission - Corporate Style */}
      <div className={`${isDark ? 'py-20 bg-gray-900/50' : 'py-20 bg-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <ProfessionalCard variant="featured" delay={200}>
              <div className="p-10">
                <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-2xl flex items-center justify-center mb-6`}>
                  <Target className={`w-8 h-8 ${isDark ? 'text-white' : 'text-gray-900'}`} />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>The Vision Ahead</h3>
                <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  To inspire others to find the extraordinary within themselves, to push past limits 
                  not only physically but mentally and emotionally. Character and discipline are 
                  just as important as strength and skill.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Inspire personal transformation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Build character through discipline</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Create lasting impact</span>
                  </div>
                </div>
              </div>
            </ProfessionalCard>

            <ProfessionalCard variant="featured" delay={300}>
              <div className="p-10">
                <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-2xl flex items-center justify-center mb-6`}>
                  <Activity className={`w-8 h-8 ${isDark ? 'text-white' : 'text-gray-900'}`} />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Mission Statement</h3>
                <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Live in a way where actions speak louder than words, ensuring everything carries 
                  the essence of struggle, perseverance, and integrity. This journey has no finish line—
                  it's a continuous process of becoming.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Actions over words</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Continuous growth mindset</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Integrity in all decisions</span>
                  </div>
                </div>
              </div>
            </ProfessionalCard>
          </div>
        </div>
      </div>

      {/* Transformation Philosophy */}
      <div className={`${isDark ? 'py-20 bg-gray-800/50' : 'py-20 bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <ProfessionalCard variant="premium" delay={100}>
            <div className="p-12">
              <div className="text-center mb-12">
                <h3 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>From Weakness to Unshakable Strength</h3>
                <p className={`text-xl max-w-4xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  There was a time when I was physically weak—underweight, lacking confidence, and unsure of my own presence. 
                  The transformation wasn't just about building muscle—it was about building a mindset that could withstand doubt.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Target className={`w-8 h-8 ${isDark ? 'text-white' : 'text-gray-900'}`} />
                  </div>
                  <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Discipline Over Comfort</h4>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Willingness to keep going when no one is watching, patience to wait for results without rushing.</p>
                </div>
                <div className="text-center">
                  <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <TrendingUp className={`w-8 h-8 ${isDark ? 'text-white' : 'text-gray-900'}`} />
                  </div>
                  <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Persistence Over Perfection</h4>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Understanding that growth is not a moment; it's a continuous choice made every day.</p>
                </div>
                <div className="text-center">
                  <div className={`w-16 h-16 ${isDark ? 'bg-gray-600' : 'bg-gray-300'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Award className={`w-8 h-8 ${isDark ? 'text-white' : 'text-gray-900'}`} />
                  </div>
                  <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Long-term Vision</h4>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Focus on the long-term vision instead of short-term discomfort and instant gratification.</p>
                </div>
              </div>
            </div>
          </ProfessionalCard>
        </div>
      </div>

      {/* Call to Action - Executive */}
      <div className={`${isDark ? 'py-20 bg-gray-800' : 'py-20 bg-gray-200'}`}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Ready to Begin Your Transformation Journey?
          </h3>
          <p className={`text-xl mb-8 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Join a proven process that transforms confusion into clarity, challenges into opportunities, 
            and individual growth into lasting impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className={`${
              isDark
                ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                : 'bg-gray-800 text-white hover:bg-gray-900'
            } px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center space-x-2`}>
              <span>Start Your Journey</span>
              <ArrowRight size={20} />
            </button>
            {/* Removed Download Journey Guide button */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientJourneyPage;