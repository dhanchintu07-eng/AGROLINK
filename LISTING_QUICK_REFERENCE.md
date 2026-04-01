# Listing System - Quick Reference Guide

## Fast Import & Usage

```javascript
// Import what you need
import {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
  searchListings,
  getUniqueLocations,
  getUniqueCrops,
  getListingStats
} from '../utils/listingService';
```

## Quick Examples

### Create a Listing
```javascript
const newListing = createListing({
  name: "John Farmer",
  location: "Punjab",
  cropName: "Rice",
  status: "Ready",
  contactNumber: "9876543210"
});
```

### Get All Listings
```javascript
const listings = getAllListings();
```

### Update a Listing
```javascript
const updated = updateListing(listingId, {
  status: "Growing",
  contactNumber: "9999999999"
});
```

### Delete a Listing
```javascript
const success = deleteListing(listingId);
```

### Search Listings
```javascript
// Single filter
const ready = searchListings({ status: 'Ready' });

// Multiple filters
const results = searchListings({
  location: 'Punjab',
  cropName: 'Rice',
  status: 'Ready'
});
```

### Get Unique Values
```javascript
const locations = getUniqueLocations();  // ["Punjab", "Delhi", ...]
const crops = getUniqueCrops();          // ["Rice", "Wheat", ...]
```

### Get Stats
```javascript
const stats = getListingStats();
// { totalListings: 25, readyListings: 15, ... }
```

## Error Handling Template
```javascript
try {
  const listing = createListing(data);
  toast.success('Success!');
} catch (error) {
  console.error(error);
  toast.error(error.message);
}
```

## React Hook Setup
```javascript
const [listings, setListings] = useState([]);

useEffect(() => {
  try {
    const data = getAllListings();
    setListings(data);
  } catch (error) {
    toast.error('Failed to load listings');
  }
}, []);
```

## Data Structure Reference
```javascript
{
  id: "1712000000000",
  name: "Farmer Name",
  location: "City, State",
  cropName: "Crop Name",
  status: "Ready" | "Growing",
  contactNumber: "9876543210",
  createdAt: "2024-04-01T10:00:00.000Z",
  updatedAt: "2024-04-01T10:00:00.000Z"
}
```

## Validation Rules
- ✅ `name` - Required, any string
- ✅ `location` - Required, any string
- ✅ `cropName` - Required, any string
- ✅ `status` - Required, must be "Ready" or "Growing"
- ✅ `contactNumber` - Required, any string format

## Common Patterns

### Display Filtered Listings
```javascript
const [search, setSearch] = useState('');
const [location, setLocation] = useState('');

const filtered = searchListings({
  cropName: search,
  location: location
});
```

### Handle Form Submission
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  try {
    createListing({
      name: formData.name,
      location: formData.location,
      cropName: formData.cropName,
      status: formData.status,
      contactNumber: formData.contactNumber
    });
    resetForm();
  } catch (error) {
    toast.error(error.message);
  }
};
```

### Toggle Status
```javascript
const toggleStatus = (id) => {
  const listing = getListingById(id);
  updateListing(id, {
    status: listing.status === 'Ready' ? 'Growing' : 'Ready'
  });
};
```

## Functions Overview

| Function | Purpose | Returns |
|----------|---------|---------|
| `createListing()` | Add new | Listing object |
| `getAllListings()` | Retrieve all | Array |
| `getListingById()` | Find one | Listing or null |
| `updateListing()` | Modify | Updated listing |
| `deleteListing()` | Remove | Boolean |
| `searchListings()` | Filter | Array |
| `getUniqueLocations()` | Distinct locations | Array |
| `getUniqueCrops()` | Distinct crops | Array |
| `getListingStats()` | Summary data | Object |

## Cheat Sheet

```javascript
// Add
createListing({ name, location, cropName, status, contactNumber })

// Read
getAllListings()
getListingById(id)

// Update
updateListing(id, { ...fields })

// Delete
deleteListing(id)

// Search
searchListings({ location, cropName, status, farmerName })

// Filter
getListingsByStatus(status)
getListingsByLocation(location)
getListingsByCrop(cropName)
getListingsByFarmer(farmerName)

// Info
getUniqueLocations()
getUniqueCrops()
getListingStats()

// Export/Import
exportListingsAsJSON()
importListingsFromJSON(jsonString)
```

## Local Storage Key
```
'farmerListings' → Array of listing objects
```

## File Path
```
src/utils/listingService.js
```

## Status Codes
- `'Ready'` 🌾 - Crop is ready for pickup/sale
- `'Growing'` 🌱 - Crop is still growing

## Browser Compatibility
All modern browsers + IE 11 (with JSON polyfill)

## Next Steps
1. ✅ Service implemented
2. ✅ Components integrated
3. ⏳ Add backend database
4. ⏳ Add authentication
5. ⏳ Add payment gateway
