import api from '@/services/api.js';

export async function getProfile() {
  const response = await api.get('/profile');
  return response.data.data;
}

export async function updateProfile(payload) {
  const response = await api.put('/profile', payload);
  return response.data.data;
}
