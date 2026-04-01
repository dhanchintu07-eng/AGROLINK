import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaLeaf, FaSearch, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';

const Homepage = ({ onRoleSelect }) => {
  const navigate = useNavigate();

  const handleFarmerSelect = () => {
    onRoleSelect?.('farmer');
    navigate('/farmer-dashboard');
  };

  const handleBuyerSelect = () => {
    onRoleSelect?.('buyer');
    navigate('/buyer-dashboard');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -10,
      boxShadow: '0 20px 40px rgba(34, 197, 94, 0.2)',
      transition: { duration: 0.3 },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Sample listings data
  const sampleListings = [
    {
      id: 1,
      farmer: 'Rajesh Singh',
      location: 'Punjab, India',
      crop: 'Organic Wheat',
      status: 'Ready',
      image: '🌾',
      price: '₹45/kg',
    },
    {
      id: 2,
      farmer: 'Priya Sharma',
      location: 'Maharashtra, India',
      crop: 'Fresh Tomatoes',
      status: 'Growing',
      image: '🍅',
      price: '₹30/kg',
    },
    {
      id: 3,
      farmer: 'Arjun Patel',
      location: 'Gujarat, India',
      crop: 'Onions',
      status: 'Ready',
      image: '🧅',
      price: '₹25/kg',
    },
    {
      id: 4,
      farmer: 'Maya Desai',
      location: 'Karnataka, India',
      crop: 'Coffee Beans',
      status: 'Growing',
      image: '☕',
      price: '₹450/kg',
    },
    {
      id: 5,
      farmer: 'Vikram Kumar',
      location: 'Haryana, India',
      crop: 'Carrots',
      status: 'Ready',
      image: '🥕',
      price: '₹35/kg',
    },
  ];

  const steps = [
    {
      number: 1,
      title: 'Farmer Lists Crops',
      description: 'Farmers post their fresh produce with details, photos, and availability.',
      icon: FaLeaf,
    },
    {
      number: 2,
      title: 'Buyer Explores Listings',
      description: 'Browse fresh crops from verified farmers with prices and locations.',
      icon: FaSearch,
    },
    {
      number: 3,
      title: 'Direct Contact & Order',
      description: 'Connect directly with farmers to place orders and arrange delivery.',
      icon: FaPhoneAlt,
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
          <motion.button
            onClick={() => window.scrollTo(0, 0)}
            className="text-xl sm:text-2xl font-bold text-green-600 flex items-center gap-2 hover:text-green-700"
            whileHover={{ scale: 1.05 }}
          >
            <FaLeaf /> AgroLink
          </motion.button>
          <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Direct Farm-to-Buyer Marketplace</p>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-28 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Title */}
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
            variants={itemVariants}
          >
            Direct{' '}
            <span className="text-green-600">Farm-to-Buyer</span>{' '}
            Marketplace
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-8 sm:mb-12 max-w-2xl leading-relaxed"
            variants={itemVariants}
          >
            Connect with farmers. Buy fresh crops directly. No middlemen, fair prices.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center mb-12 sm:mb-16"
            variants={itemVariants}
          >
            <motion.button
              onClick={handleFarmerSelect}
              className="btn-primary w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              👨‍🌾 I am a Farmer
            </motion.button>
            <motion.button
              onClick={handleBuyerSelect}
              className="btn-secondary w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🛒 I am a Buyer
            </motion.button>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            className="relative h-48 sm:h-64 lg:h-80 bg-gradient-to-br from-green-100 to-green-50 rounded-xl overflow-hidden border border-green-200"
            variants={itemVariants}
          >
            <div className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl lg:text-7xl">
              🌱
            </div>
            <motion.div
              className="absolute top-6 sm:top-8 right-6 sm:right-8 text-4xl sm:text-5xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity }}
            >
              🌾
            </motion.div>
            <motion.div
              className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 text-4xl sm:text-5xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🥬
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-base sm:text-lg text-gray-600">Simple, transparent, and direct connection</p>
          </motion.div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.number}
                  className="card p-6 sm:p-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                >
                  {/* Step number */}
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold text-lg mb-4">
                    {step.number}
                  </div>

                  <div className="text-3xl mb-4 text-green-600">
                    <IconComponent />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Listings Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">Fresh Listings Today</h2>
            <p className="text-base sm:text-lg text-gray-600">Explore what farmers are offering right now</p>
          </motion.div>

          {/* Listings Grid */}
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
          >
            {sampleListings.map((listing) => (
              <motion.div
                key={listing.id}
                className="card overflow-hidden hover:shadow-lg hover:border-green-400"
                variants={cardVariants}
                whileHover="hover"
              >
                {/* Crop Image */}
                <div className="h-20 bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center text-4xl sm:text-5xl relative">
                  {listing.image}
                  <div
                    className={`absolute top-2 right-2 badge text-xs font-bold text-white ${
                      listing.status === 'Ready'
                        ? 'bg-green-500'
                        : 'bg-amber-500'
                    }`}
                  >
                    {listing.status}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{listing.crop}</h3>
                  <p className="text-xs text-gray-600 mb-2">{listing.farmer}</p>
                  <p className="text-xs text-gray-500 mb-3">📍 {listing.location}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-green-600 text-sm">{listing.price}</span>
                    <span className="text-green-500">✓</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 to-green-700">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">Ready to Get Started?</h2>
          <p className="text-base sm:text-lg text-green-100 mb-8 sm:mb-12 max-w-2xl mx-auto">
            Join thousands of farmers and buyers connecting directly on AgroLink.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <motion.button
              onClick={handleFarmerSelect}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-green-600 font-bold rounded-lg hover:bg-green-50 transition-all shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🌾 Start Selling
            </motion.button>
            <motion.button
              onClick={handleBuyerSelect}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🛒 Start Buying
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p className="mb-2">© 2024 AgroLink. Connecting farms directly with buyers.</p>
          <p>Fresh produce, fair prices, direct relationships.</p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
