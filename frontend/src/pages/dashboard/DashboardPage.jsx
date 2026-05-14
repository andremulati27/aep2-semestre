import RequestsStatusBarChart from '@/charts/RequestsStatusBarChart.jsx';
import DashboardHeader from '@/components/dashboard/DashboardHeader.jsx';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import RequestList from '@/components/dashboard/RequestList.jsx';
import WidgetPlaceholder from '@/components/dashboard/WidgetPlaceholder.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';
import { getDashboardSummary } from '@/services/dashboard/dashboardService.js';

function DashboardPage() {
  const dashboard = getDashboardSummary();
  const auth = getStoredAuth();

  return (
    <DashboardLayout>
      <DashboardHeader user={auth} />

      <section className="metric-grid">
        {dashboard.metrics.map((metric) => (
          <MetricCard
            icon={metric.icon}
            key={metric.id}
            label={metric.label}
            trend={metric.trend}
            value={metric.value}
          />
        ))}
      </section>

      <section className="dashboard-grid">
        <RequestsStatusBarChart data={dashboard.statusChart} />
        <WidgetPlaceholder />
      </section>

      <section className="dashboard-grid dashboard-grid--requests">
        <RequestList requests={dashboard.requests} />
      </section>
    </DashboardLayout>
  );
}

export default DashboardPage;
