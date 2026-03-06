import { Quiz } from '../models/Quiz';
import { Question } from '../models/Question';

export const createQuiz = async (quizData: Omit<Quiz, 'id'>) => {
    const quiz = new Quiz(quizData);
    await quiz.save();
    return quiz;
};

export const getQuizById = async (quizId: string) => {
    return await Quiz.findById(quizId).populate('questions');
};

export const getAllQuizzes = async () => {
    return await Quiz.find().populate('questions');
};

export const updateQuiz = async (quizId: string, quizData: Partial<Quiz>) => {
    return await Quiz.findByIdAndUpdate(quizId, quizData, { new: true });
};

export const deleteQuiz = async (quizId: string) => {
    return await Quiz.findByIdAndDelete(quizId);
};

export const addQuestionToQuiz = async (quizId: string, questionData: Omit<Question, 'id'>) => {
    const question = new Question(questionData);
    await question.save();
    await Quiz.findByIdAndUpdate(quizId, { $push: { questions: question._id } });
    return question;
};

export const removeQuestionFromQuiz = async (quizId: string, questionId: string) => {
    await Question.findByIdAndDelete(questionId);
    return await Quiz.findByIdAndUpdate(quizId, { $pull: { questions: questionId } });
};