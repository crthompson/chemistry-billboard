import React from 'react';
import { useParams } from 'react-router-dom';
import { useBillboard } from '../../hooks/useBillboard';

const BillboardDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { billboard, loading, error } = useBillboard(id);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading billboard details.</div>;

    return (
        <div>
            <h1>{billboard.title}</h1>
            <p>{billboard.description}</p>
            <img src={billboard.imageUrl} alt={billboard.title} />
            <p>Posted on: {new Date(billboard.date).toLocaleDateString()}</p>
        </div>
    );
};

export default BillboardDetail;