import mongoose from 'mongoose';
import { OAUTH_PROVIDERS, USER_ROLES } from '../config/constants.js';

const userSchema = new mongoose.Schema({
  suiAddress: { 
    type: String, 
    required: true, 
    unique: true 
  },
  oauthProvider: { 
    type: String, 
    required: true, 
    enum: Object.values(OAUTH_PROVIDERS),
    default: OAUTH_PROVIDERS.GOOGLE
  },
  oauthId: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  name: { 
    type: String, 
    required: true 
  },
  salt: { 
    type: String, 
    required: true 
  },
  ephemeralPublicKey: { 
    type: String, 
    default: 'temp_key' 
  },
  maxEpoch: { 
    type: Number, 
    required: true 
  },
  role: { 
    type: String, 
    enum: Object.values(USER_ROLES),
    default: USER_ROLES.USER 
  },
  refreshToken: { 
    type: String, 
    default: null 
  },
  loginCount: { 
    type: Number, 
    default: 0 
  },
  lastLogin: { 
    type: Date, 
    default: Date.now 
  }
}, { 
  timestamps: true 
});

userSchema.methods.updateRefreshToken = function(refreshToken) {
  this.refreshToken = refreshToken;
  return this.save();
};

userSchema.methods.clearRefreshToken = function() {
  this.refreshToken = null;
  return this.save();
};

userSchema.methods.incrementLoginCount = function() {
  this.loginCount += 1;
  this.lastLogin = new Date();
  return this.save();
};

export default mongoose.model('User', userSchema);