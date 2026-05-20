import api from '@/services/api.js';

export async function getProfile() {
  const response = await api.get('/profile');
  return response.data.data;
}

export async function updateProfile(payload) {
  const response = await api.put('/profile', payload);
  return response.data.data;
}

export async function getSettings() {
  const response = await api.get('/settings');
  return response.data.data;
}

export async function updateSettings(payload) {
  const response = await api.put('/settings', payload);
  return response.data.data;
}
