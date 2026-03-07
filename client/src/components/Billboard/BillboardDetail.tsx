import React from 'react';
import { useBillboard } from '../../hooks/useBillboard';

const BillboardDetail: React.FC = () => {
    const { currentBillboard, loading, error } = useBillboard();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading billboard details.</div>;
    if (!currentBillboard) return <div>No billboard available.</div>;

    return (
        <div>
            <h1>{(currentBillboard as any).title}</h1>
            <p>{(currentBillboard as any).description || (currentBillboard as any).content}</p>
            {(currentBillboard as any).imageUrl && (
                <img src={(currentBillboard as any).imageUrl} alt={(currentBillboard as any).title} />
            )}
            {(currentBillboard as any).date && (
                <p>Posted on: {new Date((currentBillboard as any).date).toLocaleDateString()}</p>
            )}
        </div>
    );
};

export default BillboardDetail;