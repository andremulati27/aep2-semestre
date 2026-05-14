import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function RequestsStatusBarChart({ data }) {
  return (
    <section className="dashboard-panel">
      <div className="dashboard-panel__header">
        <h2>Solicitacoes por Status</h2>
        <span>Visao provisoria</span>
      </div>

      <div className="chart-frame">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={data} margin={{ bottom: 0, left: -18, right: 12, top: 8 }}>
            <CartesianGrid stroke="#374151" strokeDasharray="3 3" vertical={false} />
            <XAxis axisLine={false} dataKey="status" tick={{ fill: '#cbd5e1', fontSize: 12 }} tickLine={false} />
            <YAxis allowDecimals={false} axisLine={false} tick={{ fill: '#cbd5e1', fontSize: 12 }} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: '#111827',
                border: '1px solid #374151',
                borderRadius: 8,
                color: '#f9fafb',
              }}
              cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
            />
            <Bar dataKey="total" fill="#e5e7eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default RequestsStatusBarChart;
