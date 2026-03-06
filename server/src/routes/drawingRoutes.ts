import { Router } from 'express';
import { 
    enterDrawing, 
    getPreviousWinners, 
    selectWinner 
} from '../controllers/drawingController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

// Route to enter the drawing
router.post('/enter', authenticate, enterDrawing);

// Route to get previous winners
router.get('/winners', getPreviousWinners);

// Route for admin to select a winner
router.post('/select-winner', adminOnly, selectWinner);

export default router;