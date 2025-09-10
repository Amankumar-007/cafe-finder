// src/components/CoffeeSection.js
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CoffeeSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });

  const coffeeItems = [
    {
      name: 'CORTADO',
      volume: '160 ml',
      price: '$25.60',
      rating: 4.5,
      image: '☕',
      description: 'Perfect balance of espresso and steamed milk'
    },
    {
      name: 'COFFEE LATTE',
      volume: '160 ml',
      price: '$25.60',
      rating: 4.5,
      image: '🥛',
      description: 'Smooth espresso with velvety milk foam'
    },
    {
      name: 'CAPPUCCINO',
      volume: '160 ml',
      price: '$27.50',
      rating: 4.6,
      image: '☕',
      description: 'Classic Italian coffee with rich foam'
    },
    {
      name: 'ESPRESSO',
      volume: '60 ml',
      price: '$22.50',
      rating: 4.8,
      image: '☕',
      description: 'Pure and intense coffee experience'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <span className="inline-block text-amber-600 font-semibold text-sm tracking-wide uppercase mb-4">
                Our Signature Blends
              </span>
              <h2 className="text-4xl lg:text-6xl font-bold text-stone-900 leading-tight">
                OUR COFFEE
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4 mb-12"
            >
              <p className="text-xl text-stone-600 leading-relaxed">
                There's always room for coffee. It's not just coffee,
              </p>
              <p className="text-xl text-stone-600 leading-relaxed">
                it's an experience, life is better with coffee.
              </p>
            </motion.div>
            
            {/* Navigation Buttons */}
            <motion.div 
              className="flex space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button 
                className="w-14 h-14 rounded-full bg-white border-2 border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:border-stone-300 transition-all duration-300 shadow-lg hover:shadow-xl group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6 transform group-hover:-translate-x-0.5 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </motion.button>
              <motion.button 
                className="w-14 h-14 rounded-full bg-stone-900 border-2 border-stone-900 flex items-center justify-center text-white hover:bg-stone-800 transition-all duration-300 shadow-lg hover:shadow-xl group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6 transform group-hover:translate-x-0.5 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Coffee Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {coffeeItems.map((item, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-stone-900 to-stone-800 text-white rounded-3xl p-8 overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500"
                initial={{ opacity: 0, y: 50, rotateY: 15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 50, rotateY: 15 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <div className="text-8xl">{item.image}</div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Coffee Icon */}
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-6 mx-auto flex items-center justify-center text-3xl shadow-lg"
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.image}
                  </motion.div>
                  
                  {/* Name */}
                  <h3 className="text-xl font-bold mb-3 text-center group-hover:text-amber-200 transition-colors">
                    {item.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center justify-center mb-3">
                    <div className="flex text-amber-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <motion.span 
                          key={i}
                          className="text-sm"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                        >
                          {i < Math.floor(item.rating) ? '★' : '☆'}
                        </motion.span>
                      ))}
                    </div>
                    <span className="text-sm text-stone-300 font-medium">{item.rating}</span>
                  </div>
                  
                  {/* Volume */}
                  <p className="text-stone-400 text-sm mb-4 text-center font-medium">
                    Volume: {item.volume}
                  </p>

                  {/* Description */}
                  <p className="text-stone-300 text-xs mb-6 text-center leading-relaxed">
                    {item.description}
                  </p>
                  
                  {/* Price and Add Button */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-300">{item.price}</span>
                    <motion.button 
                      className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110"
                      whileHover={{ rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span className="text-xl font-bold">+</span>
                    </motion.button>
                  </div>
                </div>

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/0 to-orange-600/0 group-hover:from-amber-600/10 group-hover:to-orange-600/10 transition-all duration-500 rounded-3xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoffeeSection;
