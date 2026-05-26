import api from '@/services/api.js';

export async function getProfile() {
  const response = await api.get('/profile');
  return response.data.data;
}

export async function updateProfile(payload) {
  const response = await api.put('/profile', payload);
  return response.data.data;
}

export async function uploadAvatar(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/profile/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data.data;
}
