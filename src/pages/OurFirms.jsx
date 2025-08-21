import React, { useState } from 'react';
import { 
  Settings, Scale, Truck, Building2, Sprout, Dumbbell, Construction,
  Calendar, Globe, Award, TrendingUp, Star, CheckCircle, Target, Activity,
  Users, MapPin, Phone, Mail
} from 'lucide-react';
// Import from your ThemeContext
import { useTheme } from '../context/ThemeContext';

const ProfessionalPortfolioDocument = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const { isDark } = useTheme(); // <-- FIX: use isDark instead of theme

  // Company data with monochrome branding
  const companies = [
    {
      id: 'shitole-engineering',
      name: 'Shitole Engineering Pvt. Ltd.',
      established: '20.12.2000',
      tagline: 'Engineering Excellence Since 2000',
      description: 'Leading engineering solutions provider specializing in precision M.S. & S.S. fabrications, turnkey project execution, and advanced industrial equipment.',
      icon: Settings,
      sectors: ['Chemical Processing', 'Pharmaceutical Equipment', 'Sugar Industry Solutions'],
      achievements: ['500+ Projects', '24+ Years Excellence', 'ISO Certified', 'Pan-India Network'],
      keyServices: ['Precision Fabrications', 'Turnkey Projects', 'Equipment Design', 'Quality Assurance'],
      experience: '24+ Years',
      logoText: 'SE'
    },
    {
      id: 'shitole-weighbridge',
      name: 'Shitole Weigh Bridge',
      established: '20.12.2007',
      tagline: 'Precision in Every Measurement',
      description: 'State-of-the-art industrial weighing solutions ensuring precise measurement and compliance for heavy material logistics.',
      icon: Scale,
      sectors: ['Heavy Material Logistics', 'Infrastructure Projects', 'Industrial Compliance'],
      achievements: ['17+ Years Experience', '1000+ Installations', 'Government Approved', '99.9% Accuracy'],
      keyServices: ['Industrial Weighing', 'Compliance Solutions', 'Material Handling', 'Maintenance'],
      experience: '17+ Years',
      logoText: 'SW'
    },
    {
      id: 'omkar-transport',
      name: 'Omkar Transport',
      established: '01.11.2005',
      tagline: 'Your Reliable Logistics Partner',
      description: 'Comprehensive logistics partner offering reliable, on-time transportation services for regional and national supply chain requirements.',
      icon: Truck,
      sectors: ['Regional Transportation', 'National Logistics', 'Supply Chain Management'],
      achievements: ['19+ Years Logistics', '10,000+ Deliveries', '500+ Clients', '98% On-Time'],
      keyServices: ['Regional Transport', 'National Logistics', 'Supply Chain', 'Fleet Management'],
      experience: '19+ Years',
      logoText: 'OT'
    },
    {
      id: 'shitole-hospitality',
      name: 'Shitole Hospitality Pvt. Ltd.',
      established: '21.02.2019',
      tagline: 'Premium Hospitality Experiences',
      description: 'Premium hospitality services delivering exceptional lodging, event management, and guest experiences with operational excellence.',
      icon: Building2,
      sectors: ['Premium Lodging', 'Event Management', 'Guest Services'],
      achievements: ['5+ Years Excellence', '1000+ Events', '95% Satisfaction', 'Award-Winning Service'],
      keyServices: ['Luxury Accommodation', 'Event Management', 'Wedding Services', 'Concierge'],
      experience: '5+ Years',
      logoText: 'SH'
    },
    {
      id: 'rm-shitole-agro',
      name: 'R.M. Shitole Agro Pvt. Ltd.',
      established: '01.11.2015',
      tagline: 'Innovating Agriculture for Tomorrow',
      description: 'Innovative agri-business enterprise enhancing crop yield and quality through modern farming practices and technology integration.',
      icon: Sprout,
      sectors: ['Modern Agriculture', 'Technology Integration', 'Distribution Networks'],
      achievements: ['9+ Years Innovation', '40% Yield Improvement', '200+ Partners', 'Sustainable Practices'],
      keyServices: ['Modern Farming', 'Agricultural Technology', 'Quality Enhancement', 'Distribution'],
      experience: '9+ Years',
      logoText: 'RA'
    },
    {
      id: 'actv-fit',
      name: 'Shitole Sports Apparels Pvt. Ltd.',
      brand: 'ACTV-FIT',
      established: '15.04.2025',
      tagline: 'Performance-Driven Fitness Brand',
      description: 'Performance-driven sportswear and fitness brand offering premium apparel, footwear, and equipment for athletes and active lifestyles.',
      icon: Dumbbell,
      sectors: ['Athletic Apparel', 'Fitness Equipment', 'Lifestyle Products'],
      achievements: ['Launching 2025', 'Premium Brand', 'Performance-Engineered', 'Modern Lifestyle'],
      keyServices: ['Athletic Apparel', 'Performance Footwear', 'Fitness Equipment', 'Lifestyle Merchandise'],
      experience: 'Launching 2025',
      logoText: 'AF'
    },
    {
      id: 'shitole-lifters',
      name: 'Shitole Lifters',
      established: 'N/A',
      tagline: 'Heavy Lifting Solutions',
      description: 'Specialized heavy lifting and crane rental services delivering safe, efficient handling of industrial loads for construction sectors.',
      icon: Construction,
      sectors: ['Heavy Lifting Services', 'Crane Rental', 'Construction Support'],
      achievements: ['Industry Expert', 'Specialized Equipment', '100% Safety Record', 'Multi-Sector Service'],
      keyServices: ['Heavy Lifting', 'Crane Rental', 'Load Handling', 'Construction Support'],
      experience: 'Industry Expert',
      logoText: 'SL'
    }
  ];

  // Monochrome Logo Component
  const CompanyLogo = ({ company, size = 'medium' }) => {
    const Icon = company.icon;
    const sizeClasses = {
      small: 'w-10 h-10',
      medium: 'w-12 h-12',
      large: 'w-16 h-16'
    };
    
    const iconSizes = {
      small: 'w-5 h-5',
      medium: 'w-6 h-6',
      large: 'w-8 h-8'
    };

    return (
      <div className={`${sizeClasses[size]} ${isDark ? 'bg-white text-black' : 'bg-black text-white'} rounded-xl flex items-center justify-center shadow-lg border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
        <Icon className={`${iconSizes[size]}`} />
      </div>
    );
  };

  // Compact Company Card Component
  const CompanyCard = ({ company, index }) => {
    return (
      <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
        {/* Compact Header */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} p-6 border-b`}>
          <div className="flex items-center justify-between mb-4">
            <CompanyLogo company={company} size="large" />
            <div className="text-right">
              <div className={`${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'} px-3 py-1 rounded-lg text-sm font-medium`}>
                {company.experience}
              </div>
              {company.established !== 'N/A' && (
                <div className="flex items-center justify-end space-x-1 mt-2">
                  <Calendar className={`w-3 h-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <span className={`${isDark ? 'text-gray-500' : 'text-gray-400'} text-xs`}>Est. {company.established}</span>
                </div>
              )}
            </div>
          </div>
          
          <div>
            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
              {company.name}
            </h3>
            {company.brand && (
              <div className={`text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Brand: {company.brand}
              </div>
            )}
            <p className={`text-sm font-medium mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {company.tagline}
            </p>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm leading-relaxed`}>
              {company.description}
            </p>
          </div>
        </div>

        {/* Compact Content */}
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Key Sectors */}
            <div>
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3 flex items-center`}>
                <Target className={`w-4 h-4 mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                Key Sectors
              </h4>
              <div className="space-y-2">
                {company.sectors.map((sector, idx) => (
                  <div key={idx} className={`flex items-center space-x-2 p-2 ${isDark ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-white' : 'bg-black'}`}></div>
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium`}>{sector}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Services */}
            <div>
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3 flex items-center`}>
                <Activity className={`w-4 h-4 mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                Core Services
              </h4>
              <div className="space-y-2">
                {company.keyServices.map((service, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-sm`}>{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compact Achievements */}
          <div className="mt-6 pt-6 border-t border-gray-600">
            <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3 flex items-center`}>
              <Award className={`w-4 h-4 mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              Key Achievements
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {company.achievements.map((achievement, idx) => (
                <div key={idx} className={`${isDark ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200'} p-3 rounded-lg border`}>
                  <div className="flex items-center space-x-2">
                    <Star className={`w-4 h-4 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium`}>{achievement}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800'
          : 'bg-white text-gray-900'
      }`}
      style={isDark ? { filter: 'grayscale(100%) contrast(1.1)' } : {}}
    >
      {/* Executive Summary */}
      <div className={`py-12 px-6 ${isDark ? 'bg-transparent' : ''}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className={`inline-flex items-center space-x-2 px-4 py-2 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-300'} border rounded-full mb-6`}>
              <TrendingUp className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
              <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium text-sm`}>Established Business Excellence</span>
            </div>
            
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Building India's
              <span className={`block ${isDark ? 'text-gray-300' : 'text-gray-600'} mt-2`}>
                Business Future
              </span>
            </h2>
            
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'} leading-relaxed max-w-3xl mx-auto mb-10`}>
              A diversified portfolio of seven companies spanning engineering, logistics, hospitality, 
              agriculture, fitness, and industrial services across multiple sectors of the Indian economy.
            </p>

            {/* Professional Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border`}>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>7</div>
                <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>Companies</div>
              </div>
              <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border`}>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>24+</div>
                <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>Years</div>
              </div>
              <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border`}>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>8+</div>
                <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>Industries</div>
              </div>
              <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border`}>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Pan</div>
                <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Company Portfolio */}
      <div className={`pb-12 px-6 ${isDark ? 'bg-gray-900/50' : ''}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Business Portfolio
            </h3>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Excellence across industries, backed by years of experience and commitment to quality.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {companies.map((company, index) => (
              <CompanyCard key={company.id} company={company} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Professional Leadership Section */}
      <div className={`py-16 ${isDark ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`${isDark ? 'bg-black border-gray-800' : 'bg-white border-gray-200'} rounded-2xl border shadow-xl overflow-hidden`}>
            <div className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 ${isDark ? 'bg-white text-black' : 'bg-black text-white'} rounded-full flex items-center justify-center shadow-lg`}>
                      <span className="text-xl font-bold">OS</span>
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        Omkar Ramrao Shitole
                      </h3>
                      <p className={`text-lg font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                        Founder & Chairman
                      </p>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                        Multi-Industry Business Leader
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>
                        Visionary Leadership
                      </h4>
                      <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        Strategic entrepreneur who built a diversified business empire spanning multiple 
                        industries. Expert in identifying market opportunities, operational excellence, 
                        and sustainable growth strategies.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} border p-4 rounded-xl`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>24+</div>
                        <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>Years Experience</div>
                      </div>
                      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} border p-4 rounded-xl`}>
                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>7</div>
                        <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm font-medium`}>Companies Founded</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:text-center">
                  <div className={`w-full max-w-sm mx-auto h-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} border rounded-2xl flex items-center justify-center`}>
                    <div className="text-center">
                      <div className={`w-24 h-24 ${isDark ? 'bg-white text-black' : 'bg-black text-white'} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                        <span className="text-2xl font-bold">OS</span>
                      </div>
                      <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        Omkar Shitole
                      </div>
                      <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} font-semibold text-sm`}>
                        Chairman & Founder
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Partnership Section */}
      <div className={`py-12 px-6 ${isDark ? 'bg-transparent' : ''}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h4 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
            Partner with India's Most Diversified Business Group
          </h4>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-8 max-w-2xl mx-auto`}>
            Explore collaboration opportunities across our portfolio of industry-leading companies. 
            From engineering solutions to logistics, hospitality to agriculture.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border flex items-center justify-center space-x-2`}>
              <Users className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>Business Partnerships</span>
            </div>
            <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border flex items-center justify-center space-x-2`}>
              <MapPin className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>Pan-India Presence</span>
            </div>
            <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 rounded-xl border flex items-center justify-center space-x-2`}>
              <Award className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>Quality Assured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalPortfolioDocument;