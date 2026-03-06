import { Request, Response } from 'express';
import Quiz from '../models/Quiz';

export const getQuizzes = async (_req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.find();
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quizzes', error });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz', error });
  }
};

export const submitQuizAnswers = async (req: Request, res: Response) => {
  const { quizId, answers } = req.body as { quizId: string; answers: string[] };

  try {
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const questions = (quiz as any).questions || [];
    let score = 0;

    questions.forEach((question: any, index: number) => {
      if (question.correctAnswer === answers?.[index]) {
        score += 1;
      }
    });

    res.status(200).json({ score, total: questions.length });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting quiz', error });
  }
};

export const createQuiz = async (req: Request, res: Response) => {
  const { title, questions } = req.body;
  try {
    const newQuiz = new Quiz({ title, questions });
    await newQuiz.save();
    res.status(201).json(newQuiz);
  } catch (error) {
    res.status(500).json({ message: 'Error creating quiz', error });
  }
};

export const updateQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, questions } = req.body;
  try {
    const updatedQuiz = await Quiz.findByIdAndUpdate(id, { title, questions }, { new: true });
    if (!updatedQuiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.status(200).json(updatedQuiz);
  } catch (error) {
    res.status(500).json({ message: 'Error updating quiz', error });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const deletedQuiz = await Quiz.findByIdAndDelete(id);
    if (!deletedQuiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.status(200).json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting quiz', error });
  }
};
