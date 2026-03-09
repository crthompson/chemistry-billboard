import { Router } from 'express';
import {
  getCurrentBillboard,
  getPreviousBillboards,
  createBillboard,
  updateBillboard,
  deleteBillboard,
} from '../controllers/billboardController';
import { authenticate } from '../middleware/auth';
import adminOnly from '../middleware/adminOnly';

const router = Router();

router.get('/current', getCurrentBillboard);
router.get('/previous', getPreviousBillboards);
router.post('/', authenticate, adminOnly, createBillboard);
router.put('/:id', authenticate, adminOnly, updateBillboard);
router.delete('/:id', authenticate, adminOnly, deleteBillboard);

export default router;
