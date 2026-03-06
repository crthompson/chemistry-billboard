import { Request, Response } from 'express';
import { Quiz } from '../models/Quiz';
import { Question } from '../models/Question';

// Get all quizzes
export const getQuizzes = async (req: Request, res: Response) => {
    try {
        const quizzes = await Quiz.find();
        res.status(200).json(quizzes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching quizzes', error });
    }
};

// Get a specific quiz by ID
export const getQuizById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const quiz = await Quiz.findById(id).populate('questions');
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching quiz', error });
    }
};

// Submit quiz answers
export const submitQuiz = async (req: Request, res: Response) => {
    const { quizId, answers } = req.body;
    try {
        const quiz = await Quiz.findById(quizId).populate('questions');
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        let score = 0;
        quiz.questions.forEach((question: any, index: number) => {
            if (question.correctAnswer === answers[index]) {
                score++;
            }
        });

        res.status(200).json({ score, total: quiz.questions.length });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting quiz', error });
    }
};

// Create a new quiz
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

// Update an existing quiz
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

// Delete a quiz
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