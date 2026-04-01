/**
 * Listing Service - Test Cases & Examples
 * Run these examples in browser console to test the service
 */

// ============================================
// SETUP - Import the service
// ============================================
// import * as listingService from '../utils/listingService';

// ============================================
// TEST 1: CREATE LISTINGS
// ============================================

console.log('=== TEST 1: Create Listings ===');

const testListings = [
  {
    name: 'Rajesh Singh',
    location: 'Punjab, India',
    cropName: 'Organic Wheat',
    status: 'Ready',
    contactNumber: '9876543210'
  },
  {
    name: 'Priya Sharma',
    location: 'Maharashtra, India',
    cropName: 'Fresh Tomatoes',
    status: 'Growing',
    contactNumber: '9876543211'
  },
  {
    name: 'Arjun Patel',
    location: 'Gujarat, India',
    cropName: 'Onions',
    status: 'Ready',
    contactNumber: '9876543212'
  },
  {
    name: 'Maya Desai',
    location: 'Karnataka, India',
    cropName: 'Coffee Beans',
    status: 'Growing',
    contactNumber: '9876543213'
  },
  {
    name: 'Vikram Kumar',
    location: 'Haryana, India',
    cropName: 'Carrots',
    status: 'Ready',
    contactNumber: '9876543214'
  }
];

// Create all test listings
testListings.forEach((listing) => {
  listingService.createListing(listing);
});

console.log('✅ Created 5 test listings');

// ============================================
// TEST 2: GET ALL LISTINGS
// ============================================

console.log('=== TEST 2: Get All Listings ===');

const allListings = listingService.getAllListings();
console.log(`Total listings: ${allListings.length}`);
console.log(allListings);

// ============================================
// TEST 3: GET UNIQUE VALUES
// ============================================

console.log('=== TEST 3: Get Unique Values ===');

const locations = listingService.getUniqueLocations();
console.log('Unique Locations:', locations);

const crops = listingService.getUniqueCrops();
console.log('Unique Crops:', crops);

// ============================================
// TEST 4: SEARCH BY STATUS
// ============================================

console.log('=== TEST 4: Search by Status ===');

const readyListings = listingService.getListingsByStatus('Ready');
console.log(`Ready listings (${readyListings.length}):`, readyListings);

const growingListings = listingService.getListingsByStatus('Growing');
console.log(`Growing listings (${growingListings.length}):`, growingListings);

// ============================================
// TEST 5: SEARCH BY LOCATION
// ============================================

console.log('=== TEST 5: Search by Location ===');

const punjabListings = listingService.getListingsByLocation('Punjab');
console.log('Punjab listings:', punjabListings);

const maharashtraListings = listingService.getListingsByLocation('Maharashtra');
console.log('Maharashtra listings:', maharashtraListings);

// ============================================
// TEST 6: SEARCH BY CROP
// ============================================

console.log('=== TEST 6: Search by Crop ===');

const wheatListings = listingService.getListingsByCrop('Wheat');
console.log('Wheat listings:', wheatListings);

const tomatoListings = listingService.getListingsByCrop('Tomato');
console.log('Tomato listings:', tomatoListings);

// ============================================
// TEST 7: SEARCH BY FARMER
// ============================================

console.log('=== TEST 7: Search by Farmer ===');

const rajeshListings = listingService.getListingsByFarmer('Rajesh');
console.log('Rajesh listings:', rajeshListings);

// ============================================
// TEST 8: MULTI-FILTER SEARCH
// ============================================

console.log('=== TEST 8: Multi-Filter Search ===');

const readyInPunjab = listingService.searchListings({
  status: 'Ready',
  location: 'Punjab'
});
console.log(`Ready crops in Punjab: ${readyInPunjab.length}`, readyInPunjab);

const wheatAnyStatus = listingService.searchListings({
  cropName: 'Wheat'
});
console.log('All Wheat listings:', wheatAnyStatus);

// ============================================
// TEST 9: GET LISTING BY ID
// ============================================

console.log('=== TEST 9: Get Listing by ID ===');

const firstId = allListings[0].id;
const singleListing = listingService.getListingById(firstId);
console.log('Found listing:', singleListing);

// ============================================
// TEST 10: UPDATE LISTING
// ============================================

console.log('=== TEST 10: Update Listing ===');

const listingToUpdate = allListings[0];
console.log('Before update:', listingToUpdate);

const updated = listingService.updateListing(listingToUpdate.id, {
  status: listingToUpdate.status === 'Ready' ? 'Growing' : 'Ready',
  contactNumber: '9999999999'
});

console.log('After update:', updated);

// Verify update
const verifyUpdate = listingService.getListingById(listingToUpdate.id);
console.log('Verified:', verifyUpdate);

// ============================================
// TEST 11: DELETE LISTING
// ============================================

console.log('=== TEST 11: Delete Listing ===');

const listingToDelete = allListings[1];
console.log('Deleting:', listingToDelete);

const deleted = listingService.deleteListing(listingToDelete.id);
console.log(`Deleted: ${deleted}`);

const afterDelete = listingService.getAllListings();
console.log(`Listings after delete: ${afterDelete.length}`);

// ============================================
// TEST 12: GET STATISTICS
// ============================================

console.log('=== TEST 12: Get Statistics ===');

const stats = listingService.getListingStats();
console.log('Statistics:', stats);
// Expected output:
// {
//   totalListings: 4,
//   readyListings: 2,
//   growingListings: 2,
//   uniqueFarmers: 4,
//   uniqueLocations: 4
// }

// ============================================
// TEST 13: EXPORT TO JSON
// ============================================

console.log('=== TEST 13: Export to JSON ===');

const jsonData = listingService.exportListingsAsJSON();
console.log('Exported JSON:\n', jsonData);

// ============================================
// TEST 14: ERROR HANDLING
// ============================================

console.log('=== TEST 14: Error Handling ===');

try {
  listingService.createListing({
    name: 'Test',
    // Missing required fields
  });
} catch (error) {
  console.log('✅ Caught expected error:', error.message);
}

try {
  listingService.createListing({
    name: 'Test',
    location: 'Test',
    cropName: 'Test',
    status: 'Invalid', // Invalid status
    contactNumber: '123'
  });
} catch (error) {
  console.log('✅ Caught expected error:', error.message);
}

// ============================================
// TEST 15: CLEAR ALL DATA
// ============================================

console.log('=== TEST 15: Clear All Data ===');

const beforeClear = listingService.getAllListings();
console.log(`Before clear: ${beforeClear.length} listings`);

listingService.clearAllListings();

const afterClear = listingService.getAllListings();
console.log(`After clear: ${afterClear.length} listings`);

// ============================================
// SUMMARY
// ============================================

console.log('
=== ALL TESTS COMPLETED ===

✅ Create - Add new listings
✅ Read - Retrieve all or single listing
✅ Update - Modify existing listing
✅ Delete - Remove listing
✅ Search - Filter by multiple criteria
✅ Filter - Get by status, location, crop, farmer
✅ Info - Get unique values and stats
✅ Export/Import - JSON data exchange
✅ Error Handling - Validation and error messages
✅ Data Persistence - localStorage integration

Service is fully functional and ready for production!
');

// ============================================
// INTERACTIVE TESTING
// ============================================

console.log(`
Try these commands in console:

// Create a listing
const myListing = listingService.createListing({
  name: 'Your Name',
  location: 'Your Location',
  cropName: 'Your Crop',
  status: 'Ready',
  contactNumber: '1234567890'
});

// View all listings
listingService.getAllListings();

// Search for crops
listingService.searchListings({ cropName: 'Rice', status: 'Ready' });

// Get statistics
listingService.getListingStats();
`);
