import express from 'express';
import { createSubscriber, getSubscribers } from '../controllers/subscriberController.js';
import { requireAdmin } from '../middleware/auth.js';
import { formLimiter, verifyBotProtection } from '../middleware/security.js';
import { subscriberValidation } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
  .get(requireAdmin, getSubscribers)
  .post(formLimiter, verifyBotProtection, subscriberValidation, createSubscriber);

export default router;
