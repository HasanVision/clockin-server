import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Smart Agri API is running',
  });
});

app.get('/api/whatsapp/flow', (_req, res) => {
  res.json({
    success: true,
    message: 'Flow endpoint is reachable',
  });
});

app.post('/api/whatsapp/flow', (req, res) => {
  console.log('Incoming WhatsApp Flow request:');
  console.dir(req.body, { depth: null });

  res.status(200).json({
    success: true,
    received: req.body,
  });
});

export default app;