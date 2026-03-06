import axios from 'axios';

const API_URL = '/api/drawings';

// Function to enter a drawing
export const enterDrawing = async (entryData) => {
    try {
        const response = await axios.post(`${API_URL}/enter`, entryData);
        return response.data;
    } catch (error) {
        throw new Error('Error entering drawing: ' + error.message);
    }
};

// Function to fetch previous winners
export const fetchPreviousWinners = async () => {
    try {
        const response = await axios.get(`${API_URL}/winners`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching previous winners: ' + error.message);
    }
};

// Function to fetch drawing entries
export const fetchDrawingEntries = async () => {
    try {
        const response = await axios.get(`${API_URL}/entries`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching drawing entries: ' + error.message);
    }
};