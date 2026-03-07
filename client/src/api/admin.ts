import axios from 'axios';

const API_URL = '/api';

export const fetchBillboards = async () => {
    const [currentResponse, previousResponse] = await Promise.all([
        axios.get(`${API_URL}/billboards/current`),
        axios.get(`${API_URL}/billboards/previous`),
    ]);

    const current = currentResponse.data;
    const previous = Array.isArray(previousResponse.data) ? previousResponse.data : [];

    return current ? [current, ...previous] : previous;
};

export const createBillboard = async (billboardData: any) => {
    const response = await axios.post(`${API_URL}/billboards`, billboardData);
    return response.data;
};

export const updateBillboard = async (id: string, billboardData: any) => {
    const response = await axios.put(`${API_URL}/billboards/${id}`, billboardData);
    return response.data;
};

export const deleteBillboard = async (id: string) => {
    const response = await axios.delete(`${API_URL}/billboards/${id}`);
    return response.data;
};

export const fetchQuizzes = async () => {
    const response = await axios.get(`${API_URL}/quizzes`);
    return response.data;
};

export const createQuiz = async (quizData: any) => {
    const response = await axios.post(`${API_URL}/quizzes`, quizData);
    return response.data;
};

export const updateQuiz = async (id: string, quizData: any) => {
    const response = await axios.put(`${API_URL}/quizzes/${id}`, quizData);
    return response.data;
};

export const deleteQuiz = async (id: string) => {
    const response = await axios.delete(`${API_URL}/quizzes/${id}`);
    return response.data;
};

export const fetchDrawings = async () => {
    const response = await axios.get(`${API_URL}/drawings/entries`);
    return response.data;
};

export const selectWinner = async () => {
    const response = await axios.post(`${API_URL}/drawings/select-winner`);
    return response.data;
};

export const getBillboards = fetchBillboards;
export const getDrawingEntries = fetchDrawings;