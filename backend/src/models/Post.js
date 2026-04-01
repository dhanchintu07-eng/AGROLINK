import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    cropName: {
      type: String,
      required: true,
    },
    cropType: {
      type: String,
      enum: ['rice', 'wheat', 'corn', 'vegetables', 'fruits', 'pulses', 'spices', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    pricePerKg: {
      type: Number,
      required: true,
      min: 0,
    },
    growthStage: {
      type: String,
      enum: ['growing', 'ready', 'harvested'],
      default: 'ready',
    },
    location: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: false,
    },
    availability: {
      quantity: { type: Number, min: 0 },
      unit: { type: String, default: 'kg' },
      readyDate: Date,
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    contactRequests: [
      {
        buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        message: String,
        requestedAt: { type: Date, default: Date.now },
        status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
      },
    ],
    blockchainHash: {
      type: String,
      description: 'Hash of post data on blockchain',
    },
    blockchainTxHash: {
      type: String,
      description: 'Transaction hash on blockchain',
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

postSchema.index({ farmerId: 1, createdAt: -1 });
postSchema.index({ cropType: 1, location: 1 });
postSchema.index({ pricePerKg: 1 });

const Post = mongoose.model('Post', postSchema);
export default Post;
