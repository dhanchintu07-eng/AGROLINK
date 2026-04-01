import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSeedling, FaTractor, FaUser } from 'react-icons/fa';

export default function IntroScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = 'linear-gradient(135deg, #90EE90 0%, #FFE4B5 100%)';
    return () => {
      document.body.style.background = 'white';
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="text-center max-w-2xl">
        {/* Header */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-center gap-4 mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <FaSeedling className="text-6xl text-green-700" />
            </motion.div>
          </div>
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            🌾 AgroLink 🌾
          </h1>
          <p className="text-2xl text-green-700 font-semibold mb-6">
            Connecting Farmers Directly to Buyers
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-700 mb-8 leading-relaxed"
        >
          A transparent, secure marketplace where farmers showcase their harvest and buyers
          discover fresh, authentic produce directly from the source.
        </motion.p>

        {/* Features Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          <div className="bg-white bg-opacity-80 p-4 rounded-lg shadow-lg">
            <div className="text-4xl mb-2">🌾</div>
            <p className="text-sm font-semibold text-gray-700">Fresh Produce</p>
          </div>
          <div className="bg-white bg-opacity-80 p-4 rounded-lg shadow-lg">
            <div className="text-4xl mb-2">📱</div>
            <p className="text-sm font-semibold text-gray-700">Easy Connection</p>
          </div>
          <div className="bg-white bg-opacity-80 p-4 rounded-lg shadow-lg">
            <div className="text-4xl mb-2">🔒</div>
            <p className="text-sm font-semibold text-gray-700">Secure & Verified</p>
          </div>
        </motion.div>

        {/* Illustration */}
        <motion.div
          variants={itemVariants}
          className="mb-12 flex justify-center gap-8"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl"
          >
            👨‍🌾
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="text-6xl"
          >
            🤝
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="text-6xl"
          >
            🧑‍💼
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/role-selection')}
          className="bg-gradient-to-r from-green-600 to-green-700 text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Get Started 🚀
        </motion.button>

        {/* Footer */}
        <motion.p
          variants={itemVariants}
          className="text-sm text-gray-700 mt-8"
        >
          Join thousands of farmers and buyers transforming agricultural commerce
        </motion.p>
      </div>
    </motion.div>
  );
}
