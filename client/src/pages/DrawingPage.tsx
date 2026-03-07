import React from 'react';
import DrawingEntry from '../components/Drawing/DrawingEntry';
import PreviousWinners from '../components/Drawing/PreviousWinners';

const DrawingPage: React.FC = () => {
    return (
        <div>
            <h1>Enter the Drawing</h1>
            <DrawingEntry />
            <PreviousWinners />
        </div>
    );
};

export default DrawingPage;