import React, { useState, useEffect } from 'react';
import { createQuiz, updateQuiz } from '../../api/quizzes';
import { Quiz } from '../../types';

const QuizForm: React.FC<{ quiz?: Quiz; onSave: () => void }> = ({ quiz, onSave }) => {
    const [title, setTitle] = useState<string>(quiz ? quiz.title : '');
    const [questions, setQuestions] = useState<string[]>(
        quiz
            ? quiz.questions.map((question: any) => question.questionText || question.question || '')
            : ['']
    );

    const handleQuestionChange = (index: number, value: string) => {
        const updatedQuestions = [...questions];
        updatedQuestions[index] = value;
        setQuestions(updatedQuestions);
    };

    const addQuestion = () => {
        setQuestions([...questions, '']);
    };

    const removeQuestion = (index: number) => {
        const updatedQuestions = questions.filter((_, i) => i !== index);
        setQuestions(updatedQuestions);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const quizData = { title, questions };
        if (quiz) {
            await updateQuiz(quiz.id, quizData);
        } else {
            await createQuiz(quizData);
        }
        onSave();
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Quiz Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Questions:</label>
                {questions.map((question, index) => (
                    <div key={index}>
                        <input
                            type="text"
                            value={question}
                            onChange={(e) => handleQuestionChange(index, e.target.value)}
                            required
                        />
                        <button type="button" onClick={() => removeQuestion(index)}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={addQuestion}>Add Question</button>
            </div>
            <button type="submit">{quiz ? 'Update Quiz' : 'Create Quiz'}</button>
        </form>
    );
};

export default QuizForm;