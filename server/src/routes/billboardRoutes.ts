import { Router } from 'express';
import {
  getCurrentBillboard,
  getPreviousBillboards,
  createBillboard,
  updateBillboard,
  deleteBillboard,
} from '../controllers/billboardController';

const router = Router();

router.get('/current', getCurrentBillboard);
router.get('/previous', getPreviousBillboards);
router.post('/', createBillboard);
router.put('/:id', updateBillboard);
router.delete('/:id', deleteBillboard);

export default router;