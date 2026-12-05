import express from 'express';
import { getCurrentAdmin, loginAdmin, logoutAdmin } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/auth.js';
import { authLimiter } from '../middleware/security.js';
import { loginValidation } from '../middleware/validate.js';

const router = express.Router();

router.post('/login', authLimiter, loginValidation, loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', requireAdmin, getCurrentAdmin);

export default router;
