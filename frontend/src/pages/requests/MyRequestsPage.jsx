import { useEffect, useState } from 'react';
import RequestsStatusLineChart from '@/charts/RequestsStatusLineChart.jsx';
import DashboardHeader from '@/components/dashboard/DashboardHeader.jsx';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import RequestList from '@/components/dashboard/RequestList.jsx';
import RatingCard from '@/components/ratings/RatingCard.jsx';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';
import { getCachedRequestsDashboard, getRequestsDashboard } from '@/services/requests/requestsService.js';
import { createEmptyDashboard } from '@/services/requests/requestMappers.js';
import { defaultPreferences, normalizePreferences } from '@/services/preferences/preferencesService.js';
import { listRatings } from '@/services/ratings/ratingService.js';

function normalizeDashboard(dashboard) {
  const fallback = createEmptyDashboard();

  return {
    metrics: Array.isArray(dashboard?.metrics) && dashboard.metrics.length > 0 ? dashboard.metrics : fallback.metrics,
    statusChart: Array.isArray(dashboard?.statusChart) ? dashboard.statusChart : fallback.statusChart,
    requests: Array.isArray(dashboard?.requests) ? dashboard.requests : fallback.requests,
  };
}

function MyRequestsPage() {
  const [dashboard, setDashboard] = useState(() => normalizeDashboard(getCachedRequestsDashboard()));
  const [isLoading, setIsLoading] = useState(() => getCachedRequestsDashboard().requests.length === 0);
  const [error, setError] = useState('');
  const [ratedRequestIds, setRatedRequestIds] = useState([]);
  const { preferences } = usePreferences();
  const safePreferences = normalizePreferences(preferences ?? defaultPreferences);
  const auth = getStoredAuth();

  useEffect(() => {
    let isMounted = true;

    getRequestsDashboard()
      .then((data) => {
        if (isMounted) {
          setDashboard(normalizeDashboard(data));
          setError('');
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Não foi possível carregar os dados atualizados agora.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    listRatings()
      .then((ratings) => {
        if (isMounted) {
          setRatedRequestIds(ratings.map((rating) => rating.requestId));
        }
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!safePreferences?.autoRefresh) {
      return undefined;
    }

    const refreshTimer = window.setInterval(() => {
      getRequestsDashboard()
        .then((data) => setDashboard(normalizeDashboard(data)))
        .catch(() => undefined);
    }, 30000);

    return () => window.clearInterval(refreshTimer);
  }, [safePreferences?.autoRefresh]);

  const requests = dashboard.requests;
  const metrics = dashboard.metrics;
  const statusChart = dashboard.statusChart;
  const visibleRequests = safePreferences?.showRecentHistory ? requests : [];
  const ratableRequests = requests.filter(
    (request) => request.statusValue === 'CONCLUIDO' && !ratedRequestIds.includes(request.id),
  );

  return (
    <DashboardLayout>
      <DashboardHeader user={auth} />

      {error && <div className="dashboard-alert">{error}</div>}

      <section className="metric-grid">
        {metrics.map((metric) => (
          <MetricCard
            id={metric.id}
            key={metric.id}
            label={metric.label}
            trend={metric.trend}
            value={metric.value}
          />
        ))}
      </section>

      {isLoading && requests.length === 0 ? (
        <section className="dashboard-skeleton" aria-label="Carregando solicitações">
          <span />
          <span />
          <span />
        </section>
      ) : (
        <>
          <section className="dashboard-grid">
            <RequestsStatusLineChart data={statusChart} />
            <RatingCard
              requests={ratableRequests}
              onRated={(requestId) => setRatedRequestIds((currentIds) => [...currentIds, requestId])}
            />
          </section>

          <section className="dashboard-grid dashboard-grid--requests">
            <RequestList requests={visibleRequests} />
          </section>
        </>
      )}
    </DashboardLayout>
  );
}

export default MyRequestsPage;
