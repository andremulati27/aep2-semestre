import api from '@/services/api.js';

export async function saveRating(payload) {
  const response = await api.post('/ratings', payload);
  return response.data?.data;
}
