import React, { useEffect, useState } from 'react';
import { fetchBillboardArchive } from '../api/billboards';
import BillboardCard from '../components/Billboard/BillboardCard';

const ArchivePage: React.FC = () => {
  const [billboards, setBillboards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBillboards = async () => {
      try {
        const data = await fetchBillboardArchive();
        setBillboards(Array.isArray(data) ? data : []);
      } catch (_err) {
        setError('Failed to load billboards');
      } finally {
        setLoading(false);
      }
    };

    loadBillboards();
  }, []);

  if (loading) return <main className="page-shell container"><div className="panel">Loading...</div></main>;
  if (error) return <main className="page-shell container"><div className="panel">{error}</div></main>;

  return (
    <main className="page-shell container">
      <section className="panel">
        <h2>Billboard Archive</h2>
        <div className="cards-grid">
          {billboards.map((billboard: any, index: number) => (
            <BillboardCard
              key={billboard.id || billboard._id || index}
              title={billboard.title || 'Untitled'}
              date={billboard.date || `${billboard.month || ''} ${billboard.year || ''}`.trim()}
              description={billboard.description || billboard.content || ''}
              imageUrl={billboard.imageUrl || ''}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default ArchivePage;
