import React, { useState, useEffect } from 'react';
import { Upload, Home, Activity, Users, Mail, Leaf, Menu, X } from 'lucide-react';

const ModernNavbar = ({ currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', icon: Home, page: 'home' },
    { name: 'Upload', icon: Upload, page: 'upload' },
    { name: 'Detection', icon: Activity, page: 'detection' },
    { name: 'About', icon: Users, page: 'about' },
    { name: 'Contact', icon: Mail, page: 'contact' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-green-100' 
            : 'bg-white/95 backdrop-blur-md shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo with enhanced animation */}
            <div 
              className="flex items-center space-x-3 cursor-pointer group" 
              onClick={() => {
                setCurrentPage('home');
                setIsMobileMenuOpen(false);
              }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-green-600 to-emerald-500 p-3 rounded-2xl transform group-hover:scale-110 transition-all duration-300">
                  <Leaf className="text-white" size={28} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-green-500 bg-clip-text text-transparent">
                  AgriVision
                </span>
                <span className="block text-xs text-gray-500 font-medium -mt-1">Pro Edition</span>
              </div>
            </div>
            
            {/* Desktop Navigation with enhanced effects */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={`relative flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 group ${
                    currentPage === item.page
                      ? 'text-white'
                      : 'text-gray-700 hover:text-green-600'
                  }`}
                >
                  {currentPage === item.page && (
                    <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-500 rounded-xl shadow-lg shadow-green-500/50"></div>
                  )}
                  <item.icon 
                    size={18} 
                    className={`relative z-10 ${
                      currentPage === item.page 
                        ? 'transform scale-110' 
                        : 'group-hover:scale-110 transition-transform duration-300'
                    }`}
                  />
                  <span className="relative z-10">{item.name}</span>
                  
                  {/* Hover effect */}
                  {currentPage !== item.page && (
                    <div className="absolute inset-0 bg-green-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button 
                onClick={() => setCurrentPage('upload')}
                className="relative px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-semibold overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center space-x-2">
                  <Upload size={18} />
                  <span>Get Started</span>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-green-50 transition-colors duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="text-gray-700" size={24} />
              ) : (
                <Menu className="text-gray-700" size={24} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu with smooth animation */}
      <div 
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
        
        {/* Menu Panel */}
        <div 
          className={`absolute top-20 left-4 right-4 bg-white rounded-3xl shadow-2xl p-6 transition-all duration-300 ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="space-y-2">
            {navItems.map((item, idx) => (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setIsMobileMenuOpen(false);
                }}
                style={{ animationDelay: `${idx * 50}ms` }}
                className={`w-full flex items-center space-x-3 px-5 py-4 rounded-xl font-medium transition-all duration-300 ${
                  currentPage === item.page
                    ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg shadow-green-500/30'
                    : 'text-gray-700 hover:bg-green-50'
                } ${isMobileMenuOpen ? 'animate-slide-in' : ''}`}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button 
              onClick={() => {
                setCurrentPage('upload');
                setIsMobileMenuOpen(false);
              }}
              className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-green-500/30 hover:shadow-xl transition-all duration-300"
            >
              Start Detection Now
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default ModernNavbar;