import express from 'express';
import {
  recordOnBlockchain,
  verifyPostAuthenticity,
  getBlockchainHistory,
  getTransparencyReport,
} from '../controllers/blockchainController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/verify/:postId', verifyPostAuthenticity);
router.get('/history/:farmerId', getBlockchainHistory);
router.get('/transparency/:postId', getTransparencyReport);

// Protected routes
router.post('/record/:postId', authMiddleware, recordOnBlockchain);

export default router;
