import FarmerProfile from '../models/FarmerProfile.js';
import User from '../models/User.js';

export const updateFarmerProfile = async (req, res, next) => {
  try {
    const { cropName, cropType, description, growthStage, pricePerKg, farmSize } = req.body;

    let farmerProfile = await FarmerProfile.findOne({ userId: req.userId });

    if (!farmerProfile) {
      farmerProfile = new FarmerProfile({
        userId: req.userId,
        cropName,
        cropType,
        description,
        growthStage,
        pricePerKg,
        farmSize,
      });
    } else {
      farmerProfile.cropName = cropName;
      farmerProfile.cropType = cropType;
      farmerProfile.description = description;
      farmerProfile.growthStage = growthStage;
      farmerProfile.pricePerKg = pricePerKg;
      if (farmSize) farmerProfile.farmSize = farmSize;
    }

    await farmerProfile.save();

    res.json({
      success: true,
      message: 'Farmer profile updated',
      farmerProfile,
    });
  } catch (error) {
    next(error);
  }
};

export const getFarmerProfile = async (req, res, next) => {
  try {
    const { farmerId } = req.params;

    const farmerProfile = await FarmerProfile.findOne({ userId: farmerId })
      .populate('userId', 'name location phone avatar')
      .populate('followers', 'name avatar');

    if (!farmerProfile) {
      return res.status(404).json({
        success: false,
        message: 'Farmer profile not found',
      });
    }

    res.json({
      success: true,
      farmerProfile,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyProfile = async (req, res, next) => {
  try {
    const farmerProfile = await FarmerProfile.findOne({ userId: req.userId })
      .populate('userId', 'name location phone avatar')
      .populate('followers', 'name avatar');

    res.json({
      success: true,
      farmerProfile,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadFarmImage = async (req, res, next) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Image URL is required',
      });
    }

    let farmerProfile = await FarmerProfile.findOne({ userId: req.userId });

    if (!farmerProfile) {
      farmerProfile = new FarmerProfile({
        userId: req.userId,
        cropName: 'Not set',
        cropType: 'other',
        pricePerKg: 0,
      });
    }

    farmerProfile.farmImages.push({
      url: imageUrl,
      uploadedAt: new Date(),
    });

    await farmerProfile.save();

    res.json({
      success: true,
      message: 'Farm image uploaded',
      farmImages: farmerProfile.farmImages,
    });
  } catch (error) {
    next(error);
  }
};

export const followFarmer = async (req, res, next) => {
  try {
    const { farmerId } = req.params;

    const farmerProfile = await FarmerProfile.findOne({ userId: farmerId });

    if (!farmerProfile) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found',
      });
    }

    if (!farmerProfile.followers.includes(req.userId)) {
      farmerProfile.followers.push(req.userId);
      await farmerProfile.save();
    }

    res.json({
      success: true,
      message: 'Farmer followed',
      followersCount: farmerProfile.followers.length,
    });
  } catch (error) {
    next(error);
  }
};

export const unfollowFarmer = async (req, res, next) => {
  try {
    const { farmerId } = req.params;

    const farmerProfile = await FarmerProfile.findOne({ userId: farmerId });

    if (!farmerProfile) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found',
      });
    }

    farmerProfile.followers = farmerProfile.followers.filter((f) => f.toString() !== req.userId);
    await farmerProfile.save();

    res.json({
      success: true,
      message: 'Farmer unfollowed',
      followersCount: farmerProfile.followers.length,
    });
  } catch (error) {
    next(error);
  }
};

export const addRating = async (req, res, next) => {
  try {
    const { farmerId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5',
      });
    }

    const farmerProfile = await FarmerProfile.findOne({ userId: farmerId });

    if (!farmerProfile) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found',
      });
    }

    const newAverage =
      (farmerProfile.rating.average * farmerProfile.rating.count + rating) /
      (farmerProfile.rating.count + 1);

    farmerProfile.rating.average = newAverage;
    farmerProfile.rating.count += 1;
    await farmerProfile.save();

    res.json({
      success: true,
      message: 'Rating added',
      rating: farmerProfile.rating,
    });
  } catch (error) {
    next(error);
  }
};
