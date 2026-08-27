import { Router } from 'express';
import { handlePredict } from '../controllers/predictionController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.post('/', authenticate, uploadSingleImage, asyncHandler(handlePredict));
export default router;