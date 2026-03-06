import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const fetchCurrentBillboard = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/billboards/current`);
        return response.data;
    } catch (error) {
        console.error('Error fetching current billboard:', error);
        throw error;
    }
};

export const fetchPreviousBillboards = async (month: string, year: number) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/billboards/archive`, {
            params: { month, year }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching previous billboards:', error);
        throw error;
    }
};

export const createBillboard = async (billboardData: any) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/billboards`, billboardData);
        return response.data;
    } catch (error) {
        console.error('Error creating billboard:', error);
        throw error;
    }
};

export const updateBillboard = async (id: string, billboardData: any) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/billboards/${id}`, billboardData);
        return response.data;
    } catch (error) {
        console.error('Error updating billboard:', error);
        throw error;
    }
};

export const deleteBillboard = async (id: string) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/billboards/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting billboard:', error);
        throw error;
    }
};