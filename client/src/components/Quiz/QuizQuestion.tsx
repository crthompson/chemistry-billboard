import React from 'react';

interface QuizQuestionProps {
    question: string;
    options: string[];
    onAnswer: (answer: string) => void;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({ question, options, onAnswer }) => {
    return (
        <div className="quiz-question">
            <h2>{question}</h2>
            <ul>
                {options.map((option, index) => (
                    <li key={index}>
                        <button onClick={() => onAnswer(option)}>{option}</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default QuizQuestion;