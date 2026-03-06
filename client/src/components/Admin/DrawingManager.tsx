import React, { useEffect, useState } from 'react';
import { getDrawingEntries, deleteDrawingEntry } from '../../api/drawings';
import { DrawingEntry } from '../../types';
import './DrawingManager.css';

const DrawingManager: React.FC = () => {
    const [entries, setEntries] = useState<DrawingEntry[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchEntries = async () => {
            try {
                const data = await getDrawingEntries();
                setEntries(data);
            } catch (error) {
                console.error('Error fetching drawing entries:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, []);

    const handleDelete = async (id: string) => {
        try {
            await deleteDrawingEntry(id);
            setEntries(entries.filter(entry => entry.id !== id));
        } catch (error) {
            console.error('Error deleting drawing entry:', error);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="drawing-manager">
            <h2>Drawing Entries</h2>
            <ul>
                {entries.map(entry => (
                    <li key={entry.id}>
                        <span>{entry.name} - {entry.email}</span>
                        <button onClick={() => handleDelete(entry.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DrawingManager;