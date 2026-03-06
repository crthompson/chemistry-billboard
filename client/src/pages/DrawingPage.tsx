import React, { useState } from 'react';
import { useDrawing } from '../hooks/useDrawing';
import DrawingEntry from '../components/Drawing/DrawingEntry';
import DrawingConfirmation from '../components/Drawing/DrawingConfirmation';

const DrawingPage: React.FC = () => {
    const { enterDrawing, confirmation } = useDrawing();
    const [entryData, setEntryData] = useState(null);

    const handleEntrySubmit = (data) => {
        enterDrawing(data);
        setEntryData(data);
    };

    return (
        <div>
            <h1>Enter the Drawing</h1>
            {confirmation ? (
                <DrawingConfirmation entryData={entryData} />
            ) : (
                <DrawingEntry onSubmit={handleEntrySubmit} />
            )}
        </div>
    );
};

export default DrawingPage;