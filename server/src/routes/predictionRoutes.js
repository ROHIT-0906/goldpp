import express from 'express';
import { Prediction } from '../models/Prediction.js';
import { predictGoldPrice } from '../services/predictor.js';

const router = express.Router();

function parseNumber(value, fallback = undefined) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function parseDate(value) {
  const d = value ? new Date(value) : new Date();
  return isNaN(d.getTime()) ? new Date() : d;
}

// POST /api/predict
router.post('/predict', async (req, res) => {
  try {
    const { date, usdIndex, oilPrice, interestRate } = req.body || {};

    const parsed = {
      date: parseDate(date),
      usdIndex: parseNumber(usdIndex, 100),
      oilPrice: parseNumber(oilPrice, 85),
      interestRate: parseNumber(interestRate, 2),
    };

    for (const [key, val] of Object.entries(parsed)) {
      if (val === undefined || val === null || (typeof val === 'number' && !Number.isFinite(val))) {
        return res.status(400).json({ error: `Invalid input for ${key}` });
      }
    }

    const predictedPrice = await predictGoldPrice(parsed);

    const saved = await Prediction.create({ ...parsed, predictedPrice });

    res.json({ prediction: saved });
  } catch (err) {
    console.error('Predict error:', err);
    res.status(500).json({ error: 'Failed to generate prediction' });
  }
});

// GET /api/history?limit=50
router.get('/history', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 200);
    const items = await Prediction.find().sort({ createdAt: -1 }).limit(limit).lean();
    res.json({ items });
  } catch (err) {
    console.error('History error:', err);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Helper to also expose root-level endpoints to satisfy strict "/predict" requirement
export function bindRootRoutes(app) {
  app.post('/predict', async (req, res) => {
    req.url = '/predict';
    return router.handle(req, res);
  });
  app.get('/history', async (req, res) => {
    req.url = '/history';
    return router.handle(req, res);
  });
}

export default router;
