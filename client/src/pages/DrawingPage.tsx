import React from 'react';
import DrawingEntry from '../components/Drawing/DrawingEntry';
import PreviousWinners from '../components/Drawing/PreviousWinners';

const DrawingPage: React.FC = () => {
  return (
    <main className="page-shell container">
      <section className="content-grid">
        <article className="panel">
          <h2>Prize Drawing Entry</h2>
          <DrawingEntry />
        </article>
        <article className="panel">
          <h2>Previous Winners</h2>
          <PreviousWinners />
        </article>
      </section>
    </main>
  );
};

export default DrawingPage;
