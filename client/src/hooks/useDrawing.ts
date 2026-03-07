import { useState, useEffect } from 'react';
import { fetchDrawingEntries, submitDrawingEntry } from '../api/drawings';

const useDrawing = () => {
  const [drawings, setDrawings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);
  const [entryStatus, setEntryStatus] = useState<string | null>(null);

  useEffect(() => {
    const loadDrawings = async () => {
      try {
        const data = await fetchDrawingEntries();
        setDrawings(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadDrawings();
  }, []);

  const enterDrawing = async (entryData: any) => {
    setLoading(true);
    setEntryStatus(null);
    try {
      await submitDrawingEntry(entryData);
      setEntryStatus('success');
      return true;
    } catch (err) {
      setEntryStatus('error');
      setError(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    drawings,
    loading,
    error,
    entryStatus,
    confirmation: entryStatus === 'success',
    enterDrawing,
  };
};

export { useDrawing };
export default useDrawing;
