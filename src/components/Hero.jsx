// src/components/Hero.js
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import heroImage from '../assets/hero1.jpg';

const Hero = ({ onSearch, onLocationFound }) => {
  const [location, setLocation] = useState('');
  const [isGeolocationSupported, setIsGeolocationSupported] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);



  useEffect(() => {
    setIsGeolocationSupported('geolocation' in navigator);

    // Enhanced entrance animations
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.from('.hero-badge', {
        duration: 1,
        y: 40,
        opacity: 0,
        ease: 'power3.out'
      })
      .from('.hero-title-main', {
        duration: 1.4,
        y: 60,
        opacity: 0,
        ease: 'power3.out'
      }, '-=0.7')
      .from('.hero-subtitle-line', {
        duration: 1.2,
        y: 40,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.15
      }, '-=0.8')
      .from('.hero-description', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
      }, '-=0.6')
      .from('.hero-search-container', {
        duration: 1.2,
        y: 40,
        opacity: 0,
        scale: 0.98,
        ease: 'power2.out'
      }, '-=0.5')
      .from('.hero-action-btn', {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: 'back.out(1.7)'
      }, '-=0.3');
    }, heroRef);

    // Subtle parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (backgroundRef.current && scrolled < window.innerHeight) {
        gsap.set(backgroundRef.current, {
          y: scrolled * 0.3,
          force3D: true
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    const trimmedLocation = location.trim();
    
    if (!trimmedLocation) {
      setSearchError('Please enter a location');
      return;
    }

    if (trimmedLocation.length < 2) {
      setSearchError('Please enter at least 2 characters');
      return;
    }

    setSearchError('');
    onSearch(trimmedLocation);
    
    const finderSection = document.getElementById('finder');
    if (finderSection) {
      finderSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
    }
  }, [location, onSearch]);

  const getCurrentLocation = useCallback(async () => {
    if (!isGeolocationSupported) {
      setSearchError('Geolocation not supported');
      return;
    }

    setLocationLoading(true);
    setSearchError('');

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        });
      });

      const { latitude, longitude } = position.coords;
      
      const response = await fetch(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=206bf1f9753640d1a449b5fbc95b71e4`
      );

      if (!response.ok) throw new Error('Failed to get location');
      
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        const address = result.formatted || 
                       `${result.city || result.county || result.state}, ${result.country}`;
        
        setLocation(address);
        onLocationFound?.({ latitude, longitude, address });
      }
    } catch (error) {
      setSearchError('Could not get location. Please try again.');
    } finally {
      setLocationLoading(false);
    }
  }, [isGeolocationSupported, onLocationFound]);

  return (
    <section 
      id="home" 
      ref={heroRef} 
      className="relative h-screen flex items-center overflow-hidden"
      role="banner"
      aria-label="Coffee Discovery"
    >
      {/* Clear Background Image */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
        aria-hidden="true"
      />

      {/* Elegant Dark Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl">
          
          {/* Premium Badge */}
          <div className="hero-badge mb-6">
            <span className="inline-flex items-center px-4 py-2 bg-amber-600/20 backdrop-blur-sm border border-amber-400/30 rounded-full text-amber-300 text-xs font-medium tracking-wider uppercase">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2 animate-pulse"></span>
              Premium Coffee Discovery
            </span>
          </div>

          {/* Minimal Luxury Typography */}
          <div className="space-y-4 mb-8">
            <h1 className="hero-title-main space-y-1">
              <div 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Coffee
              </div>
              <div className="hero-subtitle-line">
                <span 
                  className="text-xl sm:text-2xl md:text-3xl font-normal text-amber-300 italic"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  is an art of living
                </span>
              </div>
              <div className="hero-subtitle-line">
                <span 
                  className="text-lg sm:text-xl md:text-2xl font-light text-gray-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Discover exceptional experiences
                </span>
              </div>
            </h1>
            
            <p 
              className="hero-description text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed font-light mt-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Find the finest coffee shops, artisan roasters, and hidden gems where excellence meets experience.
            </p>
          </div>

          {/* Compact Search Section */}
          <div className="hero-search-container space-y-5 mb-8">
            <form onSubmit={handleSearch} className="relative">
              <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/15 transition-all duration-300">
                
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Enter location to discover coffee culture..."
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (searchError) setSearchError('');
                    }}
                    className="w-full px-4 py-3 text-base bg-transparent text-white placeholder-gray-400 focus:outline-none rounded-lg"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    autoComplete="off"
                  />
                </div>
                
                <div className="flex gap-2">
                  {isGeolocationSupported && (
                    <button
                      type="button"
                      onClick={getCurrentLocation}
                      disabled={locationLoading}
                      className="px-3 py-3 bg-white/20 hover:bg-white/30 disabled:bg-white/10 text-white rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                      title="Use my location"
                    >
                      {locationLoading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
                  )}
                  
                  <button
                    type="submit"
                    disabled={locationLoading}
                    className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium rounded-lg transition-all duration-300 hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-sm whitespace-nowrap"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="hidden sm:inline">Explore Coffee</span>
                    <span className="sm:hidden">Explore</span>
                  </button>
                </div>
              </div>

              {/* Compact Error Message */}
              {searchError && (
                <div className="mt-3 p-3 bg-red-600/20 border border-red-400/40 rounded-lg text-red-200 text-sm">
                  {searchError}
                </div>
              )}
            </form>

            {/* Compact Popular Locations */}
            <div className="space-y-3">
              <p 
                className="text-gray-400 text-xs font-medium tracking-wide uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Popular Destinations:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'New York', 'San Francisco', 'Seattle', 'Portland', 'Austin', 'Chicago'
                ].map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setLocation(loc);
                      setSearchError('');
                      onSearch(loc);
                    }}
                    className="px-3 py-1.5 bg-white/10 hover:bg-amber-600/20 text-white hover:text-amber-200 text-xs font-medium border border-white/20 hover:border-amber-400/30 rounded-full transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Compact Call-to-Action Button */}
          <div className="hero-action-btn">
            <button 
              className="inline-flex items-center px-8 py-3 bg-amber-700/90 hover:bg-amber-600 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-amber-600/25 focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span>Discover Collections</span>
              <svg className="ml-3 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-3 bg-amber-800 rounded-full transform rotate-45"
            style={{
              top: `${15 + Math.random() * 70}%`,
              left: `${10 + Math.random() * 80}%`,
              animation: `float ${4 + Math.random() * 2}s ease-in-out infinite ${i * 0.7}s`
            }}
          />
        ))}
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
        <div 
          className="text-white text-xs font-light mb-2 tracking-wide"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Scroll to explore
        </div>
        <div className="w-px h-8 bg-white/40"></div>
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce mt-1"></div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-15px) rotate(45deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
