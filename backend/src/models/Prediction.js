import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    originalFilename: { type: String, required: true },
    imageUrl: { type: String, required: true },
    gradcamUrl: { type: String, required: true },
    grade: { type: Number, required: true, min: 0, max: 4 },
    diagnosis: { type: String, required: true },
    confidence: { type: Number, required: true, min: 0, max: 100 },
    referable: { type: Boolean, required: true },
    recommendation: { type: String, required: true },
    modelVersion: { type: String, default: 'EfficientNetV2-S' },
  },
  { timestamps: true }
);

predictionSchema.index({ userId: 1, createdAt: -1 });

export const Prediction = mongoose.model('Prediction', predictionSchema);