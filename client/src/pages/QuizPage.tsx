import React from 'react';
import useQuiz from '../hooks/useQuiz';
import QuizQuestion from '../components/Quiz/QuizQuestion';
import QuizResults from '../components/Quiz/QuizResults';
import QuizTimer from '../components/Quiz/QuizTimer';

const QuizPage: React.FC = () => {
  const { quiz, loading, error, handleAnswerChange, handleSubmit, submitted, results } = useQuiz();

  if (loading) return <main className="page-shell container"><div className="panel">Loading...</div></main>;
  if (error) return <main className="page-shell container"><div className="panel">Error loading quiz.</div></main>;
  if (!quiz) return <main className="page-shell container"><div className="panel">No quiz available.</div></main>;

  const questions = quiz.questions || [];

  return (
    <main className="page-shell container">
      <section className="panel">
        <h2>Chemistry Quiz</h2>
        {submitted && results ? (
          <QuizResults score={results.score} totalQuestions={results.total} onRetakeQuiz={() => window.location.reload()} />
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
            <button className="button" onClick={handleSubmit}>Submit Quiz</button>
          </>
        )}
      </section>
    </main>
  );
};

export default QuizPage;
