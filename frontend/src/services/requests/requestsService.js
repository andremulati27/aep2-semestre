import api from '@/services/api.js';
import { getDashboardSummary } from '@/services/dashboard/dashboardService.js';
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
  try {
    const response = await api.get('/requests/dashboard');
    const dashboard = mapDashboard(response.data.data);
    localStorage.setItem(REQUESTS_DASHBOARD_CACHE_KEY, JSON.stringify(dashboard));
    return dashboard;
  } catch {
    return getCachedRequestsDashboard() ?? getDashboardSummary();
  }
}

export async function listRequests() {
  const response = await api.get('/requests');
  return response.data.data.map(mapRequest);
}

export async function createRequest(payload) {
  const response = await api.post('/requests', payload);
  return mapRequest(response.data.data);
}
