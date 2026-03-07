import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api';

export const fetchCurrentBillboard = async () => {
  const response = await axios.get(`${API_BASE_URL}/billboards/current`);
  return response.data;
};

export const fetchPreviousBillboards = async () => {
  const response = await axios.get(`${API_BASE_URL}/billboards/previous`);
  return response.data;
};

export const fetchBillboardArchive = fetchPreviousBillboards;

export const createBillboard = async (billboardData: any) => {
  const response = await axios.post(`${API_BASE_URL}/billboards`, billboardData);
  return response.data;
};

export const updateBillboard = async (id: string, billboardData: any) => {
  const response = await axios.put(`${API_BASE_URL}/billboards/${id}`, billboardData);
  return response.data;
};

export const deleteBillboard = async (id: string) => {
  const response = await axios.delete(`${API_BASE_URL}/billboards/${id}`);
  return response.data;
};
