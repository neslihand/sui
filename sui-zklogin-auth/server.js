import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import database from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { logger } from './utils/logger.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3001',
  credentials: true
}));

app.use(express.json());
app.use(generalLimiter);

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: 'Sui zkLogin Authentication API 🚀',
    version: '1.0.0'
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Route bulunamadı' 
  });
});

const startServer = async () => {
  try {
    await database.connect();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      logger.info(`🚀 Server http://localhost:${PORT} portunda çalışıyor`);
    });
  } catch (error) {
    logger.error('Server başlatma hatası:', error);
    process.exit(1);
  }
};

startServer();