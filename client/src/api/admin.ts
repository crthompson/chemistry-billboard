import axios from 'axios';

const API_URL = '/api';

const authHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const adminLogin = async (username: string, password: string) => {
  const response = await axios.post(`${API_URL}/auth/login`, { username, password });
  return response.data;
};

export const fetchMe = async () => {
  const response = await axios.get(`${API_URL}/auth/me`, { headers: authHeaders() });
  return response.data;
};

export const fetchBillboards = async () => {
  const [currentResponse, previousResponse] = await Promise.all([
    axios.get(`${API_URL}/billboards/current`).catch(() => ({ data: null })),
    axios.get(`${API_URL}/billboards/previous`).catch(() => ({ data: [] })),
  ]);

  const current = currentResponse.data;
  const previous = Array.isArray(previousResponse.data) ? previousResponse.data : [];
  return current ? [current, ...previous] : previous;
};

export const createBillboard = async (billboardData: any) => {
  const response = await axios.post(`${API_URL}/billboards`, billboardData, { headers: authHeaders() });
  return response.data;
};

export const deleteBillboard = async (id: string) => {
  const response = await axios.delete(`${API_URL}/billboards/${id}`, { headers: authHeaders() });
  return response.data;
};

export const fetchQuizzes = async () => {
  const response = await axios.get(`${API_URL}/quizzes`);
  return response.data;
};

export const fetchDrawings = async () => {
  const response = await axios.get(`${API_URL}/drawings/entries`, { headers: authHeaders() });
  return response.data;
};

export const createQuiz = async (quizData: any) => {
  const response = await axios.post(`${API_URL}/quizzes`, quizData, { headers: authHeaders() });
  return response.data;
};

export const deleteQuiz = async (id: string) => {
  const response = await axios.delete(`${API_URL}/quizzes/${id}`, { headers: authHeaders() });
  return response.data;
};

export const selectWinner = async () => {
  const response = await axios.post(`${API_URL}/drawings/select-winner`, {}, { headers: authHeaders() });
  return response.data;
};

export const getBillboards = fetchBillboards;
export const getDrawingEntries = fetchDrawings;
