import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from '../middleware/auth.js';
import { sendServerError } from '../utils/errorResponse.js';

const timingSafeEqualString = (a, b) => {
  const hashA = crypto.createHash('sha256').update(String(a)).digest();
  const hashB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
};

export const loginAdmin = async (req, res) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminHash = process.env.ADMIN_PASSWORD_HASH?.trim();
    const adminPlain = process.env.NODE_ENV !== 'production' ? process.env.ADMIN_PASSWORD : '';

    if (!adminEmail || (!adminHash && !adminPlain)) {
      return res.status(503).json({
        success: false,
        message: 'Admin login is not configured on the server.',
      });
    }

    const { email, password } = req.body;
    const emailMatches = timingSafeEqualString(String(email).trim().toLowerCase(), adminEmail);
    const passwordMatches = adminHash
      ? await bcrypt.compare(String(password), adminHash)
      : timingSafeEqualString(String(password), adminPlain);

    if (!emailMatches || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = jwt.sign({ email: adminEmail, role: 'admin' }, getJwtSecret(), {
      expiresIn: '12h',
    });

    const isProd = process.env.NODE_ENV === 'production';
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      maxAge: 12 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      user: { email: adminEmail, role: 'admin' },
    });
  } catch (error) {
    return sendServerError(res, 'Server error during login.', error);
  }
};

export const logoutAdmin = (_req, res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
  });
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};

export const getCurrentAdmin = (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.admin,
  });
};
