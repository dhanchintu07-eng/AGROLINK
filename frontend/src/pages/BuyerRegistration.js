import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function BuyerRegistration() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    occupation: '',
    email: '',
    password: '',
    phone: '',
    location: '',
    reason: '',
    otp: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePassword = (password) => {
    return password.length >= 6 && /[A-Z]/.test(password) && /[0-9]/.test(password);
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/send-otp`, {
        phone: formData.phone,
      });

      if (response.data.success) {
        setOtpSent(true);
        toast.success('OTP sent to your phone!');
        // In development, show OTP
        if (process.env.NODE_ENV === 'development') {
          toast((t) => (
            <div>
              <p className="font-bold">Dev OTP: {response.data.otp}</p>
              <button
                onClick={() => toast.dismiss(t.id)}
                className="mt-2 text-sm bg-gray-300 px-2 py-1 rounded"
              >
                Dismiss
              </button>
            </div>
          ), { duration: Infinity });
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!formData.otp.trim()) {
      toast.error('Please enter OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/verify-otp`, {
        phone: formData.phone,
        otp: formData.otp,
      });

      if (response.data.success) {
        toast.success('Phone verified!');
        setCurrentStep(3);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRegistration = async (e) => {
    e.preventDefault();

    if (!validatePassword(formData.password)) {
      toast.error('Password must be 6+ chars with uppercase and numbers');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/register`, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        location: formData.location,
        role: 'buyer',
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        toast.success('Welcome to AgroLink! 🎉');
        navigate('/');
        window.location.reload();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🧑‍💼</div>
          <h1 className="text-3xl font-bold text-blue-700">Buyer Registration</h1>
          <p className="text-gray-600 mt-2">Step {currentStep} of 3</p>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`h-2 flex-1 rounded-full transition-all ${
                step <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Basic Info & Email */}
        {currentStep === 1 && (
          <motion.form
            onSubmit={(e) => {
              e.preventDefault();
              if (formData.name && formData.email && formData.occupation) {
                setCurrentStep(2);
              } else {
                toast.error('Please fill all fields');
              }
            }}
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Occupation
              </label>
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="e.g., Retailer, Restaurant, Trader"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:shadow-lg transition-all"
            >
              Next →
            </motion.button>
          </motion.form>
        )}

        {/* Step 2: Phone Verification */}
        {currentStep === 2 && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={otpSent}
                required
              />
            </div>

            {!otpSent ? (
              <motion.button
                onClick={handleSendOTP}
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:shadow-lg disabled:opacity-50 transition-all"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </motion.button>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter OTP (6 digits)
                  </label>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    placeholder="000000"
                    maxLength="6"
                    className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <motion.button
                  onClick={handleVerifyOTP}
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:shadow-lg disabled:opacity-50 transition-all"
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </motion.button>

                <button
                  onClick={() => {
                    setOtpSent(false);
                    setFormData({ ...formData, otp: '' });
                  }}
                  className="w-full text-blue-600 font-semibold py-2 hover:underline"
                >
                  Resend OTP
                </button>
              </>
            )}

            <hr className="my-4" />
            <button
              onClick={() => setCurrentStep(1)}
              className="text-blue-600 font-semibold hover:underline"
            >
              ← Back
            </button>
          </motion.div>
        )}

        {/* Step 3: Password & Location */}
        {currentStep === 3 && (
          <motion.form
            onSubmit={handleSubmitRegistration}
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password (6+ chars, uppercase, number)
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Strong password"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City or region"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg disabled:opacity-50 transition-all"
            >
              {loading ? 'Creating Account...' : 'Complete Registration 🎉'}
            </motion.button>

            <button
              onClick={() => setCurrentStep(2)}
              className="w-full text-blue-600 font-semibold py-2 hover:underline"
            >
              ← Back
            </button>
          </motion.form>
        )}

        <p className="text-center text-gray-600 text-xs mt-6">
          Your information is encrypted and secure
        </p>
      </motion.div>
    </motion.div>
  );
}
