// src/components/Footer.js
import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerSections = [
    {
      title: 'COFFEE',
      links: ['Roasts', 'About Us', 'Menu', 'Events', 'Contact Us']
    },
    {
      title: 'ABOUT US',
      links: ['Our Story', 'Values', 'Team', 'Suppliers', 'Community']
    },
    {
      title: 'HOME',
      links: ['Coffee', 'Cold Menu', 'Order', 'Blogs']
    }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' }
  ];

  return (
    <footer className="bg-gradient-to-br from-stone-900 to-stone-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <motion.h3 
              className="text-3xl font-bold mb-6 text-amber-300"
              whileHover={{ scale: 1.05 }}
            >
              CAFÉ AROMA
            </motion.h3>
            <div className="space-y-4 text-stone-300">
              <motion.p 
                className="leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                Café Aroma Café
                <br />
                133 New Street
                <br />
                Stockholm, Rönninge 247 50 USA
              </motion.p>
              
              <motion.div 
                className="pt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <p className="text-sm font-semibold text-white mb-2">Follow Us:</p>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      className="w-12 h-12 bg-stone-800 hover:bg-amber-600 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-lg">{social.icon}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-amber-300">OPENING HOURS</h4>
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-stone-800/50 rounded-2xl p-4"
              >
                <p className="text-stone-300 text-sm mb-2">
                  Monday - Friday
                </p>
                <p className="text-white font-semibold text-lg">
                  7:00 AM - 9:00 PM
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-stone-800/50 rounded-2xl p-4"
              >
                <p className="text-stone-300 text-sm mb-2">
                  Weekend
                </p>
                <p className="text-white font-semibold text-lg">
                  8:00 AM - 10:00 PM
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (sectionIndex + 2) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 text-amber-300">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: linkIndex * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    <motion.a
                      href="#"
                      className="text-stone-300 hover:text-amber-300 transition-all duration-300 block py-1"
                      whileHover={{ x: 8, color: '#fbbf24' }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          className="mt-16 pt-12 border-t border-stone-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-4 text-amber-300">
                Stay Updated
              </h4>
              <p className="text-stone-300 leading-relaxed">
                Subscribe to our newsletter for the latest coffee updates, exclusive offers, and brewing tips.
              </p>
            </div>
            
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-stone-800 border border-stone-600 rounded-2xl text-white placeholder-stone-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="mt-12 pt-8 border-t border-stone-700 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-stone-400 text-sm">
            Copyright © 2025 CAFÉ AROMA. ALL RIGHTS RESERVED
          </p>
          <motion.div 
            className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
          />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
