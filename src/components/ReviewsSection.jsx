// src/components/ReviewsSection.js
import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const ReviewsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      name: 'JANE SMITH',
      text: 'The Coffee at this shop absolutely really amazing. It\'s too flavourful and always brewed to perfection.',
      rating: 5,
      avatar: '/api/placeholder/80/80'
    },
    {
      name: 'ADAM SIMONS',
      text: 'The Coffee at this shop absolutely really amazing. It\'s too flavourful and always brewed to perfection.',
      rating: 5,
      avatar: '/api/placeholder/80/80'
    }
  ];

  const perfectCupImages = [
    '/api/placeholder/150/150',
    '/api/placeholder/150/150',
    '/api/placeholder/150/150',
    '/api/placeholder/150/150',
    '/api/placeholder/150/150',
    '/api/placeholder/150/150'
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Reviews */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-brown-800 mb-12">
              CUSTOMER<br />
              REVIEWS
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-lg mb-8"
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={reviews[currentReview].avatar} 
                    alt={reviews[currentReview].name}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-brown-800">{reviews[currentReview].name}</h4>
                    <div className="flex text-yellow-400 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-sm">
                          {i < reviews[currentReview].rating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-brown-600 text-lg leading-relaxed">
                  "{reviews[currentReview].text}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex space-x-4">
              {reviews.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    currentReview === index ? 'bg-brown-800 text-white' : 'bg-gray-300 text-gray-600'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {index === 0 ? '←' : '→'}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Perfect Cup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-brown-50 rounded-3xl p-8"
          >
            <h3 className="text-3xl font-bold text-brown-800 mb-6">
              YOUR PERFECT CUP<br />
              AWAITS
            </h3>
            <p className="text-brown-600 mb-8 leading-relaxed">
              There's always room for coffee, It's not just coffee, It's an
              experience, life is better with coffee.
            </p>
            
            <motion.button 
              className="bg-brown-800 text-white px-8 py-3 rounded-lg font-medium hover:bg-brown-900 transition-colors mb-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Now
            </motion.button>

            <div className="grid grid-cols-3 gap-4">
              {perfectCupImages.map((image, index) => (
                <motion.div
                  key={index}
                  className="aspect-square rounded-xl overflow-hidden"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                >
                  <img src={image} alt={`Coffee ${index + 1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Coffee Types Bar */}
      <motion.div 
        className="mt-16 bg-brown-800 text-white py-6"
        initial={{ y: 100, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex items-center justify-center space-x-12 overflow-x-auto">
          {['DOPPIO ☕', 'GALAO ☕', 'CAPPUCCINO ☕', 'MOCHA ☕', 'GALAO ☕'].map((item, index) => (
            <motion.span 
              key={index}
              className="text-xl font-medium whitespace-nowrap"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ReviewsSection;
