import React, { useState } from 'react';
import { useBillboard } from '../../hooks/useBillboard';

const BillboardForm: React.FC = () => {
    const { addBillboard } = useBillboard();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content || !image) {
            setError('All fields are required');
            return;
        }
        setError(null);
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('image', image);

        try {
            await addBillboard(formData);
            setTitle('');
            setContent('');
            setImage(null);
        } catch (err) {
            setError('Failed to add billboard');
        }
    };

    return (
        <div>
            <h2>Add New Billboard</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title:</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="content">Content:</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="image">Image:</label>
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files?.[0] || null)}
                    />
                </div>
                <button type="submit">Add Billboard</button>
            </form>
        </div>
    );
};

export default BillboardForm;