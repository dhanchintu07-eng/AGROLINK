import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function RoleSelection({ onRoleSelect }) {
  const navigate = useNavigate();

  const handleFarmerSelect = () => {
    onRoleSelect?.('farmer');
    navigate('/farmer-dashboard');
  };

  const handleBuyerSelect = () => {
    onRoleSelect?.('buyer');
    navigate('/buyer-dashboard');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -8,
      shadow: '0 20px 40px rgba(22, 163, 74, 0.15)',
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4 sm:px-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full max-w-5xl">
        {/* Header */}
        <motion.div
          variants={cardVariants}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
            Welcome to AgroLink 🌾
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Choose your role to get started
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
          variants={containerVariants}
        >
          {/* Farmer Card */}
          <motion.button
            variants={cardVariants}
            whileHover="hover"
            onClick={handleFarmerSelect}
            className="card card-lg text-left p-6 sm:p-8 lg:p-10 hover:shadow-xl"
          >
            <div className="text-6xl sm:text-7xl mb-6">👨‍🌾</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-3 sm:mb-4">
              I am a Farmer
            </h2>
            <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed">
              Showcase your crops and connect directly with buyers. Simple registration, maximum reach.
            </p>
            <div className="space-y-3 text-sm sm:text-base">
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Easy registration and setup</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>List multiple crop varieties</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Get direct buyer inquiries</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Build your farm reputation</span>
              </div>
            </div>
          </motion.button>

          {/* Buyer Card */}
          <motion.button
            variants={cardVariants}
            whileHover="hover"
            onClick={handleBuyerSelect}
            className="card card-lg text-left p-6 sm:p-8 lg:p-10 hover:shadow-xl"
          >
            <div className="text-6xl sm:text-7xl mb-6">🛒</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-3 sm:mb-4">
              I am a Buyer
            </h2>
            <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed">
              Discover fresh produce directly from farmers with verified quality and transparent pricing.
            </p>
            <div className="space-y-3 text-sm sm:text-base">
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Browse verified farmer listings</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Filter by location and crop type</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Direct contact with farmers</span>
              </div>
              <div className="flex items-center gap-3 text-green-700 font-medium">
                <span className="text-xl">✓</span>
                <span>Best prices, farm-fresh quality</span>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          variants={cardVariants}
          className="text-center mt-12 sm:mt-16 text-gray-600 text-sm sm:text-base"
        >
          <p>
            Both roles get access to our secure marketplace, real-time notifications, and direct farmer-buyer connection.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
