import api from '@/services/api.js';

export async function saveRating(payload) {
  const response = await api.post('/ratings', payload);
  return response.data?.data;
}

export async function listRatings() {
  const response = await api.get('/ratings');
  return Array.isArray(response.data?.data) ? response.data.data : [];
}
