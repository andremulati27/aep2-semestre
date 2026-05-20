import axios from 'axios';
import { getStoredAuth } from '@/services/auth/authStorage.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const auth = getStoredAuth();

  if (auth?.userId && auth.userId > 0) {
    config.headers['X-User-Id'] = auth.userId;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);

export default api;
