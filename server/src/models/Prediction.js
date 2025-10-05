import mongoose from 'mongoose';

const PredictionSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    usdIndex: { type: Number, required: true },
    oilPrice: { type: Number, required: true },
    interestRate: { type: Number, required: true },
    predictedPrice: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Prediction = mongoose.model('Prediction', PredictionSchema);
