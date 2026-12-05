import express from 'express';
import { createContact, getContacts } from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/auth.js';
import { formLimiter, verifyBotProtection } from '../middleware/security.js';
import { contactValidation } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
  .get(requireAdmin, getContacts)
  .post(formLimiter, verifyBotProtection, contactValidation, createContact);

export default router;
