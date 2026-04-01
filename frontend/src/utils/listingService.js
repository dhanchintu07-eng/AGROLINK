/**
 * Listing Service
 * Manages all CRUD operations for farmer crop listings
 * Uses localStorage for data persistence
 */

const STORAGE_KEY = 'farmerListings';

/**
 * Listing Data Structure:
 * {
 *   id: string (unique identifier - timestamp based),
 *   name: string (farmer/owner name),
 *   location: string (farm location),
 *   cropName: string (name of the crop),
 *   status: string ('Growing' | 'Ready'),
 *   contactNumber: string (phone number),
 *   createdAt: string (ISO timestamp),
 *   updatedAt: string (ISO timestamp)
 * }
 */

// Utility function to validate listing data
const validateListing = (listing) => {
  const required = ['name', 'location', 'cropName', 'status', 'contactNumber'];
  const missing = required.filter((field) => !listing[field]);

  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(', ')}`);
  }

  if (!['Growing', 'Ready'].includes(listing.status)) {
    throw new Error("Status must be either 'Growing' or 'Ready'");
  }

  return true;
};

/**
 * Create a new listing
 * @param {Object} listingData - The listing data to create
 * @returns {Object} The created listing with id and timestamps
 */
export const createListing = (listingData) => {
  try {
    validateListing(listingData);

    const newListing = {
      id: Date.now().toString(),
      ...listingData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const allListings = getAllListings();
    allListings.unshift(newListing); // Add to the beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allListings));

    console.log('Listing created:', newListing);
    return newListing;
  } catch (error) {
    console.error('Error creating listing:', error);
    throw error;
  }
};

/**
 * Get all listings
 * @returns {Array} All listings from localStorage
 */
export const getAllListings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting listings:', error);
    return [];
  }
};

/**
 * Get a single listing by ID
 * @param {string} id - The listing ID
 * @returns {Object|null} The listing if found, null otherwise
 */
export const getListingById = (id) => {
  try {
    const allListings = getAllListings();
    return allListings.find((listing) => listing.id === id) || null;
  } catch (error) {
    console.error('Error getting listing:', error);
    return null;
  }
};

/**
 * Update an existing listing
 * @param {string} id - The listing ID to update
 * @param {Object} updateData - The data to update
 * @returns {Object} The updated listing
 */
export const updateListing = (id, updateData) => {
  try {
    const allListings = getAllListings();
    const index = allListings.findIndex((listing) => listing.id === id);

    if (index === -1) {
      throw new Error(`Listing with id ${id} not found`);
    }

    const existingListing = allListings[index];
    const updatedListing = {
      ...existingListing,
      ...updateData,
      id: existingListing.id, // Preserve original ID
      createdAt: existingListing.createdAt, // Preserve creation date
      updatedAt: new Date().toISOString(), // Update the modification date
    };

    validateListing(updatedListing);

    allListings[index] = updatedListing;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allListings));

    console.log('Listing updated:', updatedListing);
    return updatedListing;
  } catch (error) {
    console.error('Error updating listing:', error);
    throw error;
  }
};

/**
 * Delete a listing by ID
 * @param {string} id - The listing ID to delete
 * @returns {boolean} True if deleted, false if not found
 */
export const deleteListing = (id) => {
  try {
    const allListings = getAllListings();
    const filteredListings = allListings.filter((listing) => listing.id !== id);

    if (filteredListings.length === allListings.length) {
      console.warn(`Listing with id ${id} not found`);
      return false;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredListings));
    console.log('Listing deleted:', id);
    return true;
  } catch (error) {
    console.error('Error deleting listing:', error);
    throw error;
  }
};

/**
 * Delete all listings (for testing/reset)
 * @returns {boolean} True if cleared
 */
export const clearAllListings = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('All listings cleared');
    return true;
  } catch (error) {
    console.error('Error clearing listings:', error);
    return false;
  }
};

/**
 * Get listings filtered by status
 * @param {string} status - 'Growing' or 'Ready'
 * @returns {Array} Filtered listings
 */
export const getListingsByStatus = (status) => {
  try {
    const allListings = getAllListings();
    return allListings.filter((listing) => listing.status === status);
  } catch (error) {
    console.error('Error filtering by status:', error);
    return [];
  }
};

/**
 * Get listings filtered by location
 * @param {string} location - Location to filter by
 * @returns {Array} Filtered listings
 */
export const getListingsByLocation = (location) => {
  try {
    const allListings = getAllListings();
    return allListings.filter(
      (listing) =>
        listing.location.toLowerCase().includes(location.toLowerCase())
    );
  } catch (error) {
    console.error('Error filtering by location:', error);
    return [];
  }
};

/**
 * Get listings filtered by crop name
 * @param {string} cropName - Crop name to filter by
 * @returns {Array} Filtered listings
 */
export const getListingsByCrop = (cropName) => {
  try {
    const allListings = getAllListings();
    return allListings.filter(
      (listing) =>
        listing.cropName.toLowerCase().includes(cropName.toLowerCase())
    );
  } catch (error) {
    console.error('Error filtering by crop:', error);
    return [];
  }
};

/**
 * Get listings filtered by farmer name
 * @param {string} farmerName - Farmer name to filter by
 * @returns {Array} Filtered listings
 */
export const getListingsByFarmer = (farmerName) => {
  try {
    const allListings = getAllListings();
    return allListings.filter(
      (listing) =>
        listing.name.toLowerCase().includes(farmerName.toLowerCase())
    );
  } catch (error) {
    console.error('Error filtering by farmer:', error);
    return [];
  }
};

/**
 * Search listings with multiple filters
 * @param {Object} filters - Object with optional properties: location, cropName, status, farmerName
 * @returns {Array} Listings matching all filters
 */
export const searchListings = (filters = {}) => {
  try {
    let results = getAllListings();

    if (filters.location) {
      results = results.filter((listing) =>
        listing.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.cropName) {
      results = results.filter((listing) =>
        listing.cropName.toLowerCase().includes(filters.cropName.toLowerCase())
      );
    }

    if (filters.status) {
      results = results.filter((listing) => listing.status === filters.status);
    }

    if (filters.farmerName) {
      results = results.filter((listing) =>
        listing.name.toLowerCase().includes(filters.farmerName.toLowerCase())
      );
    }

    return results;
  } catch (error) {
    console.error('Error searching listings:', error);
    return [];
  }
};

/**
 * Get unique locations from all listings
 * @returns {Array} Array of unique locations
 */
export const getUniqueLocations = () => {
  try {
    const allListings = getAllListings();
    return [...new Set(allListings.map((listing) => listing.location))];
  } catch (error) {
    console.error('Error getting unique locations:', error);
    return [];
  }
};

/**
 * Get unique crop names from all listings
 * @returns {Array} Array of unique crop names
 */
export const getUniqueCrops = () => {
  try {
    const allListings = getAllListings();
    return [...new Set(allListings.map((listing) => listing.cropName))];
  } catch (error) {
    console.error('Error getting unique crops:', error);
    return [];
  }
};

/**
 * Get statistics about listings
 * @returns {Object} Statistics object
 */
export const getListingStats = () => {
  try {
    const allListings = getAllListings();
    const readyListings = allListings.filter((l) => l.status === 'Ready').length;
    const growingListings = allListings.filter((l) => l.status === 'Growing').length;
    const uniqueFarmers = new Set(allListings.map((l) => l.name)).size;
    const uniqueLocations = new Set(allListings.map((l) => l.location)).size;

    return {
      totalListings: allListings.length,
      readyListings,
      growingListings,
      uniqueFarmers,
      uniqueLocations,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      totalListings: 0,
      readyListings: 0,
      growingListings: 0,
      uniqueFarmers: 0,
      uniqueLocations: 0,
    };
  }
};

/**
 * Export listings as JSON
 * @returns {string} JSON string of all listings
 */
export const exportListingsAsJSON = () => {
  try {
    const allListings = getAllListings();
    return JSON.stringify(allListings, null, 2);
  } catch (error) {
    console.error('Error exporting listings:', error);
    return null;
  }
};

/**
 * Import listings from JSON
 * @param {string} jsonData - JSON string of listings
 * @returns {boolean} True if import successful
 */
export const importListingsFromJSON = (jsonData) => {
  try {
    const listings = JSON.parse(jsonData);

    if (!Array.isArray(listings)) {
      throw new Error('Import data must be an array of listings');
    }

    listings.forEach((listing) => validateListing(listing));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
    console.log(`Imported ${listings.length} listings`);
    return true;
  } catch (error) {
    console.error('Error importing listings:', error);
    throw error;
  }
};
