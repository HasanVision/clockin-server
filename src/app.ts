import express from 'express';
import { db } from './prisma/db.js';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Smart Agri API is running test new deploymnet',
  });
});

(async () => {
  try {
    await db.connect();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
})();

export default app;
