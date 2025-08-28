import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Award, Leaf } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      id: 1,
      title: 'Boosts Immunity & Energy',
      description: 'Naturally enhance your body\'s defense system and increase vitality with our nutrient-dense superfood powders.',
      icon: Zap,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50',
      position: 'top-left'
    },
    {
      id: 2,
      title: '100% Natural & Safe',
      description: 'Pure, organic ingredients with no artificial additives, preservatives, or harmful chemicals. Just nature\'s goodness.',
      icon: Leaf,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50',
      position: 'top-right'
    },
    {
      id: 3,
      title: 'Shelf-Stable, Export Quality',
      description: 'Premium processing ensures long-lasting freshness and meets international quality standards for global distribution.',
      icon: Award,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      position: 'bottom-left'
    },
    {
      id: 4,
      title: 'Used in Herbal & Nutraceutical Industry',
      description: 'Trusted by professionals worldwide for manufacturing high-quality herbal medicines and nutritional supplements.',
      icon: Shield,
      gradient: 'from-purple-500 to-indigo-500',
      bgGradient: 'from-purple-50 to-indigo-50',
      position: 'bottom-right'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Our <span className="text-green-600">Superfoods</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover the premium quality and exceptional benefits that make our superfood powders 
            the preferred choice for health enthusiasts and industry professionals worldwide.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-600 via-yellow-500 to-orange-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Benefits Grid with Cross Division */}
        <motion.div
          className="relative max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Cross Lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Horizontal line */}
            {/* <div className="absolute w-full h-1 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-full opacity-20"></div> */}
            {/* Vertical line */}
            {/* <div className="absolute h-full w-1 bg-gradient-to-b from-green-400 via-green-500 to-green-600 rounded-full opacity-20"></div> */}
            {/* Center circle */}
            {/* <div className="absolute w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-lg z-10 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div> */}
            {/* </div> */}
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={benefit.id}
                  variants={itemVariants}
                  className="group relative"
                >
                  <div className={`
                    relative p-6 md:p-8 rounded-3xl 
                    bg-gradient-to-br ${benefit.bgGradient} 
                    border border-white/50 shadow-lg hover:shadow-2xl 
                    transition-all duration-500 
                    hover:-translate-y-2 
                    ${benefit.position === 'top-left' ? 'lg:pr-12 lg:pb-12' : ''}
                    ${benefit.position === 'top-right' ? 'lg:pl-12 lg:pb-12' : ''}
                    ${benefit.position === 'bottom-left' ? 'lg:pr-12 lg:pt-12' : ''}
                    ${benefit.position === 'bottom-right' ? 'lg:pl-12 lg:pt-12' : ''}
                  `}>
                    
                    {/* Icon */}
                    <div className={`
                      inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16
                      bg-gradient-to-br ${benefit.gradient} 
                      rounded-2xl mb-4 shadow-lg
                      group-hover:scale-110 transition-transform duration-300
                    `}>
                      <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                      {benefit.description}
                    </p>

                    {/* Decorative gradient overlay */}
                    <div className={`
                      absolute inset-0 rounded-3xl 
                      bg-gradient-to-br ${benefit.gradient} 
                      opacity-0 group-hover:opacity-5 
                      transition-opacity duration-500 pointer-events-none
                    `}></div>
                    
                    {/* Border glow effect */}
                    <div className={`
                      absolute -inset-0.5 rounded-3xl 
                      bg-gradient-to-br ${benefit.gradient} 
                      opacity-0 group-hover:opacity-20 
                      transition-opacity duration-500 pointer-events-none
                      -z-10 blur-sm
                    `}></div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-12 lg:mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              <div className="text-center sm:text-left">
                <p className="text-gray-900 font-semibold text-lg mb-1">
                  Ready to Experience Premium Quality?
                </p>
                <p className="text-gray-600 text-sm">
                  Join thousands of satisfied customers worldwide
                </p>
              </div>
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold px-6 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap">
                Shop Now
                <Zap className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;