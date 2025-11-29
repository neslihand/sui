import express from 'express';
import {
  initiateZKLogin,
  completeZKLogin,
  refreshToken,
  logout,
  getProfile
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authLimiter, generalLimiter } from '../middleware/rateLimiter.js';
import { validateZKLogin, validateRefreshToken } from '../middleware/validate.js';

const router = express.Router();

router.post('/zklogin/initiate', authLimiter, initiateZKLogin);
router.post('/zklogin/complete', authLimiter, validateZKLogin, completeZKLogin);
router.post('/refresh', generalLimiter, validateRefreshToken, refreshToken);
router.post('/logout', generalLimiter, logout);
router.get('/profile', authenticateToken, getProfile);

export default router;