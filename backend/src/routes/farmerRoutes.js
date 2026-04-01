import express from 'express';
import {
  updateFarmerProfile,
  getFarmerProfile,
  getMyProfile,
  uploadFarmImage,
  followFarmer,
  unfollowFarmer,
  addRating,
} from '../controllers/farmerController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.put('/profile/update', authMiddleware, updateFarmerProfile);
router.get('/profile/me', authMiddleware, getMyProfile);
router.get('/profile/:farmerId', getFarmerProfile);
router.post('/image/upload', authMiddleware, uploadFarmImage);
router.post('/:farmerId/follow', authMiddleware, followFarmer);
router.post('/:farmerId/unfollow', authMiddleware, unfollowFarmer);
router.post('/:farmerId/rate', authMiddleware, addRating);

export default router;
