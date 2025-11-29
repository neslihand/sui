import { zkLogin } from '@mysten/zklogin';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import { OAUTH_PROVIDERS } from '../config/constants.js';
import { logger } from '../utils/logger.js';

class ZKLoginService {
  constructor() {
    this.googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  }

  async verifyGoogleToken(idToken) {
    try {
      const ticket = await this.googleClient.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      
      const payload = ticket.getPayload();
      return { 
        success: true, 
        data: {
          email: payload.email,
          name: payload.name,
          oauthId: payload.sub,
          emailVerified: payload.email_verified
        }
      };
    } catch (error) {
      logger.error('Google token verification failed:', error);
      return { success: false, error: 'Geçersiz Google token' };
    }
  }

  async generateZKAddress(oauthId) {
    try {
      const address = await zkLogin.getZkLoginAddress({
        oauthProvider: OAUTH_PROVIDERS.GOOGLE,
        oauthId: oauthId,
        salt: process.env.ZKLOGIN_SALT,
        maxEpoch: parseInt(process.env.ZKLOGIN_MAX_EPOCH)
      });
      
      return { success: true, address };
    } catch (error) {
      logger.error('ZK address generation failed:', error);
      return { success: false, error: 'zkLogin adresi oluşturulamadı' };
    }
  }

  async findOrCreateUser(oauthData, zkAddress) {
    try {
      let user = await User.findOne({ oauthId: oauthData.oauthId });
      let isNewUser = false;

      if (user) {
        await user.incrementLoginCount();
      } else {
        user = new User({
          suiAddress: zkAddress,
          oauthProvider: OAUTH_PROVIDERS.GOOGLE,
          oauthId: oauthData.oauthId,
          email: oauthData.email,
          name: oauthData.name,
          salt: process.env.ZKLOGIN_SALT,
          maxEpoch: Date.now() + parseInt(process.env.ZKLOGIN_MAX_EPOCH)
        });
        await user.save();
        isNewUser = true;
      }

      return { success: true, user, isNewUser };
    } catch (error) {
      logger.error('User find/create error:', error);
      return { success: false, error: 'Kullanıcı işlemi başarısız' };
    }
  }

  async completeZKLogin(idToken) {
    try {
      const googleResult = await this.verifyGoogleToken(idToken);
      if (!googleResult.success) return googleResult;

      const addressResult = await this.generateZKAddress(googleResult.data.oauthId);
      if (!addressResult.success) return addressResult;

      const userResult = await this.findOrCreateUser(googleResult.data, addressResult.address);
      if (!userResult.success) return userResult;

      return { 
        success: true, 
        user: userResult.user, 
        zkAddress: addressResult.address,
        isNewUser: userResult.isNewUser
      };
    } catch (error) {
      logger.error('ZKLogin completion error:', error);
      return { success: false, error: 'zkLogin işlemi başarısız' };
    }
  }

  getZKConfig() {
    return {
      googleClientId: process.env.GOOGLE_CLIENT_ID,
      salt: process.env.ZKLOGIN_SALT,
      maxEpoch: process.env.ZKLOGIN_MAX_EPOCH,
      network: process.env.SUI_NETWORK
    };
  }
}

export default new ZKLoginService();