import React, { useEffect, useState } from 'react';
import { fetchCurrentBillboard } from '../../api/billboards';
import './CurrentBillboard.css';

const CurrentBillboard: React.FC = () => {
    const [billboard, setBillboard] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getBillboard = async () => {
            try {
                const data = await fetchCurrentBillboard();
                setBillboard(data);
            } catch (err) {
                setError('Failed to load current billboard.');
            } finally {
                setLoading(false);
            }
        };

        getBillboard();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="current-billboard">
            <h2>{billboard.title}</h2>
            {billboard.imageUrl && <img src={billboard.imageUrl} alt={billboard.title} />}
            <p>{billboard.description || billboard.content}</p>
        </div>
    );
};

export default CurrentBillboard;