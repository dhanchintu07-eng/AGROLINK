/**
 * Social Posts Service
 * Manages farmer posts, likes, and comments
 * Uses localStorage for data persistence
 */

const POSTS_STORAGE_KEY = 'agrolink_posts';
const LIKES_STORAGE_KEY = 'agrolink_likes';
const COMMENTS_STORAGE_KEY = 'agrolink_comments';

/**
 * Post Data Structure:
 * {
 *   id: string (unique identifier),
 *   farmerId: string (farmer's ID),
 *   farmerName: string,
 *   location: string,
 *   cropName: string,
 *   postType: string ('crop_ready' | 'harvest_update' | 'general'),
 *   content: string (post message),
 *   image: string (image URL),
 *   createdAt: string (ISO timestamp),
 *   views: number,
 *   likeCount: number,
 *   commentCount: number
 * }
 */

/**
 * Create a new post
 * @param {Object} postData - The post data
 * @returns {Object} The created post
 */
export const createPost = (postData) => {
  try {
    const newPost = {
      id: Date.now().toString(),
      farmerId: postData.farmerId || 'unknown',
      farmerName: postData.farmerName,
      location: postData.location,
      cropName: postData.cropName,
      postType: postData.postType || 'general',
      content: postData.content,
      image: postData.image || null,
      createdAt: new Date().toISOString(),
      views: 0,
      likeCount: 0,
      commentCount: 0,
    };

    const posts = getAllPosts();
    posts.unshift(newPost);
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));

    console.log('Post created:', newPost);
    return newPost;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
};

/**
 * Get all posts, sorted by newest first
 * @returns {Array} All posts
 */
export const getAllPosts = () => {
  try {
    const data = localStorage.getItem(POSTS_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting posts:', error);
    return [];
  }
};

/**
 * Get posts by farmer ID
 * @param {string} farmerId - Farmer's ID
 * @returns {Array} Posts by farmer
 */
export const getPostsByFarmer = (farmerId) => {
  try {
    const posts = getAllPosts();
    return posts.filter((post) => post.farmerId === farmerId);
  } catch (error) {
    console.error('Error getting farmer posts:', error);
    return [];
  }
};

/**
 * Get trending posts (most viewed/liked in last 7 days)
 * @param {number} limit - Number of posts to return
 * @returns {Array} Trending posts
 */
export const getTrendingPosts = (limit = 5) => {
  try {
    const posts = getAllPosts();
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

    return posts
      .filter((post) => post.createdAt >= sevenDaysAgo)
      .sort((a, b) => {
        const scoreA = a.views + a.likeCount * 2 + a.commentCount * 3;
        const scoreB = b.views + b.likeCount * 2 + b.commentCount * 3;
        return scoreB - scoreA;
      })
      .slice(0, limit);
  } catch (error) {
    console.error('Error getting trending posts:', error);
    return [];
  }
};

/**
 * Get recent posts (last N days)
 * @param {number} days - Number of days to look back
 * @param {number} limit - Number of posts to return
 * @returns {Array} Recent posts
 */
export const getRecentPosts = (days = 7, limit = 20) => {
  try {
    const posts = getAllPosts();
    const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    return posts.filter((post) => post.createdAt >= cutoffDate).slice(0, limit);
  } catch (error) {
    console.error('Error getting recent posts:', error);
    return [];
  }
};

/**
 * Increment post view count
 * @param {string} postId - Post ID
 * @returns {Object} Updated post
 */
export const incrementPostViews = (postId) => {
  try {
    const posts = getAllPosts();
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      throw new Error(`Post ${postId} not found`);
    }

    post.views = (post.views || 0) + 1;
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));

    return post;
  } catch (error) {
    console.error('Error incrementing views:', error);
    throw error;
  }
};

/**
 * Like a post
 * @param {string} postId - Post ID
 * @param {string} userId - User ID
 * @returns {boolean} True if liked, false if unliked
 */
export const togglePostLike = (postId, userId) => {
  try {
    const likes = getLikes();
    const likeKey = `${postId}_${userId}`;
    const isLiked = likes.includes(likeKey);

    if (isLiked) {
      // Unlike
      const index = likes.indexOf(likeKey);
      likes.splice(index, 1);
    } else {
      // Like
      likes.push(likeKey);
    }

    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likes));

    // Update post like count
    const posts = getAllPosts();
    const post = posts.find((p) => p.id === postId);
    if (post) {
      post.likeCount = getPostLikes(postId).length;
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    }

    return !isLiked; // Returns new like state
  } catch (error) {
    console.error('Error toggling like:', error);
    throw error;
  }
};

/**
 * Get all likes for a post
 * @param {string} postId - Post ID
 * @returns {Array} Array of user IDs who liked the post
 */
export const getPostLikes = (postId) => {
  try {
    const likes = getLikes();
    return likes.filter((like) => like.startsWith(postId + '_')).map((like) => like.split('_')[1]);
  } catch (error) {
    console.error('Error getting post likes:', error);
    return [];
  }
};

/**
 * Check if user liked a post
 * @param {string} postId - Post ID
 * @param {string} userId - User ID
 * @returns {boolean} True if user liked the post
 */
export const hasUserLikedPost = (postId, userId) => {
  try {
    const likes = getLikes();
    return likes.includes(`${postId}_${userId}`);
  } catch (error) {
    console.error('Error checking like status:', error);
    return false;
  }
};

/**
 * Internal function to get all likes
 */
const getLikes = () => {
  try {
    const data = localStorage.getItem(LIKES_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

/**
 * Add comment to post
 * @param {string} postId - Post ID
 * @param {Object} commentData - Comment data
 * @returns {Object} The created comment
 */
export const addComment = (postId, commentData) => {
  try {
    const comment = {
      id: Date.now().toString(),
      postId,
      userId: commentData.userId,
      userName: commentData.userName,
      text: commentData.text,
      createdAt: new Date().toISOString(),
    };

    const comments = getComments();
    comments.push(comment);
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));

    // Update post comment count
    const posts = getAllPosts();
    const post = posts.find((p) => p.id === postId);
    if (post) {
      post.commentCount = getPostComments(postId).length;
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    }

    return comment;
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
};

/**
 * Get comments for a post
 * @param {string} postId - Post ID
 * @returns {Array} Comments on the post
 */
export const getPostComments = (postId) => {
  try {
    const comments = getComments();
    return comments
      .filter((comment) => comment.postId === postId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error('Error getting comments:', error);
    return [];
  }
};

/**
 * Internal function to get all comments
 */
const getComments = () => {
  try {
    const data = localStorage.getItem(COMMENTS_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

/**
 * Delete a comment
 * @param {string} commentId - Comment ID
 * @param {string} postId - Post ID (needed to update count)
 * @returns {boolean} True if deleted
 */
export const deleteComment = (commentId, postId) => {
  try {
    const comments = getComments().filter((c) => c.id !== commentId);
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));

    // Update post comment count
    const posts = getAllPosts();
    const post = posts.find((p) => p.id === postId);
    if (post) {
      post.commentCount = getPostComments(postId).length;
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    }

    return true;
  } catch (error) {
    console.error('Error deleting comment:', error);
    return false;
  }
};

/**
 * Delete a post
 * @param {string} postId - Post ID
 * @returns {boolean} True if deleted
 */
export const deletePost = (postId) => {
  try {
    const posts = getAllPosts().filter((p) => p.id !== postId);
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));

    // Delete associated comments and likes
    const comments = getComments().filter((c) => c.postId !== postId);
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));

    const likes = getLikes().filter((l) => !l.startsWith(postId + '_'));
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likes));

    return true;
  } catch (error) {
    console.error('Error deleting post:', error);
    return false;
  }
};

/**
 * Get post statistics
 * @returns {Object} Statistics
 */
export const getPostStats = () => {
  try {
    const posts = getAllPosts();
    const totalLikes = posts.reduce((sum, post) => sum + post.likeCount, 0);
    const totalComments = posts.reduce((sum, post) => sum + post.commentCount, 0);
    const totalViews = posts.reduce((sum, post) => sum + post.views, 0);

    return {
      totalPosts: posts.length,
      totalLikes,
      totalComments,
      totalViews,
      averageLikesPerPost: posts.length > 0 ? (totalLikes / posts.length).toFixed(1) : 0,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {};
  }
};

/**
 * Search posts
 * @param {string} query - Search query
 * @returns {Array} Matching posts
 */
export const searchPosts = (query) => {
  try {
    const posts = getAllPosts();
    const lowerQuery = query.toLowerCase();

    return posts.filter(
      (post) =>
        post.content.toLowerCase().includes(lowerQuery) ||
        post.cropName.toLowerCase().includes(lowerQuery) ||
        post.farmerName.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching posts:', error);
    return [];
  }
};

/**
 * Clear all posts and data (for testing)
 */
export const clearAllPostData = () => {
  try {
    localStorage.removeItem(POSTS_STORAGE_KEY);
    localStorage.removeItem(LIKES_STORAGE_KEY);
    localStorage.removeItem(COMMENTS_STORAGE_KEY);
    console.log('All post data cleared');
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};
