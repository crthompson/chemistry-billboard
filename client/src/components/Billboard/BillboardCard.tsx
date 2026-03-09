import React from 'react';

interface BillboardCardProps {
    title: string;
    date: string;
    description: string;
    imageUrl: string;
}

const BillboardCard: React.FC<BillboardCardProps> = ({ title, date, description, imageUrl }) => {
    return (
        <div className="billboard-card">
            {imageUrl ? <img src={imageUrl} alt={title} className="billboard-image" /> : null}
            <div className="billboard-content">
                <h3 className="billboard-title">{title}</h3>
                <p className="billboard-date">{date}</p>
                <p className="billboard-description">{description}</p>
            </div>
        </div>
    );
};

export default BillboardCard;