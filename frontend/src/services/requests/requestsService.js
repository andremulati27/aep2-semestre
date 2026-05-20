import api from '@/services/api.js';
import { getDashboardSummary } from '@/services/dashboard/dashboardService.js';
import { mapDashboard, mapRequest } from '@/services/requests/requestMappers.js';

export async function getRequestsDashboard() {
  try {
    const response = await api.get('/requests/dashboard');
    return mapDashboard(response.data.data);
  } catch {
    return getDashboardSummary();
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
