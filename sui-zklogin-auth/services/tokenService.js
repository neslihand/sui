import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { TOKEN_TYPES } from '../config/constants.js';
import { logger } from '../utils/logger.js';

class TokenService {
  generateTokens(user) {
    const accessToken = jwt.sign(
      { 
        userId: user._id, 
        email: user.email,
        suiAddress: user.suiAddress,
        type: TOKEN_TYPES.ACCESS 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN }
    );

    const refreshToken = jwt.sign(
      { 
        userId: user._id,
        type: TOKEN_TYPES.REFRESH 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
    );

    return { accessToken, refreshToken };
  }

  verifyAccessToken(token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded.type !== TOKEN_TYPES.ACCESS) {
        throw new Error('Invalid token type');
      }
      return { success: true, data: decoded };
    } catch (error) {
      logger.error('Token verification failed:', error.message);
      return { success: false, error: 'Geçersiz access token' };
    }
  }

  async refreshTokens(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
      if (decoded.type !== TOKEN_TYPES.REFRESH) {
        throw new Error('Invalid token type');
      }

      const user = await User.findById(decoded.userId);
      if (!user || user.refreshToken !== refreshToken) {
        throw new Error('Invalid refresh token');
      }

      const newTokens = this.generateTokens(user);
      await user.updateRefreshToken(newTokens.refreshToken);

      return { success: true, tokens: newTokens };
    } catch (error) {
      logger.error('Refresh token error:', error.message);
      return { success: false, error: 'Geçersiz refresh token' };
    }
  }
}

export default new TokenService();