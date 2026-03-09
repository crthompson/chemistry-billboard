import { Router } from 'express';
import {
  getQuizzes,
  getCurrentQuiz,
  getQuizById,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  submitQuizAnswers,
} from '../controllers/quizController';
import { authenticate } from '../middleware/auth';
import adminOnly from '../middleware/adminOnly';

const router = Router();

router.get('/', getQuizzes);
router.get('/current', getCurrentQuiz);
router.get('/:id', getQuizById);
router.post('/', authenticate, adminOnly, createQuiz);
router.put('/:id', authenticate, adminOnly, updateQuiz);
router.delete('/:id', authenticate, adminOnly, deleteQuiz);
router.post('/submit', submitQuizAnswers);

export default router;
