import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

class Database {
  async connect() {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      logger.info('✅ MongoDB bağlandı');
    } catch (error) {
      logger.error('❌ MongoDB bağlantı hatası:', error);
      process.exit(1);
    }
  }
}

export default new Database();