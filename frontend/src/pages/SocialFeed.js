import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaHeart, FaComment, FaPhone, FaFire, FaSignOutAlt, FaEye } from 'react-icons/fa';
import postsService from '../utils/postsService';
// SECURITY: Import validation and sanitization for comments
import {
  validateComment,
  sanitizeInput,
} from '../utils/securityUtils';

export default function SocialFeed({ user, onLogout }) {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [trendingPosts, setTrendingPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [commentText, setCommentText] = useState({});
  const [showComments, setShowComments] = useState({});
  const currentUserId = 'demo-user-' + Math.random().toString(36).substr(2, 9);

  // Load posts and trending on mount
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    setLoading(true);
    try {
      // Get all posts from service
      const allPosts = postsService.getAllPosts();
      setPosts(allPosts);

      // Get trending posts for side section
      const trending = postsService.getTrendingPosts();
      setTrendingPosts(trending.slice(0, 5));

      // Load liked posts from storage
      const liked = new Set(
        JSON.parse(localStorage.getItem('agrolink_likes') || '[]')
          .filter((like) => like.userId === currentUserId)
          .map((like) => like.postId)
      );
      setLikedPosts(liked);

      toast.success('Posts loaded!');
    } catch (error) {
      toast.error('Failed to load posts');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (postId) => {
    try {
      const newLiked = new Set(likedPosts);

      if (newLiked.has(postId)) {
        postsService.unlikePost(postId, currentUserId);
        newLiked.delete(postId);
      } else {
        postsService.likePost(postId, currentUserId);
        newLiked.add(postId);
      }

      setLikedPosts(newLiked);
      // Reload posts to reflect changes
      loadPosts();
      toast.success(newLiked.has(postId) ? '❤️ Liked!' : '💔 Unliked');
    } catch (error) {
      toast.error('Failed to update like');
      console.error(error);
    }
  };

  const handleAddComment = (postId) => {
    // SECURITY: Validate comment before processing
    const validation = validateComment(commentText[postId]);
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    try {
      // SECURITY: Sanitize comment input before sending to server
      const sanitizedComment = sanitizeInput(commentText[postId]);
      postsService.addComment(
        postId,
        currentUserId,
        'Demo User',
        sanitizedComment
      );

      setCommentText({ ...commentText, [postId]: '' });
      loadPosts();
      toast.success('Comment added! 💬');
    } catch (error) {
      toast.error('Failed to add comment');
      console.error(error);
    }
  };

  const handleContactWhatsApp = (post) => {
    const message = `Hi ${post.farmerName}, I'm interested in your ${post.postType} update about "${post.message}". Can we discuss more?`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank'
    );
    toast.success('WhatsApp opened! 📱');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const trendingVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.button
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.05 }}
            className="text-2xl sm:text-3xl font-bold text-green-600 hover:text-green-700 cursor-pointer"
          >
            🌾 AgroLink Feed
          </motion.button>
          <motion.button
            onClick={onLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-red-500 text-white px-4 sm:px-6 py-2 rounded-lg font-bold flex gap-2 items-center hover:bg-red-600"
          >
            <FaSignOutAlt /> Logout
          </motion.button>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Feed - Left 2 columns */}
          <div className="lg:col-span-2">
            {/* Posts Feed */}
            {loading ? (
              <div className="card p-8 sm:p-12 text-center">
                <div className="animate-spin text-4xl mb-4">🌱</div>
                <p className="text-gray-600 text-lg font-semibold">Loading farmer updates...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="card p-8 sm:p-12 text-center">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-gray-600 text-lg font-semibold">No posts yet</p>
                <p className="text-gray-500 text-sm mt-2">Farmers will start posting updates here</p>
              </div>
            ) : (
              <motion.div
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {posts.map((post) => {
                  const stats = postsService.getPostStats(post.id);
                  return (
                    <motion.div
                      key={post.id}
                      variants={itemVariants}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
                    >
                      {/* Post Card */}
                      <div className="p-6">
                        {/* Post Header */}
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                            🚜
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-800 text-lg">
                              {/* SECURITY: Text content is escaped automatically by React */}
                              {sanitizeInput(post.farmerName)}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {post.postType.replace(/_/g, ' ')}
                          </span>
                        </div>

                        {/* Post Content */}
                        <p className="text-gray-700 text-base leading-relaxed mb-4 p-4 bg-gray-50 rounded-lg border-l-4 border-green-500">
                          {/* SECURITY: Text content is escaped automatically by React */}
                          {sanitizeInput(post.message)}
                        </p>

                        {/* Post Image (if exists) */}
                        {post.image && (
                          <div className="mb-4 rounded-lg overflow-hidden">
                            <img
                              src={post.image}
                              alt="Post"
                              className="w-full h-64 object-cover hover:scale-105 transition-transform"
                            />
                          </div>
                        )}

                        {/* Engagement Stats */}
                        <div className="flex gap-6 text-sm text-gray-600 mb-4 pb-4 border-b">
                          <div className="flex items-center gap-1">
                            <FaEye className="text-blue-500" />
                            <span>{stats.views} views</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaHeart className="text-red-500" />
                            <span>{stats.likes} likes</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaComment className="text-blue-500" />
                            <span>{stats.comments} comments</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mb-4">
                          <motion.button
                            onClick={() => handleLike(post.id)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold transition-all ${
                              likedPosts.has(post.id)
                                ? 'bg-red-100 text-red-600'
                                : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-500'
                            }`}
                          >
                            <FaHeart
                              className={likedPosts.has(post.id) ? 'fill-current' : ''}
                            />
                            Like
                          </motion.button>

                          <motion.button
                            onClick={() =>
                              setShowComments({
                                ...showComments,
                                [post.id]: !showComments[post.id],
                              })
                            }
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-all"
                          >
                            <FaComment />
                            Comment
                          </motion.button>

                          <motion.button
                            onClick={() => handleContactWhatsApp(post)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold bg-green-100 text-green-700 hover:bg-green-200 transition-all"
                          >
                            <FaPhone />
                            Contact
                          </motion.button>
                        </div>

                        {/* Comments Section */}
                        {showComments[post.id] && (
                          <motion.div
                            className="border-t pt-4 mt-4"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                          >
                            {/* Existing Comments */}
                            {post.comments && post.comments.length > 0 ? (
                              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                                {post.comments.map((comment) => (
                                  <div
                                    key={comment.id}
                                    className="bg-gray-50 p-3 rounded-lg border border-gray-200"
                                  >
                                    <p className="font-semibold text-sm text-gray-800">
                                      {/* SECURITY: Text content is escaped automatically by React */}
                                      {sanitizeInput(comment.userName)}
                                    </p>
                                    <p className="text-sm text-gray-700 mt-1">
                                      {/* SECURITY: Text content is escaped automatically by React */}
                                      {sanitizeInput(comment.text)}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                      {new Date(comment.createdAt).toLocaleDateString()}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-gray-500 text-sm mb-4">
                                No comments yet. Be the first to comment!
                              </p>
                            )}

                            {/* Add Comment Form */}
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="What do you think...?"
                                value={commentText[post.id] || ''}
                                onChange={(e) =>
                                  setCommentText({
                                    ...commentText,
                                    [post.id]: e.target.value,
                                  })
                                }
                                onKeyPress={(e) => {
                                  if (e.key === 'Enter') {
                                    handleAddComment(post.id);
                                  }
                                }}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                              />
                              <motion.button
                                onClick={() => handleAddComment(post.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-green-600"
                              >
                                Post
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>

          {/* Trending Section */}
            <motion.div className="sticky top-24 space-y-6">
              {/* Trending Header */}
              <motion.div
                className="bg-gradient-to-r from-orange-400 to-red-500 rounded-xl shadow-lg p-6 text-white"
                variants={trendingVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="flex items-center gap-3 mb-2">
                  <FaFire className="text-2xl" />
                  <h2 className="text-2xl font-bold">Trending Now</h2>
                </div>
                <p className="text-orange-100 text-sm">Most viewed & engaged posts</p>
              </motion.div>

              {/* Trending Posts List */}
              <div className="space-y-4">
                {trendingPosts.length > 0 ? (
                  trendingPosts.map((post, index) => {
                    const stats = postsService.getPostStats(post.id);
                    return (
                      <motion.div
                        key={post.id}
                        variants={trendingVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-lg shadow-md p-4 border-l-4 border-orange-400 hover:shadow-lg transition-all cursor-pointer hover:scale-105"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-gray-800 line-clamp-2">
                              {post.message}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                              by {post.farmerName}
                            </p>
                          </div>
                          <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-bold">
                            #{index + 1}
                          </span>
                        </div>

                        <div className="flex gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <FaEye /> {stats.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaHeart className="text-red-500" /> {stats.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaComment className="text-blue-500" /> {stats.comments}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="bg-white rounded-lg shadow p-4 text-center">
                    <p className="text-gray-500 text-sm">No trending posts yet</p>
                  </div>
                )}
              </div>

              {/* Statistics Card */}
              <motion.div
                className="bg-white rounded-lg shadow-md p-4 space-y-3"
                variants={trendingVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
              >
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  📊 Feed Stats
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-700">
                    <span>Total Posts</span>
                    <span className="font-bold text-green-600">{posts.length}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Total Engagement</span>
                    <span className="font-bold text-blue-600">
                      {posts.reduce(
                        (sum, p) => sum + (postsService.getPostStats(p.id).likes || 0),
                        0
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Total Comments</span>
                    <span className="font-bold text-purple-600">
                      {posts.reduce(
                        (sum, p) => sum + (postsService.getPostStats(p.id).comments || 0),
                        0
                      )}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Refresh Button */}
              <motion.button
                onClick={loadPosts}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary w-full"
              >
                🔄 Refresh Feed
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
