import RequestsStatusBarChart from '@/charts/RequestsStatusBarChart.jsx';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import RequestList from '@/components/dashboard/RequestList.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getDashboardSummary } from '@/services/dashboard/dashboardService.js';

function DashboardPage() {
  const dashboard = getDashboardSummary();

  return (
    <DashboardLayout>
      <section className="dashboard-title">
        <span>Dashboard inicial</span>
        <h1>Minhas Solicitacoes</h1>
      </section>

      <section className="metric-grid">
        {dashboard.metrics.map((metric) => (
          <MetricCard icon={metric.icon} key={metric.id} label={metric.label} value={metric.value} />
        ))}
      </section>

      <section className="dashboard-grid">
        <RequestsStatusBarChart data={dashboard.statusChart} />
        <RequestList requests={dashboard.requests} />
      </section>
    </DashboardLayout>
  );
}

export default DashboardPage;
