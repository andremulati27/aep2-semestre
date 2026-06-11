import api from '@/services/api.js';
import { createEmptyDashboard, mapDashboard, mapRequest } from '@/services/requests/requestMappers.js';
import {
  getJsonStorageItem,
  removeStorageItem,
  setJsonStorageItem,
} from '@/services/storage/safeStorage.js';

const REQUESTS_DASHBOARD_CACHE_KEY = 'portal.requests.dashboard';

export function getCachedRequestsDashboard() {
  return normalizeDashboard(mapDashboard(getJsonStorageItem(localStorage, REQUESTS_DASHBOARD_CACHE_KEY)));
}

export async function getRequestsDashboard() {
  const response = await api.get('/requests/dashboard');
  const dashboard = normalizeDashboard(mapDashboard(response.data?.data));
  setJsonStorageItem(localStorage, REQUESTS_DASHBOARD_CACHE_KEY, dashboard);
  return dashboard;
}

export async function listRequests() {
  const response = await api.get('/requests');
  return Array.isArray(response.data?.data) ? response.data.data.map(mapRequest) : [];
}

export async function getRequestDetails(requestId) {
  const response = await api.get(`/requests/${requestId}`);
  return mapRequest(response.data.data);
}

export async function createRequest(payload) {
  const response = await api.post('/requests', payload);
  removeStorageItem(localStorage, REQUESTS_DASHBOARD_CACHE_KEY);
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
  removeStorageItem(localStorage, REQUESTS_DASHBOARD_CACHE_KEY);
  return response.data.data;
}

export async function listRequestAttachments(requestId) {
  const response = await api.get(`/requests/${requestId}/attachments`);
  return Array.isArray(response.data?.data) ? response.data.data : [];
}

function normalizeDashboard(dashboard) {
  const fallback = createEmptyDashboard();

  return {
    metrics: Array.isArray(dashboard?.metrics) && dashboard.metrics.length > 0 ? dashboard.metrics : fallback.metrics,
    statusChart: Array.isArray(dashboard?.statusChart) ? dashboard.statusChart : fallback.statusChart,
    requests: Array.isArray(dashboard?.requests) ? dashboard.requests : fallback.requests,
  };
}
