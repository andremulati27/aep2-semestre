import api from '@/services/api.js';

export const defaultPreferences = {
  notifications: false,
  darkMode: false,
  keepLogged: true,
  soundsEnabled: false,
  emailNotifications: false,
  compactMode: false,
  showRecentHistory: true,
  autoRefresh: false,
};

export async function getPreferences() {
  const response = await api.get('/preferences');
  return response.data.data;
}

export async function updatePreferences(payload) {
  const response = await api.put('/preferences', payload);
  return response.data.data;
}
