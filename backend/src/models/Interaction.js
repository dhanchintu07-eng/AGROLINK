import mongoose from 'mongoose';

const interactionSchema = new mongoose.Schema(
  {
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['like', 'comment', 'contact', 'view'],
      required: true,
    },
    content: {
      type: String,
      description: 'For comments and contact messages',
    },
    metadata: {
      ip: String,
      userAgent: String,
      timestamp: { type: Date, default: Date.now, index: true },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

interactionSchema.index({ postId: 1, type: 1 });
interactionSchema.index({ userId: 1, createdAt: -1 });

const Interaction = mongoose.model('Interaction', interactionSchema);
export default Interaction;
