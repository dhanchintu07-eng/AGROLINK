import mongoose from 'mongoose';

const farmerProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    cropName: {
      type: String,
      required: [true, 'Crop name is required'],
    },
    cropType: {
      type: String,
      enum: ['rice', 'wheat', 'corn', 'vegetables', 'fruits', 'pulses', 'spices', 'other'],
      required: true,
    },
    description: {
      type: String,
      maxlength: 500,
    },
    growthStage: {
      type: String,
      enum: ['growing', 'ready', 'harvested'],
      default: 'growing',
    },
    pricePerKg: {
      type: Number,
      required: [true, 'Price per kg is required'],
      min: 0,
    },
    farmSize: {
      type: Number,
      description: 'Size in acres',
    },
    farmImages: [
      {
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    certifications: [
      {
        name: String,
        document: String,
        verifiedDate: Date,
      },
    ],
    rating: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    totalPosts: { type: Number, default: 0 },
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

farmerProfileSchema.index({ userId: 1 });
farmerProfileSchema.index({ cropType: 1, location: 1 });

const FarmerProfile = mongoose.model('FarmerProfile', farmerProfileSchema);
export default FarmerProfile;
