import { useEffect, useMemo, useState } from 'react';
import RequestsStatusLineChart from '@/charts/RequestsStatusLineChart.jsx';
import DashboardHeader from '@/components/dashboard/DashboardHeader.jsx';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import RequestList from '@/components/dashboard/RequestList.jsx';
import RatingCard from '@/components/ratings/RatingCard.jsx';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';
import { getCachedRequestsDashboard, getRequestsDashboard } from '@/services/requests/requestsService.js';

const defaultDashboard = {
  metrics: [],
  statusChart: [],
  requests: [],
};

function MyRequestsPage() {
  const [dashboard, setDashboard] = useState(() => getCachedRequestsDashboard() ?? defaultDashboard);
  const [filters, setFilters] = useState({ category: 'all', priority: 'all', status: 'all' });
  const [isLoading, setIsLoading] = useState(() => !getCachedRequestsDashboard());
  const [error, setError] = useState('');
  const { preferences } = usePreferences();
  const auth = getStoredAuth();

  useEffect(() => {
    let isMounted = true;

    getRequestsDashboard()
      .then((data) => {
        if (isMounted) {
          setDashboard(data);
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

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!preferences.autoRefresh) {
      return undefined;
    }

    const refreshTimer = window.setInterval(() => {
      getRequestsDashboard()
        .then(setDashboard)
        .catch(() => undefined);
    }, 30000);

    return () => window.clearInterval(refreshTimer);
  }, [preferences.autoRefresh]);

  const categories = useMemo(
    () => [...new Set(dashboard.requests.map((request) => request.category))],
    [dashboard.requests],
  );

  const visibleRequests = preferences.showRecentHistory ? dashboard.requests : [];
  const filteredRequests = visibleRequests.filter((request) => {
    const statusMatches = filters.status === 'all' || request.statusKey === filters.status;
    const priorityMatches = filters.priority === 'all' || request.priorityKey === filters.priority;
    const categoryMatches = filters.category === 'all' || request.category === filters.category;

    return statusMatches && priorityMatches && categoryMatches;
  });

  const handleFilterChange = (name, value) => {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
  };

  return (
    <DashboardLayout>
      <DashboardHeader
        categories={categories}
        filters={filters}
        onFilterChange={handleFilterChange}
        user={auth}
      />

      {error && <div className="dashboard-alert">{error}</div>}

      <section className="metric-grid">
        {dashboard.metrics.map((metric) => (
          <MetricCard
            icon={metric.icon}
            id={metric.id}
            key={metric.id}
            label={metric.label}
            trend={metric.trend}
            value={metric.value}
          />
        ))}
      </section>

      {isLoading && dashboard.requests.length === 0 ? (
        <section className="dashboard-skeleton" aria-label="Carregando solicitações">
          <span />
          <span />
          <span />
        </section>
      ) : (
        <>
          <section className="dashboard-grid">
            <RequestsStatusLineChart data={dashboard.statusChart} />
            <RatingCard requests={dashboard.requests} />
          </section>

          <section className="dashboard-grid dashboard-grid--requests">
            <RequestList requests={filteredRequests} />
          </section>
        </>
      )}
    </DashboardLayout>
  );
}

export default MyRequestsPage;
