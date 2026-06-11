import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import MetricCard from '@/components/dashboard/MetricCard.jsx';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import {
  getAdminRequests,
  updateAdminRequestProgress,
  updateAdminRequestStatus,
} from '@/services/admin/adminService.js';
import { playSystemSound } from '@/services/system/systemSound.js';

const statusOptions = [
  { label: 'Em andamento', value: 'EM_ANDAMENTO' },
  { label: 'Pendente', value: 'PENDENTE' },
  { label: 'Concluida', value: 'CONCLUIDO' },
  { label: 'Cancelada', value: 'CANCELADO' },
];

const chartColors = {
  inProgress: '#2563eb',
  pending: '#d99a00',
  completed: '#16a34a',
  canceled: '#b91c1c',
};

function AdminPanelPage() {
  const { preferences } = usePreferences();
  const { showToast } = useToast();
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [form, setForm] = useState({ status: 'EM_ANDAMENTO', progress: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getAdminRequests()
      .then(setRequests)
      .catch(() => showToast('Nao foi possivel carregar o painel administrativo.', 'error'))
      .finally(() => setIsLoading(false));
  }, [showToast]);

  const summary = useMemo(() => {
    const total = requests.length;
    const inProgress = requests.filter((request) => request.status === 'EM_ANDAMENTO').length;
    const pending = requests.filter((request) => request.status === 'PENDENTE').length;
    const completed = requests.filter((request) => request.status === 'CONCLUIDO').length;
    const canceled = requests.filter((request) => request.status === 'CANCELADO').length;
    return { total, inProgress, pending, completed, canceled };
  }, [requests]);

  const metrics = [
    { id: 'total', label: 'Total de Solicitacoes', trend: `${summary.total} solicitacoes`, value: summary.total },
    { id: 'inProgress', label: 'Em Andamento', trend: `${summary.inProgress} em andamento`, value: summary.inProgress },
    { id: 'pending', label: 'Pendentes', trend: `${summary.pending} pendentes`, value: summary.pending },
    { id: 'completed', label: 'Concluidas', trend: `${summary.completed} concluidas`, value: summary.completed },
    { id: 'canceled', label: 'Canceladas', trend: `${summary.canceled} canceladas`, value: summary.canceled },
  ];

  const chartData = metrics.slice(1).map((metric) => ({
    key: metric.id,
    name: metric.label,
    value: metric.value,
  }));

  const handleEdit = (request) => {
    setSelectedRequest(request);
    setForm({ status: request.status, progress: request.progress ?? '' });
  };

  const replaceRequest = (updatedRequest) => {
    setRequests((currentRequests) =>
      currentRequests.map((request) => (request.id === updatedRequest.id ? updatedRequest : request)),
    );
    setSelectedRequest(updatedRequest);
    setForm({ status: updatedRequest.status, progress: updatedRequest.progress ?? '' });
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!selectedRequest) {
      return;
    }

    setIsSaving(true);
    try {
      const updatedStatus = await updateAdminRequestStatus(selectedRequest.id, form);
      const updatedProgress =
        form.progress?.trim() && form.progress !== updatedStatus.progress
          ? await updateAdminRequestProgress(selectedRequest.id, { progress: form.progress })
          : updatedStatus;
      replaceRequest(updatedProgress);
      playSystemSound(preferences, 'success');
      showToast('Solicitacao atualizada.');
    } catch {
      playSystemSound(preferences, 'error');
      showToast('Nao foi possivel atualizar a solicitacao.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Administracao</span>
          <h1>Painel Admin</h1>
          <p>Gerencie solicitacoes, status e andamento dos atendimentos.</p>
        </div>
      </section>

      <section className="metric-grid metric-grid--admin">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </section>

      <section className="dashboard-grid admin-dashboard-grid">
        <div className="dashboard-panel">
          <div className="dashboard-panel__header">
            <h2>Solicitacoes por status</h2>
            <span>Distribuicao atual</span>
          </div>
          <div className="chart-frame">
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={chartData} margin={{ bottom: 0, left: -18, right: 12, top: 8 }}>
                <XAxis axisLine={false} dataKey="name" tick={{ fill: 'var(--color-muted)', fontSize: 12 }} tickLine={false} />
                <YAxis allowDecimals={false} axisLine={false} tick={{ fill: 'var(--color-muted)', fontSize: 12 }} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry) => (
                    <Cell fill={chartColors[entry.key]} key={entry.key} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-panel__header">
            <h2>Visao geral</h2>
            <span>Status</span>
          </div>
          <div className="chart-frame">
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" innerRadius={58} nameKey="name" outerRadius={88}>
                  {chartData.map((entry) => (
                    <Cell fill={chartColors[entry.key]} key={entry.key} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="dashboard-panel admin-table-panel">
        <div className="dashboard-panel__header">
          <h2>Solicitacoes</h2>
          <span>{isLoading ? 'Carregando...' : `${requests.length} registros`}</span>
        </div>

        <div className="admin-table">
          <div className="admin-table__head">
            <span>Solicitacao</span>
            <span>Solicitante</span>
            <span>Status</span>
            <span>Prioridade</span>
            <span>Andamento</span>
            <span>Acoes</span>
          </div>
          {requests.map((request) => (
            <article className="admin-table__row" key={request.id}>
              <div>
                <strong>#{request.id} - {request.title}</strong>
                <span>{request.category} - {request.date}</span>
              </div>
              <div>
                <strong>{request.requesterName}</strong>
                <span>{request.requesterEmail}</span>
              </div>
              <span className={`status-pill status-pill--${request.statusKey}`}>{request.statusLabel}</span>
              <span className={`priority-pill priority-pill--${request.priorityKey}`}>{request.priorityLabel}</span>
              <div className="request-history__progress">
                <div className="progress request-card__progress" role="progressbar">
                  <div className="progress-bar" style={{ width: `${request.progressPercent}%` }} />
                </div>
                <strong>{request.progressPercent}%</strong>
              </div>
              <button className="btn btn-dark" onClick={() => handleEdit(request)} type="button">
                Editar
              </button>
            </article>
          ))}
          {!isLoading && requests.length === 0 && <p className="empty-state">Nenhuma solicitacao cadastrada.</p>}
        </div>
      </section>

      {selectedRequest && (
        <div className="portal-modal-backdrop" role="presentation">
          <form className="portal-modal admin-edit-modal" onSubmit={handleSave}>
            <div className="dashboard-panel__header">
              <h2>Editar #{selectedRequest.id}</h2>
              <button className="btn btn-light" onClick={() => setSelectedRequest(null)} type="button">
                Fechar
              </button>
            </div>
            <label>
              Status
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Andamento
              <textarea
                maxLength={120}
                rows="3"
                value={form.progress}
                onChange={(event) => setForm({ ...form, progress: event.target.value })}
              />
            </label>
            <button className="btn btn-dark" disabled={isSaving} type="submit">
              {isSaving ? 'Salvando...' : 'Salvar alteracoes'}
            </button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}

export default AdminPanelPage;
