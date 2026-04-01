import express from 'express';
import {
  register,
  login,
  verifyEmail,
  sendOTP,
  verifyOTP,
  getMe,
} from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validateRequest, registerSchema, loginSchema } from '../middleware/validators.js';

const router = express.Router();

// Public routes
router.post('/register', validateRequest(registerSchema), register);
router.post('/login', login);
router.post('/verify-email', verifyEmail);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);

// Protected routes
router.get('/me', authMiddleware, getMe);

export default router;
