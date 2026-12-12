import express from 'express';
import { db } from './prisma/db.js';
import corsMiddleware  from './server/cors.js'
import ApiRoutes from '../src/api/ApiRoutes.js';
const app = express();

app.use(express.json());
app.use(corsMiddleware);
app.use('/api', ApiRoutes);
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
