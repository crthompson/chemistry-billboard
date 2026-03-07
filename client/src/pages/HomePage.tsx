import React from 'react';
import { Link } from 'react-router-dom';
import CurrentBillboard from '../components/Billboard/CurrentBillboard';
import BillboardArchive from '../components/Billboard/BillboardArchive';

const HomePage: React.FC = () => {
  return (
    <main className="page-shell container">
      <section className="hero">
        <div>
          <p className="hero-kicker">Welcome Wildcats</p>
          <h2>Explore chemistry in everyday life</h2>
          <p>
            Monthly billboard highlights, quick learning quizzes, and prize drawings for Weber State
            chemistry students.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/quiz">Take Quiz</Link>
            <Link className="button button-secondary" to="/drawing">Enter Drawing</Link>
          </div>
        </div>
      </section>

      <section className="content-grid">
        <article className="panel">
          <h3>Current Billboard</h3>
          <CurrentBillboard />
        </article>

        <article className="panel">
          <h3>Archive</h3>
          <BillboardArchive />
          <p><Link to="/archive">View full archive →</Link></p>
        </article>
      </section>
    </main>
  );
};

export default HomePage;
