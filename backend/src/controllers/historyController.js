import { Prediction } from '../models/Prediction.js';
import { ApiResponse } from '../utils/apiResponse.js';

export async function getHistory(req, res) {
  const records = await Prediction.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();

  const formatted = records.map((r) => ({
    id: r._id,
    grade: r.grade,
    diagnosis: r.diagnosis,
    confidence: r.confidence,
    referable: r.referable,
    recommendation: r.recommendation,
    imageUrl: r.imageUrl,
    gradcamUrl: r.gradcamUrl,
    createdAt: r.createdAt,
  }));

  return ApiResponse.success(res, { screenings: formatted }, 'History retrieved');
}

export async function getHistoryById(req, res) {
  const record = await Prediction.findOne({ _id: req.params.id, userId: req.user._id }).lean();
  if (!record) return ApiResponse.error(res, 'Record not found.', 404);

  return ApiResponse.success(res, { result: { id: record._id, ...record } }, 'Record retrieved');
}

export async function deleteHistoryById(req, res) {
  const deleted = await Prediction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) return ApiResponse.error(res, 'Record not found.', 404);

  return ApiResponse.success(res, {}, 'Record deleted');
}