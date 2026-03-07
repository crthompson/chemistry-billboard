import React from 'react';
import useQuiz from '../hooks/useQuiz';
import QuizQuestion from '../components/Quiz/QuizQuestion';
import QuizResults from '../components/Quiz/QuizResults';
import QuizTimer from '../components/Quiz/QuizTimer';

const QuizPage: React.FC = () => {
  const { quiz, loading, error, handleAnswerChange, handleSubmit, submitted, results } = useQuiz();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading quiz.</div>;
  if (!quiz) return <div>No quiz available.</div>;

  const questions = quiz.questions || [];

  return (
    <div>
      <h1>Quiz Page</h1>
      {submitted && results ? (
        <QuizResults
          score={results.score}
          totalQuestions={results.total}
          onRetakeQuiz={() => window.location.reload()}
        />
      ) : (
        <>
          <QuizTimer duration={300} onTimeUp={handleSubmit} />
          {questions.map((question: any, index: number) => (
            <QuizQuestion
              key={question._id || index}
              question={question.question}
              options={question.options || []}
              onAnswer={(answer) => handleAnswerChange(String(question._id || index), answer)}
            />
          ))}
          <button onClick={handleSubmit}>Submit Quiz</button>
        </>
      )}
    </div>
  );
};

export default QuizPage;
