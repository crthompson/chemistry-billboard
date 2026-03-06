import { Router } from 'express';
import { enterDrawing, getPreviousWinners, selectWinner } from '../controllers/drawingController';
import { authenticate } from '../middleware/auth';
import adminOnly from '../middleware/adminOnly';

const router = Router();

router.post('/enter', authenticate, enterDrawing);
router.get('/winners', getPreviousWinners);
router.post('/select-winner', authenticate, adminOnly, selectWinner);

export default router;
