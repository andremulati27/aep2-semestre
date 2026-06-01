import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { memo, useMemo } from 'react';

function RequestsStatusLineChart({ data }) {
  const chartData = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  return (
    <section className="dashboard-panel">
      <div className="dashboard-panel__header">
        <h2>Solicitações</h2>
        <span>Últimos 7 dias</span>
      </div>

      <div className="chart-frame">
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={chartData} margin={{ bottom: 0, left: -12, right: 16, top: 8 }}>
            <CartesianGrid stroke="var(--color-chart-grid)" strokeDasharray="3 3" vertical={false} />
            <XAxis axisLine={false} dataKey="date" tick={{ fill: 'var(--color-muted)', fontSize: 12 }} tickLine={false} />
            <YAxis allowDecimals={false} axisLine={false} tick={{ fill: 'var(--color-muted)', fontSize: 12 }} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                color: 'var(--color-text)',
                boxShadow: 'var(--shadow-panel)',
              }}
              cursor={{ stroke: 'var(--color-border-strong)', strokeWidth: 1 }}
            />
            <Legend iconType="circle" wrapperStyle={{ color: 'var(--color-muted)', fontSize: 12, paddingTop: 8 }} />
            <Line
              activeDot={{ r: 5 }}
              animationDuration={260}
              dataKey="pending"
              dot={false}
              name="Pendente"
              stroke="#d99a00"
              strokeWidth={3}
              type="monotone"
            />
            <Line
              activeDot={{ r: 5 }}
              animationDuration={260}
              dataKey="inProgress"
              dot={false}
              name="Em andamento"
              stroke="#2563eb"
              strokeWidth={3}
              type="monotone"
            />
            <Line
              activeDot={{ r: 5 }}
              animationDuration={260}
              dataKey="completed"
              dot={false}
              name="Concluída"
              stroke="#16a34a"
              strokeWidth={3}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default memo(RequestsStatusLineChart);
