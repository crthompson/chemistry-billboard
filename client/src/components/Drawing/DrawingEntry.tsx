import React, { useState } from 'react';
import { useDrawing } from '../../hooks/useDrawing';

const DrawingEntry: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [confirmation, setConfirmation] = useState(false);
    const { enterDrawing } = useDrawing();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await enterDrawing({ name, email });
        if (success) {
            setConfirmation(true);
        }
    };

    return (
        <div>
            <h1>Enter the Drawing</h1>
            {confirmation ? (
                <p>Thank you for entering the drawing! Good luck!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Submit</button>
                </form>
            )}
        </div>
    );
};

export default DrawingEntry;