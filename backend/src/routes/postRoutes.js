import express from 'express';
import {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
  addComment,
  requestContact,
  getMyPosts,
} from '../controllers/postController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllPosts);
router.get('/:postId', getPostById);

// Protected routes
router.post('/create', authMiddleware, createPost);
router.get('/my/posts', authMiddleware, getMyPosts);
router.put('/:postId', authMiddleware, updatePost);
router.delete('/:postId', authMiddleware, deletePost);
router.post('/:postId/like', authMiddleware, likePost);
router.post('/:postId/comment', authMiddleware, addComment);
router.post('/:postId/request-contact', authMiddleware, requestContact);

export default router;
