import express from 'express';
import {
  getBlogPosts,
  getBlogById,
  getBlogBySlug,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../controllers/blogController.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/security.js';
import { blogUpdateValidation, blogValidation } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
  .get(getBlogPosts)
  .post(requireAdmin, blogValidation, createBlogPost);

router.route('/slug/:slug')
  .get(getBlogBySlug);

router.route('/:id')
  .get(validateObjectId, getBlogById)
  .put(requireAdmin, validateObjectId, blogUpdateValidation, updateBlogPost)
  .delete(requireAdmin, validateObjectId, deleteBlogPost);

export default router;
