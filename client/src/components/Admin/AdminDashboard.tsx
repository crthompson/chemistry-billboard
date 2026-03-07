import React, { useEffect, useState } from 'react';
import { fetchCurrentBillboard, fetchPreviousBillboards } from '../../api/billboards';
import { fetchQuizzes, fetchDrawings } from '../../api/admin';
import { Billboard } from '../../types';
import './AdminDashboard.css';

const AdminDashboard: React.FC = () => {
    const [currentBillboard, setCurrentBillboard] = useState<Billboard | null>(null);
    const [previousBillboards, setPreviousBillboards] = useState<Billboard[]>([]);
    const [quizzes, setQuizzes] = useState<any[]>([]);
    const [drawings, setDrawings] = useState<any[]>([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const current = await fetchCurrentBillboard();
                const previous = await fetchPreviousBillboards();
                const quizzesData = await fetchQuizzes();
                const drawingsData = await fetchDrawings();

                setCurrentBillboard(current || null);
                setPreviousBillboards(Array.isArray(previous) ? previous : []);
                setQuizzes(Array.isArray(quizzesData) ? quizzesData : []);
                setDrawings(Array.isArray(drawingsData) ? drawingsData : []);
            } catch (_error) {
                setCurrentBillboard(null);
                setPreviousBillboards([]);
                setQuizzes([]);
                setDrawings([]);
            }
        };

        loadData();
    }, []);

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <section>
                <h2>Current Billboard</h2>
                {currentBillboard ? (
                    <div>
                        <h3>{currentBillboard.title}</h3>
                        <p>{currentBillboard.content}</p>
                    </div>
                ) : (
                    <p>No current billboard available.</p>
                )}
            </section>
            <section>
                <h2>Previous Billboards</h2>
                <ul>
                    {previousBillboards.map(billboard => (
                        <li key={billboard.id}>
                            <h3>{billboard.title}</h3>
                            <p>{billboard.content}</p>
                        </li>
                    ))}
                </ul>
            </section>
            <section>
                <h2>Quizzes</h2>
                <ul>
                    {quizzes.map((quiz, index) => (
                        <li key={quiz.id || quiz._id || index}>{quiz.title || 'Untitled quiz'}</li>
                    ))}
                </ul>
            </section>
            <section>
                <h2>Drawings</h2>
                <ul>
                    {drawings.map((drawing, index) => (
                        <li key={drawing.id || drawing._id || index}>{drawing.name || drawing.title || 'Drawing entry'}</li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default AdminDashboard;