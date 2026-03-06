import React, { useEffect, useState } from 'react';
import { getDrawingEntries } from '../../api/admin';
import { DrawingEntry } from '../../types';

const EntryList: React.FC = () => {
    const [entries, setEntries] = useState<DrawingEntry[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEntries = async () => {
            try {
                const data = await getDrawingEntries();
                setEntries(data);
            } catch (err) {
                setError('Failed to fetch entries');
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Drawing Entries</h2>
            <ul>
                {entries.map((entry) => (
                    <li key={entry.id}>
                        {entry.name} - {entry.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EntryList;