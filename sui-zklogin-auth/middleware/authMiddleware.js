import tokenService from '../services/tokenService.js';
import { logger } from '../utils/logger.js';

export const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ 
        success: false, 
        error: 'Access token gerekli' 
      });
    }

    const result = tokenService.verifyAccessToken(token);
    if (!result.success) {
      return res.status(401).json({ 
        success: false, 
        error: result.error 
      });
    }

    req.user = result.data;
    next();
  } catch (error) {
    logger.error('Auth middleware error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Kimlik doğrulama hatası' 
    });
  }
};