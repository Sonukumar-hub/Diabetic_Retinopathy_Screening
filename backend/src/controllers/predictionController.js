import { mlService } from '../services/mlService.js';
import { predictionService } from '../services/predictionService.js';
import { ApiResponse } from '../utils/apiResponse.js';

export async function handlePredict(req, res) {
  if (!req.file) return ApiResponse.error(res, 'Retinal fundus image is required.', 400);

  const hostUrl = `${req.protocol}://${req.get('host')}`;
  const mlResponse = await mlService.predictImage(req.file.path);

  const savedPrediction = await predictionService.normalizeAndPersist({
    userId: req.user._id,
    file: req.file,
    mlData: mlResponse,
    reqHost: hostUrl,
  });

  return ApiResponse.success(
    res,
    {
      result: {
        id: savedPrediction._id,
        grade: savedPrediction.grade,
        diagnosis: savedPrediction.diagnosis,
        confidence: savedPrediction.confidence,
        referable: savedPrediction.referable,
        recommendation: savedPrediction.recommendation,
        imageUrl: savedPrediction.imageUrl,
        gradcamUrl: savedPrediction.gradcamUrl,
        createdAt: savedPrediction.createdAt,
      },
    },
    'Screening analysis completed'
  );
}