import React, { useEffect, useState } from 'react';
import { fetchBillboardArchive } from '../../api/billboards';
import BillboardCard from './BillboardCard';

const BillboardArchive: React.FC = () => {
    const [billboards, setBillboards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadBillboards = async () => {
            try {
                const data = await fetchBillboardArchive();
                setBillboards(data);
            } catch (err) {
                setError('Failed to load billboards');
            } finally {
                setLoading(false);
            }
        };

        loadBillboards();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Billboard Archive</h2>
            <div className="billboard-archive">
                {billboards.map((billboard) => (
                    <BillboardCard key={billboard.id} billboard={billboard} />
                ))}
            </div>
        </div>
    );
};

export default BillboardArchive;