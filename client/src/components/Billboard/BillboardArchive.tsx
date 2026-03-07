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
        </div>
    );
};

export default BillboardArchive;