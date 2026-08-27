// import { Prediction } from '../models/Prediction.js';
// import { ENV } from '../config/env.js';

// export const predictionService = {
//   async normalizeAndPersist({ userId, file, mlData, reqHost }) {
//     // 1. Convert decimal confidence (e.g. 0.6632) to percentage scale (66.32)
//     let normalizedConfidence = mlData.confidence;
//     if (normalizedConfidence <= 1.0) {
//       normalizedConfidence = Number((normalizedConfidence * 100).toFixed(2));
//     }

//     // 2. Build image URL and Grad-CAM asset URL
//     const imageUrl = `${reqHost}/uploads/${file.filename}`;
    
//     // Construct full gradcam URL using the ML Service origin
//     const mlBase = ENV.ML_SERVICE_URL || 'http://127.0.0.1:8000';
//     const gradcamUrl = mlData.gradcam_url
//       ? `${mlBase}${mlData.gradcam_url}`
//       : `${reqHost}/results/placeholder_cam.jpg`;

//     // 3. Persist into MongoDB matching predictionSchema exactly
//     const prediction = await Prediction.create({
//       userId,
//       originalFilename: file.originalname,
//       imageUrl,
//       gradcamUrl,
//       grade: mlData.grade,
//       diagnosis: mlData.diagnosis,
//       confidence: normalizedConfidence,
//       referable: mlData.referable,
//       recommendation: mlData.recommendation,
//       modelVersion: 'EfficientNetV2-S',
//     });

//     return prediction;
//   },
// };



import { Prediction } from '../models/Prediction.js';
import { ENV } from '../config/env.js';

export const predictionService = {
  async normalizeAndPersist({ userId, file, mlData, reqHost }) {
    // 1. Scale decimal confidence (e.g. 0.7227 -> 72.27)
    let rawConfidence = typeof mlData.confidence === 'number' ? mlData.confidence : 0;
    let normalizedConfidence = rawConfidence <= 1.0 
      ? Number((rawConfidence * 100).toFixed(2)) 
      : rawConfidence;

    // 2. Ensure imageUrl points to Express upload directory
    const imageUrl = `${reqHost}/uploads/${file.filename}`;
    
    // 3. Ensure gradcamUrl resolves to the FastAPI port (http://localhost:8000)
    const mlBase = ENV.ML_SERVICE_URL || 'http://localhost:8000';
    let gradcamUrl = imageUrl; // fallback to original if generation fails

    if (mlData.gradcam_url) {
      gradcamUrl = mlData.gradcam_url.startsWith('http')
        ? mlData.gradcam_url
        : `${mlBase}${mlData.gradcam_url}`;
    }

    // 4. Save document to MongoDB matching Prediction schema
    const prediction = await Prediction.create({
      userId,
      originalFilename: file.originalname,
      imageUrl,
      gradcamUrl,
      grade: typeof mlData.grade === 'number' ? mlData.grade : 0,
      diagnosis: mlData.diagnosis || 'Undetermined',
      confidence: normalizedConfidence,
      referable: Boolean(mlData.referable),
      recommendation: mlData.recommendation || 'Routine follow-up',
      modelVersion: 'EfficientNetV2-S',
    });

    return prediction;
  },
};