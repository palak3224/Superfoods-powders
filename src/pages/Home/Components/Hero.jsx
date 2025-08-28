import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import amlaImg from '../../../assets/amla.png';
import moringaImg from '../../../assets/moringa.png';
import gingerImg from '../../../assets/ginger.png';
import turmericImg from '../../../assets/turmeric.png';

const SuperfoodHero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  const productImages = [
    amlaImg,
    moringaImg,
    gingerImg,
    turmericImg
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsRotating(true);
      
      // After rotation starts (300ms), change the image
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
        setIsRotating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-yellow-400 flex items-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-orange-300 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-yellow-200 rounded-full blur-lg"></div>
      </div>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <motion.div
                className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white font-medium text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <span className="mr-2">🌟</span>
                Premium Superfood Collection
              </motion.div>

              <motion.h1 
                className="text-5xl lg:text-7xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Power-Packed{' '}
                <span className="text-yellow-300 drop-shadow-lg">Superfoods</span>{' '}
                <br />
                in Every Scoop
              </motion.h1>
              
              <motion.p 
                className="text-xl text-white/90 max-w-2xl leading-relaxed font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Experience the concentrated power of <strong>Turmeric, Ginger, Moringa, and Amla</strong> – nature's most potent superfoods delivering unmatched nutrition for immunity, energy, and total wellness.
              </motion.p>
            </div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-4 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3 text-lg">
                <span>🛒</span>
                Shop Superfood Powders
              </button>
              
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3 text-lg border-2 border-white/20">
                <span>📦</span>
                Bulk Export Orders
              </button>
            </motion.div>

            {/* Features */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-yellow-300 text-xl">🌿</span>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">100% Natural</h3>
                  <p className="text-sm text-white/80">Pure & Organic</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-yellow-300 text-xl">⚡</span>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">High Potency</h3>
                  <p className="text-sm text-white/80">Maximum Benefits</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-yellow-300 text-xl">🏆</span>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Lab Tested</h3>
                  <p className="text-sm text-white/80">Quality Assured</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Animated Product Images */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute -inset-12 bg-gradient-to-r from-green-200/30 to-yellow-200/30 rounded-3xl opacity-60 blur-3xl"></div>
              <div className="absolute -inset-6 bg-gradient-to-br from-green-100/20 to-orange-100/20 rounded-2xl backdrop-blur-sm"></div>
              
              {/* Main image container */}
              <motion.div 
                className="relative w-96 h-96 lg:w-[500px] lg:h-[500px]"
                animate={{ 
                  rotateY: isRotating ? 180 : 0,
                }}
                transition={{ 
                  duration: 0.6,
                  ease: "easeInOut"
                }}
              >
                <img 
                  src={productImages[currentImageIndex]}
                  alt={`Superfood Product ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
                />

                {/* Floating elements */}
                <motion.div 
                  className="absolute -top-6 -right-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl backdrop-blur-sm"
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 3, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="text-sm font-semibold">Premium Quality</div>
                  <div className="text-xs opacity-90">Certified Organic</div>
                </motion.div>

                <motion.div 
                  className="absolute -bottom-6 -left-6 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl backdrop-blur-sm"
                  animate={{ 
                    y: [0, 15, 0],
                    rotate: [0, -3, 0]
                  }}
                  transition={{ 
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <div className="text-sm font-semibold">100% Natural</div>
                  <div className="text-xs opacity-90">Lab Tested</div>
                </motion.div>
              </motion.div>

              {/* Product indicators */}
              <div className="flex justify-center mt-12 space-x-3">
                {productImages.map((_, index) => (
                  <button
                    key={index}
                    className={`w-4 h-4 rounded-full transition-all duration-300 shadow-lg ${
                      index === currentImageIndex 
                        ? 'bg-gradient-to-r from-green-600 to-green-700 scale-125 shadow-green-300' 
                        : 'bg-gray-300 hover:bg-green-400 hover:shadow-md'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SuperfoodHero;