import Post from '../models/Post.js';
import crypto from 'crypto';

// Simulate blockchain interaction (in production, use ethers.js)
// For now, we'll create a hash-based verification system

export const recordOnBlockchain = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Create hash of post data
    const dataToHash = JSON.stringify({
      farmerId: post.farmerId.toString(),
      cropName: post.cropName,
      cropType: post.cropType,
      pricePerKg: post.pricePerKg,
      description: post.description,
      timestamp: post.createdAt,
    });

    const blockchainHash = crypto
      .createHash('sha256')
      .update(dataToHash)
      .digest('hex');

    post.blockchainHash = blockchainHash;
    post.blockchainTxHash = `0x${Math.random().toString(16).substring(2)}`; // Mock tx hash
    await post.save();

    res.json({
      success: true,
      message: 'Post recorded on blockchain',
      blockchain: {
        hash: post.blockchainHash,
        txHash: post.blockchainTxHash,
        timestamp: post.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPostAuthenticity = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (!post.blockchainHash) {
      return res.json({
        success: true,
        verified: false,
        message: 'Post not recorded on blockchain yet',
      });
    }

    // Recreate the hash to verify
    const dataToHash = JSON.stringify({
      farmerId: post.farmerId.toString(),
      cropName: post.cropName,
      cropType: post.cropType,
      pricePerKg: post.pricePerKg,
      description: post.description,
      timestamp: post.createdAt,
    });

    const recalculatedHash = crypto
      .createHash('sha256')
      .update(dataToHash)
      .digest('hex');

    const isVerified = recalculatedHash === post.blockchainHash;

    res.json({
      success: true,
      verified: isVerified,
      blockchain: {
        hash: post.blockchainHash,
        txHash: post.blockchainTxHash,
        timestamp: post.createdAt,
        farmerId: post.farmerId,
        cropName: post.cropName,
        integrity: isVerified ? 'intact' : 'modified',
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBlockchainHistory = async (req, res, next) => {
  try {
    const { farmerId } = req.params;

    const posts = await Post.find({
      farmerId,
      blockchainHash: { $exists: true, $ne: null },
    }).select('cropName pricePerKg createdAt blockchainHash blockchainTxHash');

    res.json({
      success: true,
      farmerId,
      blockchainRecords: posts.map((post) => ({
        postId: post._id,
        cropName: post.cropName,
        pricePerKg: post.pricePerKg,
        recordedAt: post.createdAt,
        blockchainHash: post.blockchainHash,
        txHash: post.blockchainTxHash,
      })),
      totalRecords: posts.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getTransparencyReport = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('farmerId', 'name location')
      .populate('comments.userId', 'name');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      transparencyReport: {
        postId: post._id,
        farmer: {
          name: post.farmerId.name,
          location: post.farmerId.location,
        },
        crop: {
          name: post.cropName,
          type: post.cropType,
          description: post.description,
          pricePerKg: post.pricePerKg,
          growthStage: post.growthStage,
        },
        blockchain: {
          recorded: !!post.blockchainHash,
          hash: post.blockchainHash,
          txHash: post.blockchainTxHash,
        },
        interactions: {
          likes: post.likes.length,
          comments: post.comments.length,
          contactRequests: post.contactRequests.filter((r) => r.status === 'accepted').length,
        },
        timeline: {
          posted: post.createdAt,
          lastUpdated: post.updatedAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
