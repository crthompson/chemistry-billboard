import React, { useEffect, useState } from 'react';
import { fetchBillboards, deleteBillboard } from '../api/admin';
import { Billboard } from '../types';
import './AdminPage.css';

const AdminPage: React.FC = () => {
    const [billboards, setBillboards] = useState<Billboard[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadBillboards = async () => {
            try {
                const data = await fetchBillboards();
                setBillboards(Array.isArray(data) ? data : []);
            } catch (err) {
                setError('Failed to fetch billboards');
            } finally {
                setLoading(false);
            }
        };

        loadBillboards();
    }, []);

    const handleDelete = async (id: string) => {
        try {
            await deleteBillboard(id);
            setBillboards(billboards.filter((billboard: any) => (billboard.id || billboard._id) !== id));
        } catch (err) {
            setError('Failed to delete billboard');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="admin-page">
            <h1>Admin Dashboard</h1>
            <h2>Manage Billboards</h2>
            <ul>
                {billboards.map((billboard: any) => {
                    const billboardId = billboard.id || billboard._id;
                    return (
                        <li key={billboardId}>
                            <span>{billboard.title}</span>
                            <button onClick={() => handleDelete(billboardId)}>Delete</button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default AdminPage;