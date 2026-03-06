import { useState, useEffect } from 'react';
import { fetchDrawings, submitDrawingEntry } from '../api/drawings';

const useDrawing = () => {
    const [drawings, setDrawings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [entryStatus, setEntryStatus] = useState(null);

    useEffect(() => {
        const loadDrawings = async () => {
            try {
                const data = await fetchDrawings();
                setDrawings(data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        loadDrawings();
    }, []);

    const enterDrawing = async (entryData) => {
        setLoading(true);
        setEntryStatus(null);
        try {
            await submitDrawingEntry(entryData);
            setEntryStatus('success');
        } catch (err) {
            setEntryStatus('error');
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return {
        drawings,
        loading,
        error,
        entryStatus,
        enterDrawing,
    };
};

export default useDrawing;