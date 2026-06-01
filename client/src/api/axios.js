import axios from 'axios';

const api = axios.create({
  baseURL: '/api',  // no more localhost:5000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bhel_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;