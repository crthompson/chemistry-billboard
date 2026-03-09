import axios from 'axios';

const API_URL = '/api/drawings';
const authHeaders = () => {
    const token = localStorage.getItem('adminToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const enterDrawing = async (entryData: { name: string; email: string }) => {
    try {
        const response = await axios.post(`${API_URL}/enter`, entryData);
        return response.data;
    } catch (error) {
        const message = error instanceof Error ? error.message : 'unknown error';
        throw new Error('Error entering drawing: ' + message);
    }
};

export const fetchPreviousWinners = async () => {
    try {
        const response = await axios.get(`${API_URL}/winners`);
        return response.data;
    } catch (error) {
        const message = error instanceof Error ? error.message : 'unknown error';
        throw new Error('Error fetching previous winners: ' + message);
    }
};

export const fetchDrawingEntries = async () => {
    try {
        const response = await axios.get(`${API_URL}/entries`, { headers: authHeaders() });
        return response.data;
    } catch (error) {
        const message = error instanceof Error ? error.message : 'unknown error';
        throw new Error('Error fetching drawing entries: ' + message);
    }
};

export const deleteDrawingEntry = async (id: string) => {
    try {
        const response = await axios.delete(`${API_URL}/entries/${id}`, { headers: authHeaders() });
        return response.data;
    } catch (error) {
        const message = error instanceof Error ? error.message : 'unknown error';
        throw new Error('Error deleting drawing entry: ' + message);
    }
};

export const submitDrawingEntry = enterDrawing;
export const getPreviousWinners = fetchPreviousWinners;
export const getDrawingEntries = fetchDrawingEntries;