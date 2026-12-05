import express from 'express';
import {
  createQuote,
  downloadQuoteDrawing,
  getQuotes,
} from '../controllers/quoteController.js';
import { requireAdmin } from '../middleware/auth.js';
import {
  formLimiter,
  validateObjectId,
  verifyBotProtection,
} from '../middleware/security.js';
import { handleDrawingUpload } from '../middleware/upload.js';
import { quoteValidation } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
  .get(requireAdmin, getQuotes)
  .post(
    formLimiter,
    handleDrawingUpload,
    verifyBotProtection,
    quoteValidation,
    createQuote
  );

router.get('/:id/drawing', requireAdmin, validateObjectId, downloadQuoteDrawing);

export default router;
