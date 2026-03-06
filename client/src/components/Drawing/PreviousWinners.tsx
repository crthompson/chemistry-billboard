import React, { useEffect, useState } from 'react';
import { getPreviousWinners } from '../../api/drawings';
import './PreviousWinners.css';

const PreviousWinners: React.FC = () => {
    const [winners, setWinners] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWinners = async () => {
            try {
                const data = await getPreviousWinners();
                setWinners(data);
            } catch (err) {
                setError('Failed to fetch previous winners.');
            } finally {
                setLoading(false);
            }
        };

        fetchWinners();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="previous-winners">
            <h2>Previous Winners</h2>
            <ul>
                {winners.map((winner, index) => (
                    <li key={index}>
                        {winner.name} - {winner.date}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PreviousWinners;