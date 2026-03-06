import React from 'react';
import { useHistory } from 'react-router-dom';

const QuizStart: React.FC = () => {
    const history = useHistory();

    const handleStartQuiz = () => {
        history.push('/quiz');
    };

    return (
        <div className="quiz-start">
            <h1>Welcome to the Chemistry Quiz!</h1>
            <p>Test your knowledge and see how well you know chemistry.</p>
            <button onClick={handleStartQuiz}>Start Quiz</button>
        </div>
    );
};

export default QuizStart;