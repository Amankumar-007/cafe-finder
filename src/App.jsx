// src/App.js
import React, { useState, useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import CafeFinder from './components/CafeFinder';
import AdditionalSections from './components/AdditionalSections';
import Footer from './components/Footer';
import CoffeeSection from './components/CoffeeSection';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [searchLocation, setSearchLocation] = useState('');
  const lenisRef = useRef();

  const handleHeroSearch = (location) => {
    setSearchLocation(location);
  };

  useEffect(() => {
    // Initialize Lenis with proper configuration
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
      normalizeWheel: true,
      wheelMultiplier: 1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable GSAP's lag smoothing to prevent conflicts
    gsap.ticker.lagSmoothing(0);

    // Wait for DOM to be ready
    const initAnimations = () => {
      // Hero section entrance animation
      const heroTl = gsap.timeline();
      heroTl
        .fromTo('.hero-content', {
          opacity: 0,
          y: 100,
          scale: 0.9
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: 'power3.out'
        })
        .fromTo('.hero-bg', {
          scale: 1.2,
          opacity: 0
        }, {
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: 'power2.out'
        }, 0)
        .fromTo('.hero-floating-elements', {
          opacity: 0,
          y: 50
        }, {
          opacity: 0.7,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'back.out(1.7)'
        }, 0.5);

      // Hero parallax effect (fixed to work properly)
      gsap.to('.hero-bg', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Sections reveal animation with enhanced triggers
      const sections = document.querySelectorAll('.animate-section');
      sections.forEach((section, index) => {
        const sectionTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse',
            onEnter: () => section.classList.add('in-view'),
            onLeave: () => section.classList.remove('in-view'),
          }
        });

        sectionTl
          .fromTo(section, {
            opacity: 0,
            y: 100,
            scale: 0.95
          }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power2.out'
          })
          .fromTo(section.querySelectorAll('.animate-child'), {
            opacity: 0,
            y: 50,
            rotationY: 10
          }, {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
          }, 0.3);
      });

      // Enhanced cafe cards animation
      const cafeCards = document.querySelectorAll('.cafe-card');
      if (cafeCards.length > 0) {
        gsap.fromTo(cafeCards, {
          opacity: 0,
          y: 80,
          rotationY: 15,
          scale: 0.8
        }, {
          opacity: 1,
          y: 0,
          rotationY: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.cafe-cards-container',
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse',
            onEnter: () => {
              cafeCards.forEach(card => card.classList.add('animate-in'));
            }
          }
        });
      }

      // Enhanced text animations
      const textElements = document.querySelectorAll('.animate-text');
      textElements.forEach((text, index) => {
        const chars = text.textContent.split('');
        text.innerHTML = chars
          .map((char) => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        gsap.fromTo(text.querySelectorAll('.char'), {
          opacity: 0,
          y: 50,
          rotationX: -90
        }, {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.05,
          ease: 'back.out(1.7)',
          stagger: 0.03,
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        });
      });

      // Floating coffee elements with better physics
      gsap.to('.floating-coffee', {
        y: -30,
        rotation: 15,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
          amount: 2,
          from: 'random'
        }
      });

      // Coffee beans with varied animations
      const coffeeElements = document.querySelectorAll('.coffee-element');
      coffeeElements.forEach((element, index) => {
        gsap.to(element, {
          rotation: 360,
          duration: 15 + (index * 5),
          ease: 'none',
          repeat: -1,
          delay: index * 2
        });

        gsap.to(element, {
          y: -20,
          duration: 3 + (index * 0.5),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: index * 0.5
        });
      });

      // Header scroll behavior - simplified to let Header component handle it
      // Just ensure header is visible on page load
      const header = document.querySelector('header');
      if (header) {
        gsap.set(header, { 
          opacity: 1, 
          y: 0,
          force3D: true
        });
      }

      // Scroll progress indicator
      ScrollTrigger.create({
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          gsap.to('.scroll-progress', {
            scaleX: self.progress,
            duration: 0.1
          });
        }
      });

      // Pin sections with enhanced effects
      const pinnedSection = document.querySelector('.pinned-section');
      if (pinnedSection) {
        ScrollTrigger.create({
          trigger: pinnedSection,
          start: 'top top',
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          onEnter: () => {
            gsap.to(pinnedSection, {
              scale: 1.05,
              duration: 0.5,
              ease: 'power2.out'
            });
          },
          onLeave: () => {
            gsap.to(pinnedSection, {
              scale: 1,
              duration: 0.5,
              ease: 'power2.out'
            });
          }
        });
      }

      // Image reveal animations
      const images = document.querySelectorAll('.animate-image');
      images.forEach((img) => {
        gsap.fromTo(img, {
          clipPath: 'inset(100% 0 0 0)',
          scale: 1.3
        }, {
          clipPath: 'inset(0% 0 0 0)',
          scale: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        });
      });
    };

    // Initialize animations after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(initAnimations, 100);

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
      
      // Proper cleanup of Lenis
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      
      // Proper cleanup of GSAP and ScrollTrigger
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.ticker.remove();
      
      // Clear any remaining animations
      gsap.killTweensOf('*');
    };
  }, []);

  return (
    <div className="App">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress"></div>
      
      {/* Header */}
      <Header />
      
      {/* Hero Section - Fixed */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <Hero onSearch={handleHeroSearch} />
        </div>
        <div className="hero-floating-elements">
          <div className="floating-coffee coffee-element">☕</div>
          <div className="floating-coffee coffee-element">🫘</div>
          <div className="floating-coffee coffee-element">☕</div>
        </div>
      </section>
      
      {/* Main Content Sections */}
      <div className="animate-section">
        <div className="animate-child">
          <CafeFinder initialLocation={searchLocation} />
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
