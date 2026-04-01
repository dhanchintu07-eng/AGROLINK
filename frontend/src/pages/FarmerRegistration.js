import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function FarmerRegistration() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    phone: '',
    cropName: '',
    cropStage: 'growing',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/auth/register`,
        {
          ...formData,
          role: 'farmer',
          password: 'farmer123', // Default password for farmers (can be changed later)
        }
      );

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        toast.success('Welcome to AgroLink! 🌾');
        navigate('/');
        window.location.reload();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">👨‍🌾</div>
          <h1 className="text-3xl font-bold text-green-700">Farmer Registration</h1>
          <p className="text-gray-600 mt-2">Quick & Easy Setup</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <motion.input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location / Village
            </label>
            <motion.input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Your location"
              className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>
            <motion.input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit phone"
              className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          {/* Crop Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Main Crop 🌾 (Optional)
            </label>
            <motion.input
              type="text"
              name="cropName"
              value={formData.cropName}
              onChange={handleChange}
              placeholder="e.g., Rice, Wheat"
              className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              whileFocus={{ scale: 1.02 }}
            />
          </div>

          {/* Crop Stage */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Current Stage
            </label>
            <select
              name="cropStage"
              value={formData.cropStage}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="growing">Growing 🌱</option>
              <option value="ready">Ready for Harvest 🌾</option>
            </select>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Farm Account 🚀'}
          </motion.button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          All information is secure and verified
        </p>
      </motion.div>
    </motion.div>
  );
}
