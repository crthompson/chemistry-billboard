import React, { useEffect, useState } from 'react';
import { fetchBillboardArchive } from '../api/billboards';
import BillboardCard from '../components/Billboard/BillboardCard';

const ArchivePage: React.FC = () => {
    const [billboards, setBillboards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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
            <h1>Billboard Archive</h1>
            <div>
                {billboards.map((billboard) => (
                    <BillboardCard key={billboard.id} billboard={billboard} />
                ))}
            </div>
        </div>
    );
};

export default ArchivePage;