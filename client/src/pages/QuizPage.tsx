import React, { useState, useEffect } from 'react';
import { useQuiz } from '../../hooks/useQuiz';
import QuizQuestion from '../Quiz/QuizQuestion';
import QuizResults from '../Quiz/QuizResults';
import QuizTimer from '../Quiz/QuizTimer';

const QuizPage = () => {
    const { fetchQuiz, submitAnswers, quiz, loading, error } = useQuiz();
    const [userAnswers, setUserAnswers] = useState([]);
    const [quizCompleted, setQuizCompleted] = useState(false);

    useEffect(() => {
        fetchQuiz();
    }, [fetchQuiz]);

    const handleAnswerSelect = (questionIndex, answer) => {
        const updatedAnswers = [...userAnswers];
        updatedAnswers[questionIndex] = answer;
        setUserAnswers(updatedAnswers);
    };

    const handleSubmit = () => {
        submitAnswers(userAnswers);
        setQuizCompleted(true);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading quiz: {error.message}</div>;

    return (
        <div>
            <h1>Quiz Page</h1>
            {quizCompleted ? (
                <QuizResults answers={userAnswers} />
            ) : (
                <>
                    <QuizTimer />
                    {quiz.questions.map((question, index) => (
                        <QuizQuestion
                            key={index}
                            question={question}
                            questionIndex={index}
                            onAnswerSelect={handleAnswerSelect}
                        />
                    ))}
                    <button onClick={handleSubmit}>Submit Quiz</button>
                </>
            )}
        </div>
    );
};

export default QuizPage;