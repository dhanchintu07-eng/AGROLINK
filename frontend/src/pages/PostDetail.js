import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import { FaArrowLeft, FaHeart, FaComment, FaPhone, FaCheckCircle } from 'react-icons/fa';

export default function PostDetail({ user, onLogout }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [blockchainData, setBlockchainData] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    fetchPostDetail();
    fetchBlockchainData();
  }, [postId]);

  const fetchPostDetail = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/posts/${postId}`
      );

      if (response.data.success) {
        setPost(response.data.post);
        setIsLiked(response.data.post.likes.includes(user?.id));
      }
    } catch (error) {
      toast.error('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const fetchBlockchainData = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/blockchain/transparency/${postId}`
      );

      if (response.data.success) {
        setBlockchainData(response.data.transparencyReport);
      }
    } catch (error) {
      // Blockchain data is optional
    }
  };

  const handleLike = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/posts/${postId}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      if (response.data.success) {
        setIsLiked(!isLiked);
        fetchPostDetail();
      }
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/posts/${postId}/comment`,
        { text: commentText },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      if (response.data.success) {
        setCommentText('');
        fetchPostDetail();
        toast.success('Comment added!');
      }
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const handleContactRequest = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/posts/${postId}/request-contact`,
        { message: 'Interested in your crops' },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      if (response.data.success) {
        toast.success('Contact request sent! 📞');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    }
  };

  const recordOnBlockchain = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/blockchain/record/${postId}`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      if (response.data.success) {
        toast.success('Post recorded on blockchain! ⛓️');
        fetchBlockchainData();
      }
    } catch (error) {
      toast.error('Failed to record on blockchain');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-gray-600 text-lg">Post not found</p>
          <motion.button
            onClick={() => navigate('/feed')}
            whileHover={{ scale: 1.05 }}
            className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Back to Feed
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/feed')}
            whileHover={{ scale: 1.1 }}
            className="text-2xl text-green-600 hover:text-green-800"
          >
            <FaArrowLeft />
          </motion.button>
          <h1 className="text-2xl font-bold text-gray-800">Post Detail</h1>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Main Content */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Image */}
          <div className="w-full h-96 bg-gray-200 overflow-hidden">
            <img
              src={post.imageUrl || 'https://via.placeholder.com/800x400?text=Farm+Produce'}
              alt={post.cropName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-6 pb-6 border-b">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {post.cropName} 🌾
                </h1>
                <p
                  className="text-lg text-gray-600 cursor-pointer hover:text-green-600"
                  onClick={() => navigate(`/farmer/${post.farmerId._id}`)}
                >
                  👨‍🌾 {post.farmerId.name}
                </p>
                <p className="text-gray-600">📍 {post.location}</p>
              </div>

              <div className="text-right">
                <div className="text-5xl font-bold text-green-600 mb-2">
                  ₹{post.pricePerKg}
                </div>
                <div className="text-gray-600">per kg</div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8 pb-8 border-b">
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Growth Stage</p>
                <p className="text-xl font-bold text-gray-800">
                  {post.growthStage === 'ready' ? '🌾 Ready' : '🌱 Growing'}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Available Quantity</p>
                <p className="text-xl font-bold text-gray-800">
                  {post.availability?.quantity || 'Enquire'} kg
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Crop Type</p>
                <p className="text-xl font-bold text-gray-800">
                  {post.cropType.toUpperCase()}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {post.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8 pb-8 border-b flex-wrap">
              <motion.button
                onClick={handleLike}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  isLiked
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-600'
                }`}
              >
                <FaHeart className={isLiked ? 'fill-current' : ''} />
                {post.likes.length} Likes
              </motion.button>

              <motion.button
                onClick={handleContactRequest}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
              >
                <FaPhone />
                Contact Farmer
              </motion.button>

              {user?.role === 'farmer' && post.farmerId._id === user?.id && (
                <motion.button
                  onClick={recordOnBlockchain}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all"
                >
                  ⛓️ Record on Blockchain
                </motion.button>
              )}
            </div>

            {/* Blockchain Info */}
            {blockchainData?.blockchain?.recorded && (
              <motion.div
                className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-green-600 text-2xl form-flex flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-purple-800 mb-2 flex items-center gap-2">
                      <span>✓ Blockchain Verified</span>
                    </h3>
                    <p className="text-sm text-gray-700 mb-3">
                      This post has been recorded on the blockchain for transparency and authenticity
                      verification.
                    </p>
                    <div className="bg-white p-3 rounded-lg text-xs text-gray-600 font-mono overflow-hidden">
                      <p className="truncate">
                        <span className="font-bold">Hash:</span> {blockchainData.blockchain.hash}
                      </p>
                      <p className="truncate">
                        <span className="font-bold">TX:</span> {blockchainData.blockchain.txHash}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Comments Section */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                💬 Comments ({post.comments.length})
              </h2>

              {/* Comment Form */}
              {user && (
                <form onSubmit={handleAddComment} className="mb-8 pb-8 border-b">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
                    >
                      Post
                    </motion.button>
                  </div>
                </form>
              )}

              {/* Comments List */}
              <div className="space-y-4">
                {post.comments.length === 0 ? (
                  <p className="text-gray-600 py-8 text-center">
                    No comments yet. Be the first to comment!
                  </p>
                ) : (
                  post.comments.map((comment, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <p className="font-bold text-gray-800 mb-1">
                        {comment.userId?.name || 'Anonymous'}
                      </p>
                      <p className="text-gray-700">{comment.text}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Info Card */}
        <motion.div
          className="bg-blue-50 border border-blue-200 rounded-xl p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-blue-800 mb-3">ℹ️ Farmer Contact Information</h3>
          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-semibold">Name:</span> {post.farmerId.name}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> {post.farmerId.phone}
            </p>
            <p>
              <span className="font-semibold">Location:</span> {post.farmerId.location}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
