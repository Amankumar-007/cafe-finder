// src/components/RoastingSection.js
import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const RoastingSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.3 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const roastTypes = [
    {
      name: 'LIGHT ROAST',
      image: '/api/placeholder/400/300',
      description: 'Light and bright flavors'
    },
    {
      name: 'MEDIUM ROAST',
      image: '/api/placeholder/400/300',
      description: 'Balanced flavor profile'
    },
    {
      name: 'DARK ROAST',
      image: '/api/placeholder/400/300',
      description: 'Rich and bold taste'
    },
    {
      name: 'MEDIUM-DARK ROAST',
      image: '/api/placeholder/400/300',
      description: 'Perfect balance'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-brown-800 mb-6">
            OUR ROASTING
          </h2>
          <motion.p 
            className="text-xl text-brown-600 max-w-2xl mx-auto"
            style={{ y }}
          >
            A cup of coffee on a warm summer day reminds you there's
            bright side to every day. There's a great big coffee world
            out there waiting to be explored.
          </motion.p>
        </motion.div>

        {/* Roast Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {roastTypes.map((roast, index) => (
            <motion.div
              key={index}
              className="text-center group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 group-hover:shadow-xl transition-shadow duration-300">
                <motion.img 
                  src={roast.image} 
                  alt={roast.name}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="text-xl font-bold text-brown-800 mb-2">{roast.name}</h3>
              <p className="text-brown-600">{roast.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-lg text-brown-600 italic">
            "There's always room for coffee, It's not just coffee,<br />
            It's an experience, life is better with coffee."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RoastingSection;
