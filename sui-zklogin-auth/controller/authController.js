import zkLoginService from '../services/zkloginService.js';
import tokenService from '../services/tokenService.js';
import User from '../models/User.js';
import { logger } from '../utils/logger.js';

export const initiateZKLogin = async (req, res) => {
  try {
    const config = zkLoginService.getZKConfig();
    res.json({
      success: true,
      data: config
    });
  } catch (error) {
    logger.error('Initiate error:', error);
    res.status(500).json({ success: false, error: 'Başlatma hatası' });
  }
};

export const completeZKLogin = async (req, res) => {
  try {
    const { idToken } = req.body;
    
    if (!idToken) {
      return res.status(400).json({ success: false, error: 'ID token gerekli' });
    }

    const result = await zkLoginService.completeZKLogin(idToken);
    if (!result.success) {
      return res.status(401).json(result);
    }

    const tokens = tokenService.generateTokens(result.user);
    await result.user.updateRefreshToken(tokens.refreshToken);

    logger.info(`Login successful: ${result.user.email}`);

    res.json({
      success: true,
      data: {
        user: {
          id: result.user._id,
          suiAddress: result.user.suiAddress,
          email: result.user.email,
          name: result.user.name,
          role: result.user.role
        },
        tokens,
        isNewUser: result.isNewUser
      }
    });
  } catch (error) {
    logger.error('Complete login error:', error);
    res.status(500).json({ success: false, error: 'Giriş hatası' });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({ success: false, error: 'Refresh token gerekli' });
    }

    const result = await tokenService.refreshTokens(refreshToken);
    
    if (!result.success) {
      return res.status(401).json(result);
    }

    res.json({ 
      success: true, 
      data: { tokens: result.tokens } 
    });
  } catch (error) {
    logger.error('Refresh token error:', error);
    res.status(500).json({ success: false, error: 'Token yenileme hatası' });
  }
};

export const logout = async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (userId) {
      const user = await User.findById(userId);
      if (user) {
        await user.clearRefreshToken();
      }
    }

    logger.info(`Logout: ${userId}`);
    res.json({ success: true, message: 'Çıkış yapıldı' });
  } catch (error) {
    logger.error('Logout error:', error);
    res.status(500).json({ success: false, error: 'Çıkış hatası' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'Kullanıcı bulunamadı' });
    }

    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    logger.error('Get profile error:', error);
    res.status(500).json({ success: false, error: 'Profil getirme hatası' });
  }
};