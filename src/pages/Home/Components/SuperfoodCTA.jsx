import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Globe, Star, Shield, Award } from 'lucide-react';

const SuperfoodCTA = () => {
  return (
    <div className="py-16 px-4" style={{background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.1), rgba(253, 197, 0, 0.1), rgba(255, 111, 60, 0.1))'}}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-2xl mx-auto"
      >
        {/* Background blur elements */}
        <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full blur-xl" style={{backgroundColor: 'rgba(40, 167, 69, 0.1)'}}></div>
        <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full blur-2xl" style={{backgroundColor: 'rgba(253, 197, 0, 0.1)'}}></div>
        
        {/* Main glassmorphism container */}
        <div className="relative backdrop-blur-xl bg-white/60 border border-white/40 rounded-3xl p-6 shadow-2xl" style={{boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)'}}>
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 rounded-3xl" style={{background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.4))'}}></div>
          
          {/* Content */}
          <div className="relative z-10">
            {/* Header with floating badge */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-white/60 rounded-full px-4 py-2 mb-4 shadow-lg"
              >
                <Star className="w-4 h-4 fill-current" style={{color: '#FDC500'}} />
                <span className="text-sm font-medium" style={{color: '#333'}}>Premium Quality Superfoods</span>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-2xl md:text-3xl font-bold mb-2 leading-tight"
                style={{color: '#2c3e50'}}
              >
                Ready to Experience
                <span className="block text-transparent" style={{backgroundImage: 'linear-gradient(to right, #28A745, #FDC500)', WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>
                  Premium Quality?
                </span>
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-base"
                style={{color: '#666'}}
              >
                Join thousands of satisfied customers worldwide
              </motion.p>
            </div>

            {/* Enhanced CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center justify-center gap-3 text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-300 shadow-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #28A745, #2EBF4F)',
                  boxShadow: '0 10px 30px rgba(40, 167, 69, 0.3)'
                }}
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <ShoppingBag size={20} className="relative z-10" />
                <span className="relative z-10">Shop Superfood Powders</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center justify-center gap-3 text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-300 shadow-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #FF6F3C, #FF8A5B)',
                  boxShadow: '0 10px 30px rgba(255, 111, 60, 0.3)'
                }}
              >
                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <Globe size={20} className="relative z-10" />
                <span className="relative z-10">Connect for Bulk Supply</span>
              </motion.button>
            </motion.div>

            {/* Enhanced trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="relative"
            >
              {/* Separator line with subtle gradient */}
              <div className="w-full h-px mb-4" style={{background: 'linear-gradient(to right, transparent, rgba(0,0,0,0.1), transparent)'}}></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex flex-col items-center gap-2 p-4 backdrop-blur-sm bg-white/50 border border-white/30 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full shadow-lg" style={{background: 'linear-gradient(135deg, #28A745, #2EBF4F)'}}>
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-sm" style={{color: '#2c3e50'}}>100% Natural</span>
                  <span className="text-xs text-center" style={{color: '#666'}}>Certified organic</span>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex flex-col items-center gap-2 p-4 backdrop-blur-sm bg-white/50 border border-white/30 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full shadow-lg" style={{background: 'linear-gradient(135deg, #FDC500, #FFD700)'}}>
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-sm" style={{color: '#2c3e50'}}>Lab Tested</span>
                  <span className="text-xs text-center" style={{color: '#666'}}>Third-party verified</span>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex flex-col items-center gap-3 p-6 backdrop-blur-sm bg-white/50 border border-white/30 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg" style={{background: 'linear-gradient(135deg, #FF6F3C, #FF8A5B)'}}>
                    <Star className="w-6 h-6 text-white fill-current" />
                  </div>
                  <span className="font-semibold" style={{color: '#2c3e50'}}>Export Quality</span>
                  <span className="text-xs text-center" style={{color: '#666'}}>International standards</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Floating particles animation */}
            <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full animate-ping" style={{backgroundColor: 'rgba(253, 197, 0, 0.4)'}}></div>
            <div className="absolute top-1/3 right-1/4 w-1 h-1 rounded-full animate-pulse" style={{backgroundColor: 'rgba(40, 167, 69, 0.3)'}}></div>
            <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 rounded-full animate-bounce" style={{backgroundColor: 'rgba(255, 111, 60, 0.3)'}}></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SuperfoodCTA;