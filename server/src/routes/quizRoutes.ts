import { Router } from 'express';
import {
  getQuizzes,
  getQuizById,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  submitQuizAnswers,
} from '../controllers/quizController';

const router = Router();

// Route to get all quizzes
router.get('/', getQuizzes);

// Route to get a specific quiz by ID
router.get('/:id', getQuizById);

// Route to create a new quiz
router.post('/', createQuiz);

// Route to update an existing quiz
router.put('/:id', updateQuiz);

// Route to delete a quiz
router.delete('/:id', deleteQuiz);

// Route to submit quiz answers
router.post('/submit', submitQuizAnswers);

export default router;