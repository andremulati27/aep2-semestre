import axios from 'axios';
import { clearAuth, getStoredAuth } from '@/services/auth/authStorage.js';
import { logClientError } from '@/services/logger/logger.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 15000,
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
  (error) => {
    if ([401, 403].includes(error.response?.status)) {
      clearAuth();
    }

    logClientError('api', error, {
      method: error.config?.method,
      status: error.response?.status,
      url: error.config?.url,
    });

    return Promise.reject(error);
  },
);

export default api;
