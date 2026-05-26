import api from '@/services/api.js';
import { mapDashboard, mapRequest } from '@/services/requests/requestMappers.js';

const REQUESTS_DASHBOARD_CACHE_KEY = 'portal.requests.dashboard';

export function getCachedRequestsDashboard() {
  const rawDashboard = localStorage.getItem(REQUESTS_DASHBOARD_CACHE_KEY);

  if (!rawDashboard) {
    return null;
  }

  try {
    return JSON.parse(rawDashboard);
  } catch {
    localStorage.removeItem(REQUESTS_DASHBOARD_CACHE_KEY);
    return null;
  }
}

export async function getRequestsDashboard() {
  const response = await api.get('/requests/dashboard');
  const dashboard = mapDashboard(response.data.data);
  localStorage.setItem(REQUESTS_DASHBOARD_CACHE_KEY, JSON.stringify(dashboard));
  return dashboard;
}

export async function listRequests() {
  const response = await api.get('/requests');
  return response.data.data.map(mapRequest);
}

export async function getRequestDetails(requestId) {
  const response = await api.get(`/requests/${requestId}`);
  return mapRequest(response.data.data);
}

export async function createRequest(payload) {
  const response = await api.post('/requests', payload);
  localStorage.removeItem(REQUESTS_DASHBOARD_CACHE_KEY);
  return mapRequest(response.data.data);
}

export async function uploadRequestAttachment(requestId, file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post(`/requests/${requestId}/attachments`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  localStorage.removeItem(REQUESTS_DASHBOARD_CACHE_KEY);
  return response.data.data;
}

export async function listRequestAttachments(requestId) {
  const response = await api.get(`/requests/${requestId}/attachments`);
  return response.data.data;
}
