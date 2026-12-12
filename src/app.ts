import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Smart Agri API is running test new deploymnet',
  });
});



export default app;