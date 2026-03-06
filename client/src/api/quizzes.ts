import axios from 'axios';

const API_URL = '/api/quizzes';

export const fetchQuizzes = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const submitQuizAnswers = async (quizId, answers) => {
    const response = await axios.post(`${API_URL}/${quizId}/submit`, { answers });
    return response.data;
};