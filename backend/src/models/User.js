import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      unique: [true, 'Email already exists'],
      sparse: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide valid email'],
    },
    password: {
      type: String,
      minlength: 6,
      select: false,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: [true, 'Phone number already exists'],
    },
    role: {
      type: String,
      enum: ['farmer', 'buyer'],
      required: [true, 'Role is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    avatar: {
      type: String,
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: String,
    verificationTokenExpiry: Date,
    otpToken: String,
    otpTokenExpiry: Date,
    suspiciousActivity: {
      count: { type: Number, default: 0 },
      lastAttempt: Date,
      reasons: [String],
    },
    preferences: {
      cropTypes: [String],
      priceRange: {
        min: { type: Number, default: 0 },
        max: { type: Number, default: Infinity },
      },
      locations: [String],
      notificationEmail: { type: Boolean, default: true },
      notificationSMS: { type: Boolean, default: true },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Index for efficient queries
userSchema.index({ email: 1, phone: 1 });
userSchema.index({ role: 1, location: 1 });

const User = mongoose.model('User', userSchema);
export default User;
