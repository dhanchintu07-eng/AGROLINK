import Post from '../models/Post.js';
import Interaction from '../models/Interaction.js';
import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';

export const createPost = async (req, res, next) => {
  try {
    const {
      cropName,
      cropType,
      description,
      pricePerKg,
      growthStage,
      location,
      imageUrl,
      availability,
    } = req.body;

    // Create post
    const post = new Post({
      farmerId: req.userId,
      cropName,
      cropType,
      description,
      pricePerKg,
      growthStage,
      location,
      imageUrl,
      availability,
    });

    await post.save();

    // Update farmer post count
    await FarmerProfile.updateOne({ userId: req.userId }, { $inc: { totalPosts: 1 } });

    // Populate farmer details
    await post.populate('farmerId', 'name phone location avatar');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllPosts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      cropType,
      location,
      minPrice,
      maxPrice,
      growthStage,
      search,
    } = req.query;

    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};
    if (cropType) filter.cropType = cropType;
    if (location) filter.location = new RegExp(location, 'i');
    if (minPrice || maxPrice) {
      filter.pricePerKg = {};
      if (minPrice) filter.pricePerKg.$gte = minPrice;
      if (maxPrice) filter.pricePerKg.$lte = maxPrice;
    }
    if (growthStage) filter.growthStage = growthStage;
    if (search) {
      filter.$or = [
        { cropName: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
      ];
    }

    // Get posts
    const posts = await Post.find(filter)
      .populate('farmerId', 'name location phone avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count
    const total = await Post.countDocuments(filter);

    res.json({
      success: true,
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('farmerId', 'name location phone avatar')
      .populate('comments.userId', 'name avatar');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      post,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { cropName, description, pricePerKg, growthStage, location, imageUrl, availability } =
      req.body;

    let post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (post.farmerId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own posts',
      });
    }

    post.cropName = cropName || post.cropName;
    post.description = description || post.description;
    post.pricePerKg = pricePerKg || post.pricePerKg;
    post.growthStage = growthStage || post.growthStage;
    post.location = location || post.location;
    if (imageUrl) post.imageUrl = imageUrl;
    if (availability) post.availability = availability;
    post.updatedAt = new Date();

    await post.save();
    await post.populate('farmerId', 'name location phone avatar');

    res.json({
      success: true,
      message: 'Post updated successfully',
      post,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (post.farmerId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own posts',
      });
    }

    await Post.findByIdAndDelete(postId);
    await FarmerProfile.updateOne({ userId: req.userId }, { $inc: { totalPosts: -1 } });

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const likePost = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    const alreadyLiked = post.likes.includes(req.userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== req.userId);
      await post.save();

      return res.json({
        success: true,
        message: 'Post unliked',
        likesCount: post.likes.length,
      });
    }

    post.likes.push(req.userId);
    await post.save();

    // Record interaction
    await Interaction.create({
      postId,
      userId: req.userId,
      type: 'like',
    });

    res.json({
      success: true,
      message: 'Post liked',
      likesCount: post.likes.length,
    });
  } catch (error) {
    next(error);
  }
};

export const addComment = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required',
      });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    post.comments.push({
      userId: req.userId,
      text: text.trim(),
      createdAt: new Date(),
    });

    await post.save();

    // Record interaction
    await Interaction.create({
      postId,
      userId: req.userId,
      type: 'comment',
      content: text,
    });

    await post.populate('comments.userId', 'name avatar');

    res.json({
      success: true,
      message: 'Comment added',
      comments: post.comments,
    });
  } catch (error) {
    next(error);
  }
};

export const requestContact = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { message } = req.body;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Check if already requested
    const alreadyRequested = post.contactRequests.some(
      (req) => req.buyerId.toString() === req.userId
    );

    if (alreadyRequested) {
      return res.status(400).json({
        success: false,
        message: 'You have already requested contact for this post',
      });
    }

    post.contactRequests.push({
      buyerId: req.userId,
      message: message || '',
      requestedAt: new Date(),
      status: 'pending',
    });

    await post.save();

    // Record interaction
    await Interaction.create({
      postId,
      userId: req.userId,
      type: 'contact',
      content: message,
    });

    res.json({
      success: true,
      message: 'Contact request sent',
      contactRequests: post.contactRequests,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ farmerId: req.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Post.countDocuments({ farmerId: req.userId });

    res.json({
      success: true,
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};
