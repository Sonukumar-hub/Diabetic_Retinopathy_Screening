import { Router } from 'express';
import { getHistory, getHistoryById, deleteHistoryById } from '../controllers/historyController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(getHistory));
router.get('/:id', asyncHandler(getHistoryById));
router.delete('/:id', asyncHandler(deleteHistoryById));

export default router;