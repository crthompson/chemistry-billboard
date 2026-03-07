import axios from 'axios';

const API_URL = '/api/quizzes';

export const fetchQuizzes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const fetchQuiz = async (quizId?: string) => {
  if (!quizId) {
    const quizzes = await fetchQuizzes();
    return Array.isArray(quizzes) ? quizzes[0] : quizzes;
  }

  const response = await axios.get(`${API_URL}/${quizId}`);
  return response.data;
};

export const submitQuizAnswers = async (quizId: string, answers: Record<string, string>) => {
  const response = await axios.post(`${API_URL}/submit`, { quizId, answers });
  return response.data;
};

export const createQuiz = async (quizData: any) => {
  const response = await axios.post(API_URL, quizData);
  return response.data;
};

export const updateQuiz = async (id: string, quizData: any) => {
  const response = await axios.put(`${API_URL}/${id}`, quizData);
  return response.data;
};

export const deleteQuiz = async (id: string) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
