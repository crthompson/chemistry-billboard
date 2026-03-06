import { Router } from 'express';
import authRoutes from './authRoutes';
import billboardRoutes from './billboardRoutes';
import quizRoutes from './quizRoutes';
import drawingRoutes from './drawingRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/billboards', billboardRoutes);
router.use('/quizzes', quizRoutes);
router.use('/drawings', drawingRoutes);

export default router;
