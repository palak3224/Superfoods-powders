import React from 'react';
import { motion } from 'framer-motion';
import amlaImg from '../../../assets/amla.png';
import moringaImg from '../../../assets/moringa.png';
import gingerImg from '../../../assets/ginger.png';
import turmericImg from '../../../assets/turmeric.png';

const TopProductsSection = () => {
  const products = [
    {
      id: 1,
      name: 'Turmeric Powder',
      description: 'Natural anti-inflammatory',
      image: turmericImg,
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 2,
      name: 'Ginger Powder',
      description: 'For digestion & immunity',
      image: gingerImg,
      gradient: 'from-orange-500 to-yellow-500'
    },
    {
      id: 3,
      name: 'Moringa Powder',
      description: 'Rich in protein & vitamins',
      image: moringaImg,
      gradient: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      name: 'Amla Powder',
      description: 'Vitamin C powerhouse',
      image: amlaImg,
      gradient: 'from-green-600 to-yellow-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Top <span className="text-green-600">Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-600 via-yellow-500 to-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="group cursor-pointer relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 shadow-lg group-hover:shadow-2xl transition-all duration-500 overflow-visible relative z-10">
                
                {/* Product Image Container */}
                <div className="relative mb-6 h-56 flex items-center justify-center">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-5 group-hover:opacity-15 transition-opacity duration-500 rounded-2xl`}></div>
                  
                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-40 h-40 object-contain transform transition-all duration-700 ease-out group-hover:scale-150 group-hover:-translate-y-8 group-hover:drop-shadow-2xl relative z-20"
                  />
                  
                  {/* Floating shadow effect */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-4 bg-black/10 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Product Info */}
                <div className="text-center transform group-hover:translate-y-2 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Premium glow effect */}
                <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 pointer-events-none`}></div>
                
                {/* Card border glow */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>
              </div>
              
              {/* Extended hover area for smooth experience */}
              <div className="absolute -inset-4 pointer-events-none group-hover:pointer-events-auto"></div>
            </motion.div>
          ))}
        </div>

        {/* Browse All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold px-8 py-4 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
            {/* <span>➡️</span> */}
            Browse All Superfoods
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default TopProductsSection;