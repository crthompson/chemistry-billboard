import React from 'react';
import { useLocation } from 'react-router-dom';

const DrawingConfirmation: React.FC = () => {
    const location = useLocation<{ name?: string; email?: string } | undefined>();
    const name = location.state?.name;
    const email = location.state?.email;

    return (
        <div className="drawing-confirmation">
            <h1>Thank You for Entering the Drawing!</h1>
            <p>Your entry has been successfully submitted.</p>
            {name && <p>Name: {name}</p>}
            {email && <p>Email: {email}</p>}
            <p>Good luck! Winners will be announced at the end of the month.</p>
        </div>
    );
};

export default DrawingConfirmation;