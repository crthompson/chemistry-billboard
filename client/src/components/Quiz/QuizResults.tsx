import React from 'react';

interface QuizResultsProps {
    score: number;
    totalQuestions: number;
    onRetakeQuiz: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({ score, totalQuestions, onRetakeQuiz }) => {
    return (
        <div className="quiz-results">
            <h2>Quiz Results</h2>
            <p>
                You scored {score} out of {totalQuestions}.
            </p>
            <button onClick={onRetakeQuiz}>Retake Quiz</button>
        </div>
    );
};

export default QuizResults;