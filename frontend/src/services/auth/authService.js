import api from '@/services/api.js';

export async function registerUser(payload) {
  const response = await api.post('/auth/register', payload);
  return response.data;
}

export async function loginUser(payload) {
  const response = await api.post('/auth/login', payload);
  return response.data;
}

export async function createVisitorSession() {
  const response = await api.post('/auth/anonymous');
  return response.data;
}
