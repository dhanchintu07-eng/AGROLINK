import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaSignOutAlt,
  FaBell,
  FaEdit,
  FaTrash,
  FaToggleOn,
  FaToggleOff,
  FaPlus,
} from 'react-icons/fa';
import {
  createListing,
  getAllListings,
  updateListing,
  deleteListing,
} from '../utils/listingService';
// SECURITY: Import validation and sanitization utilities
import {
  validateCropForm,
  sanitizeFormData,
  maskPhoneNumber,
} from '../utils/securityUtils';

export default function FarmerDashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    cropName: '',
    status: 'Growing',
    contactNumber: '',
  });
  // SECURITY: Track validation errors to display to user
  const [formErrors, setFormErrors] = useState({});

  // Load listings from localStorage on mount
  useEffect(() => {
    try {
      const savedListings = getAllListings();
      setListings(savedListings);
    } catch (error) {
      console.error('Error loading listings:', error);
      toast.error('Failed to load listings');
    }
  }, []);
// This is now handled by the service
    // But we can use this for any additional side effects
  // Save listings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('farmerListings', JSON.stringify(listings));
  }, [listings]);

  const resetForm = () => {
    setFormData({
      name: '',
      location: '',
      cropName: '',
      status: 'Growing',
      contactNumber: '',
    });
    setFormErrors({}); // SECURITY: Clear validation errors when resetting form
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // SECURITY: Validate all form fields using comprehensive validation
    // This prevents empty submissions, invalid data, and XSS attacks
    const validation = validateCropForm(formData);
    
    if (!validation.isValid) {
      // Store errors in state so user can see what's wrong with each field
      setFormErrors(validation.errors);
      // Show the first error as a toast notification
      const firstError = Object.values(validation.errors)[0];
      toast.error(firstError || 'Please check all fields');
      console.warn('Form validation errors:', validation.errors); // For debugging
      return;
    }

    // Clear any previous errors if validation passes
    setFormErrors({});

    try {
      // SECURITY: Sanitize all string inputs before storing
      // This removes potentially dangerous characters like <script> tags
      const sanitizedData = sanitizeFormData(
        formData,
        ['name', 'location', 'cropName', 'contactNumber'] // Fields to sanitize
      );

      if (editingId) {
        // Update existing listing using service
        const updated = updateListing(editingId, {
          name: sanitizedData.name,
          location: sanitizedData.location,
          cropName: sanitizedData.cropName,
          status: formData.status, // Status is an enum, already safe
          contactNumber: sanitizedData.contactNumber,
        });
        
        setListings((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        toast.success('Listing updated successfully! ✓');
      } else {
        // Create new listing using service
        const newListing = createListing({
          name: sanitizedData.name,
          location: sanitizedData.location,
          cropName: sanitizedData.cropName,
          status: formData.status,
          contactNumber: sanitizedData.contactNumber,
        });
        
        setListings((prev) => [newListing, ...prev]);
        toast.success('Crop listing added successfully! 🌾');
      }

      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Error saving listing:', error);
      toast.error(error.message || 'Failed to save listing');
    }
  };

  cotry {
      const deleted = deleteListing(id);
      if (deleted) {
        setListings((prev) => prev.filter((item) => item.id !== id));
        toast.success('Listing deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting listing:', error);
      toast.error('Failed to delete listing');
    }
      name: listing.name,
      location: listing.location,
      cropName: listing.cropName,
      status: listing.status,
      contactNumber: listing.contactNumber,
    });
    setEditingId(listing.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
    toast.success('Listing deleted successfully');
  };

  const handleToggleStatus = (id) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Growing' ? 'Ready' : 'Growing' }
          : item
      )
    );
    toast.success('Status updated!');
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
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-green-600">
              🌾 Farm Dashboard
            </h1>
            <span className="text-sm text-gray-600 hidden sm:inline">Welcome, {user?.name || 'Farmer'}!</span>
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
        <motion.div
          className="grid lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          {/* Left Column - Add Crop Form */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
              whileHover={{ boxShadow: '0 20px 40px rgba(34, 197, 94, 0.2)' }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-green-700">
                  {editingId ? '✏️ Edit Crop' : '➕ Add Crop'}
                </h2>
                {showForm && (
                  <motion.button
                    onClick={() => {
                      setShowForm(false);
                      resetForm();
                    }}
                    className="text-gray-500 hover:text-gray-700 text-xl"
                    whileHover={{ scale: 1.2 }}
                  >
                    ✕
                  </motion.button>
                )}
              </div>

            <motion.button
              onClick={() => setShowForm(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary w-full flex items-center justify-center gap-2 mb-4"
            >
              <FaPlus /> Add New Listing
            </motion.button>

              {showForm && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Farm Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Farm/Owner Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className={`form-input ${formErrors.name ? 'border-red-500' : ''}`}
                      required
                    />
                    {/* SECURITY: Show validation error message if any */}
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1">⚠️ {formErrors.name}</p>
                    )}
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="City, State"
                      className={`form-input ${formErrors.location ? 'border-red-500' : ''}`}
                      required
                    />
                    {formErrors.location && (
                      <p className="text-red-500 text-xs mt-1">⚠️ {formErrors.location}</p>
                    )}
                  </div>

                  {/* Crop Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Crop Name
                    </label>
                    <input
                      type="text"
                      name="cropName"
                      value={formData.cropName}
                      onChange={handleInputChange}
                      placeholder="e.g., Rice, Tomato"
                      className={`form-input ${formErrors.cropName ? 'border-red-500' : ''}`}
                      required
                    />
                    {formErrors.cropName && (
                      <p className="text-red-500 text-xs mt-1">⚠️ {formErrors.cropName}</p>
                    )}
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className={`form-select ${formErrors.status ? 'border-red-500' : ''}`}
                      required
                    >
                      <option value="Growing">🌱 Growing</option>
                      <option value="Ready">🌾 Ready</option>
                    </select>
                    {formErrors.status && (
                      <p className="text-red-500 text-xs mt-1">⚠️ {formErrors.status}</p>
                    )}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      placeholder="98XXXXXXXX"
                      className={`form-input ${formErrors.contactNumber ? 'border-red-500' : ''}`}
                      required
                    />
                    {formErrors.contactNumber && (
                      <p className="text-red-500 text-xs mt-1">⚠️ {formErrors.contactNumber}</p>
                    )}
                    <p className="text-gray-500 text-xs mt-1">
                      🔒 Your phone number is validated and securely stored
                    </p>
                  </div>

                  {/* Submit & Cancel */}
                  <div className="flex gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary flex-1"
                    >
                      {editingId ? 'Update' : 'Add Listing'}
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        resetForm();
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>

          {/* Right Column - My Listings */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                My Listings <span className="text-green-600">({listings.length})</span>
              </h2>
            </div>

            {listings.length === 0 ? (
              <motion.div
                className="card p-8 sm:p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No listings yet</h3>
                <p className="text-gray-600 mb-6">
                  Start by adding your first crop listing to the marketplace
                </p>
                <motion.button
                  onClick={() => setShowForm(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <FaPlus /> Add Your First Crop
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              >
                {listings.map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -5, boxShadow: '0 20px 30px rgba(34, 197, 94, 0.15)' }}
                  >
                    <div className="p-6">
                      {/* Header Row */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">
                            {listing.cropName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            By: <span className="font-semibold">{listing.name}</span>
                          </p>
                        </div>
                        <motion.span
                          className={`px-4 py-2 rounded-full text-sm font-bold ${
                            listing.status === 'Ready'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                          whileHover={{ scale: 1.1 }}
                        >
                          {listing.status === 'Ready' ? '🌾' : '🌱'} {listing.status}
                        </motion.span>
                      </div>

                      {/* Details Grid */}
                      <div className="grid sm:grid-cols-2 gap-4 mb-6 py-4 border-t border-b border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
                            Location
                          </p>
                          <p className="text-lg font-semibold text-gray-800">
                            📍 {listing.location}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
                            Contact
                          </p>
                          <p className="text-lg font-semibold text-gray-800">
                            ☎️ {listing.contactNumber}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 flex-wrap">
                        <motion.button
                          onClick={() => handleEdit(listing)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 sm:flex-none bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                        >
                          <FaEdit /> Edit
                        </motion.button>

                        <motion.button
                          onClick={() => handleToggleStatus(listing.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`flex-1 sm:flex-none font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition ${
                            listing.status === 'Ready'
                              ? 'bg-amber-500 hover:bg-amber-600 text-white'
                              : 'bg-green-500 hover:bg-green-600 text-white'
                          }`}
                        >
                          {listing.status === 'Ready' ? (
                            <>
                              <FaToggleOff /> Mark Growing
                            </>
                          ) : (
                            <>
                              <FaToggleOn /> Mark Ready
                            </>
                          )}
                        </motion.button>

                        <motion.button
                          onClick={() => handleDelete(listing.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                        >
                          <FaTrash /> Delete
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
