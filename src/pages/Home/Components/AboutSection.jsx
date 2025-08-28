import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Section Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-green-600">Superfoods</span>
            </h2>
            
            <div className="w-24 h-1 bg-gradient-to-r from-green-600 via-yellow-500 to-orange-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-2xl lg:text-3xl font-medium text-gray-700 leading-relaxed">
              Superfoods are nature's medicine — powerful in nutrients, antioxidants, and health benefits.
            </p>
            
            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Our powders make it easy to add them to your daily routine: teas, smoothies, capsules, or health products.
            </p>
          </motion.div>

          {/* Visual Elements */}
          <motion.div
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-green-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🫖</span>
              </div>
              <p className="text-gray-700 font-semibold">Teas</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🥤</span>
              </div>
              <p className="text-gray-700 font-semibold">Smoothies</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">💊</span>
              </div>
              <p className="text-gray-700 font-semibold">Capsules</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-yellow-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🏥</span>
              </div>
              <p className="text-gray-700 font-semibold">Health Products</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;