/**
 * @typedef {Object} PredictionResult
 * @property {string} id
 * @property {number} grade
 * @property {string} diagnosis
 * @property {number} confidence
 * @property {boolean} referable
 * @property {string} recommendation
 * @property {string} imageUrl
 * @property {string} gradcamUrl
 * @property {string} createdAt
 */

export const MODEL_METADATA = {
  name: 'EfficientNetV2-S',
  inputResolution: '512x512',
  modality: 'RGB Fundus Photography',
};