import { useEffect, useMemo, useState } from 'react';
import RequestsStatusBarChart from '@/charts/RequestsStatusBarChart.jsx';
import DashboardHeader from '@/components/dashboard/DashboardHeader.jsx';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import RequestList from '@/components/dashboard/RequestList.jsx';
import RatingCard from '@/components/ratings/RatingCard.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';
import { getRequestsDashboard } from '@/services/requests/requestsService.js';

const defaultDashboard = {
  metrics: [],
  statusChart: [],
  requests: [],
};

function MyRequestsPage() {
  const [dashboard, setDashboard] = useState(defaultDashboard);
  const [filters, setFilters] = useState({ category: 'all', priority: 'all', status: 'all' });
  const [isLoading, setIsLoading] = useState(true);
  const auth = getStoredAuth();

  useEffect(() => {
    let isMounted = true;

    getRequestsDashboard()
      .then((data) => {
        if (isMounted) {
          setDashboard(data);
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

  const categories = useMemo(
    () => [...new Set(dashboard.requests.map((request) => request.category))],
    [dashboard.requests],
  );

  const filteredRequests = dashboard.requests.filter((request) => {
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

      {isLoading ? (
        <section className="dashboard-panel dashboard-loading">Carregando solicitacoes...</section>
      ) : (
        <>
          <section className="dashboard-grid">
            <RequestsStatusBarChart data={dashboard.statusChart} />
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
