import React from 'react';
import CurrentBillboard from '../components/Billboard/CurrentBillboard';
import BillboardArchive from '../components/Billboard/BillboardArchive';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    return (
        <div>
            <h1>Welcome to the Chemistry Lab Billboard</h1>
            <CurrentBillboard />
            <h2>Previous Billboards</h2>
            <BillboardArchive />
            <div>
                <Link to="/quiz">Take the Quiz</Link>
            </div>
            <div>
                <Link to="/drawing">Enter the Drawing</Link>
            </div>
        </div>
    );
};

export default HomePage;