# AgroLink Listing System Documentation

## Overview

The AgroLink Listing System provides a complete CRUD (Create, Read, Update, Delete) solution for managing farmer crop listings. It uses browser localStorage for data persistence, ensuring that all listings remain available even after page refresh.

## Data Structure

Each listing follows this standardized structure:

```json
{
  "id": "1712000000000",
  "name": "Rajesh Singh",
  "location": "Punjab, India",
  "cropName": "Organic Wheat",
  "status": "Ready",
  "contactNumber": "9876543210",
  "createdAt": "2024-04-01T10:00:00.000Z",
  "updatedAt": "2024-04-01T10:00:00.000Z"
}
```

### Field Descriptions

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `id` | String | Unique identifier (timestamp-based) | Auto-generated |
| `name` | String | Farmer or owner name | ✅ Yes |
| `location` | String | Farm location (city, state, etc.) | ✅ Yes |
| `cropName` | String | Name of the crop being sold | ✅ Yes |
| `status` | String | Crop status: `"Growing"` or `"Ready"` | ✅ Yes |
| `contactNumber` | String | Farmer's phone number | ✅ Yes |
| `createdAt` | String | ISO timestamp of creation | Auto-generated |
| `updatedAt` | String | ISO timestamp of last update | Auto-generated |

## Storage Details

- **Storage Type**: Browser localStorage
- **Storage Key**: `farmerListings`
- **Format**: JSON array of listing objects
- **Capacity**: ~5-10MB (browser dependent)
- **Persistence**: Survives page refresh, browser restart (until cache is cleared)

## API Reference

### Core CRUD Operations

#### `createListing(listingData)`
Creates a new crop listing.

**Parameters:**
```javascript
{
  name: "John Farmer",
  location: "Delhi, India",
  cropName: "Tomatoes",
  status: "Ready",
  contactNumber: "9876543210"
}
```

**Returns:** Created listing object with `id`, `createdAt`, and `updatedAt`

**Example:**
```javascript
import { createListing } from '../utils/listingService';

const newListing = createListing({
  name: "Rajesh Singh",
  location: "Punjab",
  cropName: "Rice",
  status: "Ready",
  contactNumber: "9876543210"
});
```

---

#### `getAllListings()`
Retrieves all listings from storage.

**Returns:** Array of all listing objects

**Example:**
```javascript
import { getAllListings } from '../utils/listingService';

const allListings = getAllListings();
console.log(`Total listings: ${allListings.length}`);
```

---

#### `getListingById(id)`
Retrieves a single listing by ID.

**Parameters:**
- `id` (String): The listing ID

**Returns:** Listing object or `null` if not found

**Example:**
```javascript
import { getListingById } from '../utils/listingService';

const listing = getListingById('1712000000000');
if (listing) {
  console.log(`Found: ${listing.cropName}`);
}
```

---

#### `updateListing(id, updateData)`
Updates an existing listing.

**Parameters:**
- `id` (String): The listing ID to update
- `updateData` (Object): Fields to update (partial or full)

**Returns:** Updated listing object

**Example:**
```javascript
import { updateListing } from '../utils/listingService';

const updated = updateListing('1712000000000', {
  status: "Growing",
  contactNumber: "9999999999"
});
```

---

#### `deleteListing(id)`
Deletes a listing by ID.

**Parameters:**
- `id` (String): The listing ID to delete

**Returns:** `true` if deleted, `false` if not found

**Example:**
```javascript
import { deleteListing } from '../utils/listingService';

const deleted = deleteListing('1712000000000');
if (deleted) {
  console.log('Listing removed');
}
```

---

#### `clearAllListings()`
Deletes all listings (use with caution!).

**Returns:** `true` if successful

**Example:**
```javascript
import { clearAllListings } from '../utils/listingService';

clearAllListings();
```

### Search & Filter Operations

#### `searchListings(filters)`
Searches listings with multiple filter criteria.

**Parameters:**
```javascript
{
  location: "Punjab",        // Optional: filter by location
  cropName: "Rice",          // Optional: filter by crop
  status: "Ready",           // Optional: filter by status
  farmerName: "Rajesh"       // Optional: filter by farmer name
}
```

**Returns:** Array of matching listings

**Example:**
```javascript
import { searchListings } from '../utils/listingService';

const readyListings = searchListings({ status: 'Ready' });
const punjabRice = searchListings({ 
  location: 'Punjab', 
  cropName: 'Rice' 
});
```

---

#### `getListingsByStatus(status)`
Filters listings by status.

**Parameters:**
- `status` (String): `"Ready"` or `"Growing"`

**Returns:** Array of filtered listings

---

#### `getListingsByLocation(location)`
Filters listings by location (case-insensitive partial match).

**Parameters:**
- `location` (String): Location to search for

**Returns:** Array of filtered listings

---

#### `getListingsByCrop(cropName)`
Filters listings by crop name (case-insensitive partial match).

**Parameters:**
- `cropName` (String): Crop name to search for

**Returns:** Array of filtered listings

---

#### `getListingsByFarmer(farmerName)`
Filters listings by farmer name (case-insensitive partial match).

**Parameters:**
- `farmerName` (String): Farmer name to search for

**Returns:** Array of filtered listings

---

### Utility Operations

#### `getUniqueLocations()`
Gets all unique locations from listings.

**Returns:** Array of unique location strings

**Example:**
```javascript
import { getUniqueLocations } from '../utils/listingService';

const locations = getUniqueLocations();
// Result: ["Punjab, India", "Maharashtra, India", "Delhi, India"]
```

---

#### `getUniqueCrops()`
Gets all unique crop names from listings.

**Returns:** Array of unique crop name strings

**Example:**
```javascript
import { getUniqueCrops } from '../utils/listingService';

const crops = getUniqueCrops();
// Result: ["Rice", "Tomato", "Wheat", "Onion"]
```

---

#### `getListingStats()`
Gets statistics about all listings.

**Returns:**
```javascript
{
  totalListings: 25,
  readyListings: 15,
  growingListings: 10,
  uniqueFarmers: 12,
  uniqueLocations: 8
}
```

---

### Import/Export Operations

#### `exportListingsAsJSON()`
Exports all listings as formatted JSON.

**Returns:** JSON string representation

**Example:**
```javascript
import { exportListingsAsJSON } from '../utils/listingService';

const jsonData = exportListingsAsJSON();
console.log(jsonData); // Pretty-printed JSON
```

---

#### `importListingsFromJSON(jsonData)`
Imports listings from JSON string.

**Parameters:**
- `jsonData` (String): JSON string of listings array

**Returns:** `true` if successful, throws error on failure

**Example:**
```javascript
import { importListingsFromJSON } from '../utils/listingService';

try {
  importListingsFromJSON(jsonString);
  console.log('Import successful');
} catch (error) {
  console.error('Import failed:', error.message);
}
```

## Error Handling

All functions include built-in error handling:

```javascript
try {
  const listing = createListing(data);
  console.log('Success:', listing);
} catch (error) {
  console.error('Error:', error.message);
  // Handle error appropriately in UI
}
```

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `Missing required fields` | Required field is empty | Ensure all fields are filled |
| `Status must be either 'Growing' or 'Ready'` | Invalid status value | Use only 'Growing' or 'Ready' |
| `Listing with id X not found` | ID doesn't exist | Verify ID before updating/deleting |

## Data Validation

The service validates all listings before storage:

```javascript
// Validation checks:
- All required fields present
- Status is either 'Growing' or 'Ready'
- Valid ID format
- Valid contact number format (stored as-is, no validation)
```

## Real-World Usage Examples

### Example 1: Add a New Listing

```javascript
import { createListing } from '../utils/listingService';

const handleAddListing = async (formData) => {
  try {
    const newListing = createListing({
      name: formData.farmerName,
      location: formData.location,
      cropName: formData.cropName,
      status: formData.status,
      contactNumber: formData.phone
    });
    
    toast.success('Listing created!');
    setListings(prev => [newListing, ...prev]);
  } catch (error) {
    toast.error(error.message);
  }
};
```

### Example 2: Update a Listing Status

```javascript
import { updateListing, getAllListings } from '../utils/listingService';

const toggleStatus = (listingId) => {
  const listing = getAllListings().find(l => l.id === listingId);
  const newStatus = listing.status === 'Ready' ? 'Growing' : 'Ready';
  
  try {
    updateListing(listingId, { status: newStatus });
    toast.success('Status updated!');
    // Update local state
  } catch (error) {
    toast.error('Failed to update');
  }
};
```

### Example 3: Search with Multiple Filters

```javascript
import { searchListings } from '../utils/listingService';

const handleSearch = (filters) => {
  const results = searchListings({
    location: filters.location || undefined,
    status: filters.readyOnly ? 'Ready' : undefined,
    cropName: filters.cropName || undefined
  });
  
  setFilteredListings(results);
};
```

### Example 4: Generate Statistics

```javascript
import { getListingStats, getUniqueLocations } from '../utils/listingService';

const displayDashboard = () => {
  const stats = getListingStats();
  const locations = getUniqueLocations();
  
  return (
    <div>
      <p>Total Listings: {stats.totalListings}</p>
      <p>Ready for Pickup: {stats.readyListings}</p>
      <p>Available in {stats.uniqueLocations} locations</p>
      <select>
        {locations.map(loc => <option key={loc}>{loc}</option>)}
      </select>
    </div>
  );
};
```

## Performance Considerations

- **Small datasets**: Excellent performance (<1000 listings)
- **Medium datasets**: Good performance (1000-5000 listings)
- **Large datasets**: Consider database migration for >5000 listings

## Migration to Backend Database

When you're ready to move from localStorage to a backend:

1. **Export data**: Use `exportListingsAsJSON()` to get all data
2. **Send to backend**: POST the JSON to your API
3. **Update service**: Replace localStorage calls with API calls
4. **Maintain compatibility**: Keep the same function signatures and return types

## Browser Compatibility

- ✅ Chrome/Edge 4+
- ✅ Firefox 3.5+
- ✅ Safari 4+
- ✅ Opera 10.5+
- ⚠️ Private browsing modes may have limited storage

## Security Notes

- localStorage is accessible via JavaScript
- Never store sensitive data (passwords, tokens) in listing metadata
- Assume listings are visible to all users (no per-user encryption)
- For production, validate all data server-side after migration to backend

## Testing the Service

Quick test in browser console:

```javascript
// Test create
await listingService.createListing({
  name: 'Test Farmer',
  location: 'Test City',
  cropName: 'Test Crop',
  status: 'Ready',
  contactNumber: '1234567890'
});

// Test read
const all = listingService.getAllListings();
console.log('Total:', all.length);

// Test search
const filtered = listingService.searchListings({ status: 'Ready' });
console.log('Ready:', filtered.length);
```

## File Location

📁 `/frontend/src/utils/listingService.js`

## Integration Status

- ✅ Farmer Dashboard - Uses service for add/edit/delete
- ✅ Buyer Dashboard - Uses service for search/filter
- ✅ Homepage - Shows sample listings (demo only)
- ⏳ SocialFeed - Ready for integration
- ⏳ Backend API - Planned for future migration

---

**Last Updated:** April 1, 2026  
**Version:** 1.0.0
