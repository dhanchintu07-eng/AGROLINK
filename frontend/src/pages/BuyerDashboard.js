import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaSignOutAlt,
  FaBell,
  FaSearch,
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaLeaf,
} from 'react-icons/fa';
import {
  getAllListings,
  getUniqueLocations,
  getUniqueCrops,
  searchListings,
} from '../utils/listingService';

export default function BuyerDashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [locations, setLocations] = useState([]);
  const [crops, setCrops] = useState([]);

  // Load listings from localStorage on mount
  useEffect(() => {
    try {
      const savedListings = getAllListings();
      setListings(savedListings);

      // Extract unique locations and crops
      const uniqueLocations = getUniqueLocations();
      const uniqueCrops = getUniqueCrops();
      setLocations(uniqueLocations);
      setCrops(uniqueCrops);
    } catch (error) {
      console.error('Error loading listings:', error);
      toast.error('Failed to load listings');
    }
  }, []);

  //try {
      const filtered = searchListings({
        cropName: searchTerm,
        location: selectedLocation,
        status: selectedStatus,
      });
      setFilteredListings(filtered);
    } catch (error) {
      console.error('Error filtering listings:', error);
      toast.error('Failed to filter listings');
    }

    setFilteredListings(result);
  }, [listings, searchTerm, selectedLocation, selectedStatus]);

  const handleCall = (phoneNumber) => {
    toast.success(`Calling ${phoneNumber}... (Mock action)`);
    // In a real app: window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = (phoneNumber) => {
    const message = 'Hi, I am interested in your crop listing. Please send me more details.';
    toast.success(`Opening WhatsApp for ${phoneNumber}... (Mock action)`);
    // In a real app: window.location.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -8,
      boxShadow: '0 20px 40px rgba(34, 197, 94, 0.15)',
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
            <h1 className="text-2xl sm:text-3xl font-bold text-green-600">
              🛒 Crop Marketplace
            </h1>
            <span className="text-sm text-gray-600 hidden sm:inline">Welcome, {user?.name || 'Buyer'}!</span>
          </motion.div>

          <div className="flex gap-3 sm:gap-4 items-center">
            <motion.button
              className="relative text-2xl text-gray-600 hover:text-green-600 transition"
              whileHover={{ scale: 1.1 }}
            >
              <FaBell />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                2
              </span>
            </motion.button>

            <motion.button
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold flex gap-2 items-center transition"
            >
              <FaSignOutAlt /> Logout
            </motion.button>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Section */}
        <motion.div
          className="card p-6 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FaSearch /> Discover Crops
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Search Crops or Farmers
              </label>
              <div className="relative">
                <FaSearch className="absolute left-4 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search crop or farmer name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>

            {/* Crop Type Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Crop Type
              </label>
              <select
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-select"
              >
                <option value="">All Crops</option>
                {crops.map((crop) => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="form-select"
              >
                <option value="">All Locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="form-select"
              >
                <option value="">All Status</option>
                <option value="Ready">🌾 Ready</option>
                <option value="Growing">🌱 Growing</option>
              </select>
            </div>
          </div>

          {/* Results Counter */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Found <span className="font-bold text-green-600">{filteredListings.length}</span> crops
              {selectedLocation && ` in ${selectedLocation}`}
            </p>
            {(searchTerm || selectedLocation || selectedStatus) && (
              <motion.button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedLocation('');
                  setSelectedStatus('');
                }}
                whileHover={{ scale: 1.05 }}
                className="text-sm text-green-600 hover:text-green-700 font-semibold"
              >
                Clear Filters
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Crops Feed */}
        {filteredListings.length === 0 ? (
          <motion.div
            className="card p-8 sm:p-12 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No crops found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or check back later for new listings
            </p>
            <motion.button
              onClick={() => {
                setSearchTerm('');
                setSelectedLocation('');
                setSelectedStatus('');
              }}
              whileHover={{ scale: 1.05 }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg inline-block"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence>
              {filteredListings.map((listing, index) => (
                <motion.div
                  key={listing.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                  variants={cardVariants}
                  whileHover="hover"
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {/* Card Header - Crop Image Area */}
                  <div className="h-40 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center text-6xl relative">
                    🌱
                    <motion.div
                      className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white ${
                        listing.status === 'Ready'
                          ? 'bg-green-500'
                          : 'bg-amber-500'
                      }`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {listing.status === 'Ready' ? '🌾' : '🌱'} {listing.status}
                    </motion.div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    {/* Crop Name */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {listing.cropName}
                    </h3>

                    {/* Farmer Name */}
                    <p className="text-sm text-gray-600 mb-4 font-semibold">
                      👨‍🌾 {listing.name}
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-4 text-gray-700">
                      <FaMapMarkerAlt className="text-green-600" />
                      <span className="font-semibold">{listing.location}</span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-5 py-3 border-t border-b border-gray-200">
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Farmer</p>
                        <p className="text-sm font-bold text-gray-800">{listing.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
                        <p className="text-sm font-bold">
                          {listing.status === 'Ready' ? '✅ Ready' : '⏳ Growing'}
                        </p>
                      </div>
                    </div>

                    {/* Contact Actions */}
                    <div className="flex gap-3">
                      <motion.button
                        onClick={() => handleCall(listing.contactNumber)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition"
                        title={`Call ${listing.contactNumber}`}
                      >
                        <FaPhone className="text-sm" /> Call
                      </motion.button>

                      <motion.button
                        onClick={() => handleWhatsApp(listing.contactNumber)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition"
                        title={`WhatsApp ${listing.contactNumber}`}
                      >
                        <FaWhatsapp className="text-sm" /> WhatsApp
                      </motion.button>
                    </div>

                    {/* Contact Number Display */}
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-600 text-center">
                        ☎️ {listing.contactNumber}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Info Footer */}
        {filteredListings.length > 0 && (
          <motion.div
            className="text-center mt-12 text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm">
              💡 Tip: You can contact farmers directly via call or WhatsApp to discuss pricing and
              delivery details.
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
