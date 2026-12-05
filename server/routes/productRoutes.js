import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/security.js';
import { productUpdateValidation, productValidation } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(requireAdmin, productValidation, createProduct);

router.route('/:id')
  .get(validateObjectId, getProductById)
  .put(requireAdmin, validateObjectId, productUpdateValidation, updateProduct)
  .delete(requireAdmin, validateObjectId, deleteProduct);

export default router;
