import { useState, useEffect } from 'react';
import { fetchQuiz, submitQuizAnswers } from '../api/quizzes';

type QuizData = {
  _id?: string;
  id?: string;
  questions?: Array<{ _id?: string; question: string; options: string[] }>;
};

const useQuiz = (quizId?: string) => {
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<{ score: number; total: number } | null>(null);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const fetchedQuiz = await fetchQuiz(quizId);
        setQuiz(fetchedQuiz || null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadQuiz();
  }, [quizId]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: answer,
    }));
  };

  const handleSubmit = async () => {
    try {
      const id = quiz?._id || quiz?.id || quizId;
      if (!id) throw new Error('No quiz id available');
      const result = await submitQuizAnswers(id, userAnswers);
      setResults(result);
      setSubmitted(true);
    } catch (err) {
      setError(err);
    }
  };

  return {
    quiz,
    loading,
    error,
    userAnswers,
    handleAnswerChange,
    handleSubmit,
    submitted,
    results,
  };
};

export default useQuiz;
