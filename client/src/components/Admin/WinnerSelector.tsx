import React, { useEffect, useState } from 'react';
import { getDrawingEntries, selectWinner } from '../../api/admin';

const WinnerSelector: React.FC = () => {
    const [entries, setEntries] = useState<any[]>([]);
    const [winner, setWinner] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchEntries = async () => {
            const data = await getDrawingEntries();
            setEntries(data);
            setLoading(false);
        };

        fetchEntries();
    }, []);

    const handleSelectWinner = async () => {
        const selectedWinner = await selectWinner();
        setWinner(selectedWinner?.winner?.name || selectedWinner?.name || null);
    };

    return (
        <div>
            <h2>Select a Winner</h2>
            {loading ? (
                <p>Loading entries...</p>
            ) : (
                <div>
                    <ul>
                        {entries.map((entry) => (
                            <li key={entry.id}>{entry.name}</li>
                        ))}
                    </ul>
                    <button onClick={handleSelectWinner}>Select Winner</button>
                    {winner && <p>Winner: {winner}</p>}
                </div>
            )}
        </div>
    );
};

export default WinnerSelector;