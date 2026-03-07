import axios from 'axios';

const API_URL = '/api/admin';

// Function to fetch all billboards
export const fetchBillboards = async () => {
    const response = await axios.get(`${API_URL}/billboards`);
    return response.data;
};

// Function to create a new billboard
export const createBillboard = async (billboardData) => {
    const response = await axios.post(`${API_URL}/billboards`, billboardData);
    return response.data;
};

// Function to update an existing billboard
export const updateBillboard = async (id, billboardData) => {
    const response = await axios.put(`${API_URL}/billboards/${id}`, billboardData);
    return response.data;
};

// Function to delete a billboard
export const deleteBillboard = async (id) => {
    const response = await axios.delete(`${API_URL}/billboards/${id}`);
    return response.data;
};

// Function to fetch all quizzes
export const fetchQuizzes = async () => {
    const response = await axios.get(`${API_URL}/quizzes`);
    return response.data;
};

// Function to create a new quiz
export const createQuiz = async (quizData) => {
    const response = await axios.post(`${API_URL}/quizzes`, quizData);
    return response.data;
};

// Function to update an existing quiz
export const updateQuiz = async (id, quizData) => {
    const response = await axios.put(`${API_URL}/quizzes/${id}`, quizData);
    return response.data;
};

// Function to delete a quiz
export const deleteQuiz = async (id) => {
    const response = await axios.delete(`${API_URL}/quizzes/${id}`);
    return response.data;
};

// Function to fetch drawing entries
export const fetchDrawings = async () => {
    const response = await axios.get(`${API_URL}/drawings`);
    return response.data;
};

// Function to select a winner from the drawing entries
export const selectWinner = async () => {
    const response = await axios.post(`${API_URL}/drawings/select-winner`);
    return response.data;
};