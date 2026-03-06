import { useState, useEffect } from 'react';
import { fetchQuiz, submitQuizAnswers } from '../api/quizzes';

const useQuiz = (quizId) => {
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userAnswers, setUserAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [results, setResults] = useState(null);

    useEffect(() => {
        const loadQuiz = async () => {
            try {
                const fetchedQuiz = await fetchQuiz(quizId);
                setQuiz(fetchedQuiz);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        loadQuiz();
    }, [quizId]);

    const handleAnswerChange = (questionId, answer) => {
        setUserAnswers((prevAnswers) => ({
            ...prevAnswers,
            [questionId]: answer,
        }));
    };

    const handleSubmit = async () => {
        try {
            const result = await submitQuizAnswers(quizId, userAnswers);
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