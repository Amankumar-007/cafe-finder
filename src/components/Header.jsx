// src/components/Header.js
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="text-2xl">☕</div>
            <span className={`text-2xl font-light tracking-wide transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              CoffeeCulture
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            <a 
              href="#home" 
              className={`font-light transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-amber-600' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              Home
            </a>
            <a 
              href="#finder" 
              className={`font-light transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-amber-600' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              Discover
            </a>
            <a 
              href="#about" 
              className={`font-light transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-amber-600' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              About
            </a>
            <a 
              href="#contact" 
              className={`font-light transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-amber-600' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-full transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 py-6">
            <div className="flex flex-col space-y-6">
              <a href="#home" className="text-gray-700 hover:text-amber-600 font-light px-4 transition-colors">
                Home
              </a>
              <a href="#finder" className="text-gray-700 hover:text-amber-600 font-light px-4 transition-colors">
                Discover
              </a>
              <a href="#about" className="text-gray-700 hover:text-amber-600 font-light px-4 transition-colors">
                About
              </a>
              <a href="#contact" className="text-gray-700 hover:text-amber-600 font-light px-4 transition-colors">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
