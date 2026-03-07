import { useEffect, useState } from 'react';
import { fetchCurrentBillboard, fetchPreviousBillboards, createBillboard } from '../api/billboards';

const useBillboard = () => {
    const [currentBillboard, setCurrentBillboard] = useState(null);
    const [previousBillboards, setPreviousBillboards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadBillboards = async () => {
            try {
                const current = await fetchCurrentBillboard();
                const previous = await fetchPreviousBillboards();
                setCurrentBillboard(current);
                setPreviousBillboards(previous);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        loadBillboards();
    }, []);

    const addBillboard = async (billboardData: any) => {
        return createBillboard(billboardData);
    };

    return { currentBillboard, previousBillboards, loading, error, addBillboard };
};

export { useBillboard };
export default useBillboard;