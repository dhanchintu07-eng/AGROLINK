import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';

const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET || 'your_secret_key',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, role, location } = req.validated;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with that email or phone',
      });
    }

    // Create user
    const user = new User({
      name,
      email: email || null,
      password: password || null,
      phone,
      role,
      location,
      isVerified: role === 'farmer',
      isPhoneVerified: false,
    });

    // Add verification token for buyers
    if (role === 'buyer' && email) {
      user.verificationToken = Math.random().toString(36).substring(2, 15);
      user.verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
    }

    await user.save();

    // Create farmer profile if farmer
    if (role === 'farmer') {
      await FarmerProfile.create({
        userId: user._id,
        cropName: 'Not set',
        cropType: 'other',
        pricePerKg: 0,
      });
    }

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        location: user.location,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, phone, password } = req.body;

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required',
      });
    }

    // Find user
    const user = await User.findOne({
      $or: [{ email }, { phone }],
    }).select('+password');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        location: user.location,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;

    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token',
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Email verified successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const sendOTP = async (req, res, next) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required',
      });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    const otpToken = otp.toString();

    const user = await User.findOne({ phone });

    if (user) {
      user.otpToken = otpToken;
      user.otpTokenExpiry = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();
    }

    // In production, send via Twilio or SMS service
    console.log(`[OTP] ${phone}: ${otp}`);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      otp: process.env.NODE_ENV === 'development' ? otp : undefined, // Dev only
    });
  } catch (error) {
    next(error);
  }
};

export const verifyOTP = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;

    const user = await User.findOne({
      phone,
      otpToken: otp,
      otpTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP',
      });
    }

    user.isPhoneVerified = true;
    user.otpToken = undefined;
    user.otpTokenExpiry = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'OTP verified successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};
