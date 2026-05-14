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
          <BarChart data={data} margin={{ bottom: 0, left: -18, right: 10, top: 4 }}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
            <XAxis axisLine={false} dataKey="status" tick={{ fill: '#667085', fontSize: 12 }} tickLine={false} />
            <YAxis allowDecimals={false} axisLine={false} tick={{ fill: '#667085', fontSize: 12 }} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: '#ffffff',
                border: '1px solid #d9dee5',
                borderRadius: 8,
                color: '#171b22',
                boxShadow: '0 12px 28px rgba(17, 24, 39, 0.12)',
              }}
              cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
            />
            <Bar barSize={34} dataKey="total" fill="#202632" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default RequestsStatusBarChart;
