import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import { FaStar, FaPhone, FaArrowLeft } from 'react-icons/fa';

export default function FarmerProfile({ user, onLogout }) {
  const { farmerId } = useParams();
  const navigate = useNavigate();
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchFarmerProfile();
  }, [farmerId]);

  const fetchFarmerProfile = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/farmer/profile/${farmerId}`
      );

      if (response.data.success) {
        setFarmer(response.data.farmerProfile);
      }
    } catch (error) {
      toast.error('Failed to load farmer profile');
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async () => {
    try {
      const endpoint = isFollowing ? 'unfollow' : 'follow';
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/farmer/${farmerId}/${endpoint}`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      if (response.data.success) {
        setIsFollowing(!isFollowing);
        toast.success(isFollowing ? 'Unfollowed' : 'Followed!');
      }
    } catch (error) {
      toast.error('Failed to update follow status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading farmer profile...</p>
        </div>
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-gray-600 text-lg">Farmer not found</p>
          <motion.button
            onClick={() => navigate('/feed')}
            whileHover={{ scale: 1.05 }}
            className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Back to Feed
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/feed')}
            whileHover={{ scale: 1.1 }}
            className="text-2xl text-green-600 hover:text-green-800"
          >
            <FaArrowLeft />
          </motion.button>
          <h1 className="text-3xl font-bold text-green-700">Farmer Profile</h1>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Profile Header */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            {/* Avatar & Info */}
            <div className="md:col-span-2">
              <div className="flex items-start gap-6">
                <div className="text-9xl">👨‍🌾</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {farmer.userId?.name}
                  </h2>
                  <p className="text-gray-600 mb-4">
                    📍 {farmer.userId?.location}
                  </p>
                  <p className="text-gray-700 mb-6">
                    {farmer.farmImages?.length || 0} photos • {farmer.totalPosts || 0}{' '}
                    listings
                  </p>

                  <div className="flex gap-4 flex-wrap">
                    <motion.button
                      onClick={handleFollowToggle}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                        isFollowing
                          ? 'bg-gray-400 text-white hover:bg-gray-500'
                          : 'bg-green-600 text-white hover:bg-green-700'
                      }`}
                    >
                      {isFollowing ? '✓ Following' : '+ Follow'}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2"
                    >
                      <FaPhone /> Contact
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Card */}
            <motion.div
              className="bg-yellow-50 rounded-xl p-6 border border-yellow-200"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-yellow-600 mb-2">
                  {farmer.rating?.average?.toFixed(1) || '0'}
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`text-xl ${
                        star <= farmer.rating?.average
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm">
                  {farmer.rating?.count || 0} reviews
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Crop Info */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">🌾 Current Crops</h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 p-6 rounded-xl">
              <h4 className="text-xl font-bold text-gray-800 mb-2">
                {farmer.cropName}
              </h4>
              <div className="space-y-2 text-gray-700">
                <p>
                  <span className="font-semibold">Type:</span> {farmer.cropType}
                </p>
                <p>
                  <span className="font-semibold">Price:</span> ₹
                  {farmer.pricePerKg}/kg
                </p>
                <p>
                  <span className="font-semibold">Growth Stage:</span>{' '}
                  {farmer.growthStage === 'ready' ? '🌾 Ready' : '🌱 Growing'}
                </p>
                <p>
                  <span className="font-semibold">Farm Size:</span>{' '}
                  {farmer.farmSize || 'Not specified'} acres
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                📋 Farm Details
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <span className="font-semibold">Total Posts:</span>{' '}
                  {farmer.totalPosts || 0}
                </li>
                <li>
                  <span className="font-semibold">Followers:</span>{' '}
                  {farmer.followers?.length || 0}
                </li>
                <li>
                  <span className="font-semibold">Contact:</span>{' '}
                  {farmer.userId?.phone}
                </li>
                <li>
                  <span className="font-semibold">Location:</span>{' '}
                  {farmer.userId?.location}
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Farm Images */}
        {farmer.farmImages?.length > 0 && (
          <motion.div
            className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">📸 Farm Gallery</h3>

            <div className="grid md:grid-cols-3 gap-4">
              {farmer.farmImages.map((image, idx) => (
                <motion.img
                  key={idx}
                  src={
                    image.url ||
                    'https://via.placeholder.com/300x300?text=Farm+Photo'
                  }
                  alt={`Farm ${idx + 1}`}
                  className="rounded-lg shadow-md w-full h-64 object-cover hover:shadow-lg transition-shadow"
                  whileHover={{ scale: 1.05 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={() => navigate('/feed')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-600 to-green-700 text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Browse More Crops 🌾
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
