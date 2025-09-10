// src/components/AdditionalSections.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AdditionalSections = () => {
  const featuresRef = useRef(null);
  const galleryRef = useRef(null);
  const testimonialRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Features animation
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
        },
        duration: 1,
        y: 60,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Gallery animation
      gsap.from('.gallery-item', {
        scrollTrigger: {
          trigger: galleryRef.current,
          start: "top 80%",
        },
        duration: 1.2,
        y: 80,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Testimonial animation
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: testimonialRef.current,
          start: "top 80%",
        },
        duration: 1,
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out"
      });
    });

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: '🎯',
      title: 'Curated Selection',
      description: 'Hand-picked cafes with exceptional coffee and ambiance'
    },
    {
      icon: '⭐',
      title: 'Real Reviews',
      description: 'Authentic feedback from fellow coffee enthusiasts'
    },
    {
      icon: '📍',
      title: 'Precise Location',
      description: 'Accurate directions to get you there without hassle'
    },
    {
      icon: '🌟',
      title: 'Hidden Gems',
      description: 'Discover unique local spots you never knew existed'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&h=400&fit=crop&crop=center&auto=format&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=400&fit=crop&crop=center&auto=format&q=80',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop&crop=center&auto=format&q=80',
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=500&h=400&fit=crop&crop=center&auto=format&q=80',
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&h=400&fit=crop&crop=center&auto=format&q=80',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=400&fit=crop&crop=center&auto=format&q=80'
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Coffee Enthusiast',
      text: 'Found the most amazing hidden cafe through this app. The atmosphere was perfect for my morning routine.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b1e2230?w=100&h=100&fit=crop&crop=face&auto=format&q=80'
    },
    {
      name: 'Michael Chen',
      role: 'Digital Nomad',
      text: 'Perfect for finding work-friendly cafes with great wifi and even better coffee.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format&q=80'
    },
    {
      name: 'Emma Davis',
      role: 'Local Explorer',
      text: 'Love discovering new spots in my city. The reviews are always spot-on!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format&q=80'
    }
  ];

  return (
    <>
      {/* Features Section */}
      <section ref={featuresRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-light text-gray-900 mb-6 tracking-tight">
              Why Choose
              <span className="block text-amber-600 font-medium">Our Platform</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              We're passionate about connecting you with extraordinary coffee experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-3xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section ref={galleryRef} className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-light text-gray-900 mb-6 tracking-tight">
              Coffee
              <span className="block text-amber-600 font-medium">Experiences</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
              Glimpses of the beautiful spaces waiting to be discovered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-item group">
                <div className="relative overflow-hidden rounded-3xl shadow-lg">
                  <img
                    src={image}
                    alt={`Coffee experience ${index + 1}`}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-light text-gray-900 mb-6 tracking-tight">
              What People
              <span className="block text-amber-600 font-medium">Are Saying</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card bg-gray-50 rounded-3xl p-8 text-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
                />
                <p className="text-gray-600 mb-6 leading-relaxed font-light italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-amber-600 text-sm font-medium">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AdditionalSections;
