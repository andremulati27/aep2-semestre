const statusMap = {
  PENDENTE: { key: 'pending', label: 'Pendente' },
  EM_ANDAMENTO: { key: 'inProgress', label: 'Em andamento' },
  CONCLUIDO: { key: 'completed', label: 'Concluída' },
  CANCELADO: { key: 'canceled', label: 'Cancelada' },
};

const priorityMap = {
  BAIXA: { key: 'low', label: 'Baixa' },
  MEDIA: { key: 'medium', label: 'Média' },
  ALTA: { key: 'high', label: 'Alta' },
};

export function createEmptyDashboard() {
  return {
    metrics: [
      { id: 'total', label: 'Total de Solicitações', trend: '0 solicitações', value: 0 },
      { id: 'inProgress', label: 'Solicitações em Andamento', trend: '0 em andamento', value: 0 },
      { id: 'pending', label: 'Solicitações Pendentes', trend: '0 pendentes', value: 0 },
      { id: 'completed', label: 'Solicitações Concluídas', trend: '0 concluídas', value: 0 },
    ],
    statusChart: [],
    requests: [],
  };
}

export function mapRequest(request) {
  const rawStatus = request?.status === 'EM_ANALISE' ? 'EM_ANDAMENTO' : request?.status;
  const status = statusMap[rawStatus] ?? statusMap.PENDENTE;
  const priority = priorityMap[request?.priority] ?? priorityMap.MEDIA;

  return {
    id: request?.id ?? crypto.randomUUID(),
    title: request?.title ?? 'Solicitação sem título',
    description: request?.description ?? '',
    category: request?.category ?? 'Geral',
    location: request?.location ?? '',
    occurrenceType: request?.occurrenceType ?? '',
    observations: request?.observations ?? '',
    status: status.label,
    statusKey: status.key,
    statusValue: rawStatus ?? 'PENDENTE',
    assignedTo: request?.assignedTo ?? 'Triagem municipal',
    priority: priority.label,
    priorityKey: priority.key,
    priorityValue: request?.priority ?? 'MEDIA',
    attachmentsCount: Number.isFinite(Number(request?.attachmentsCount)) ? Number(request.attachmentsCount) : 0,
    date: formatDate(request?.createdAt),
    progress: Number.isFinite(Number(request?.progress)) ? Number(request.progress) : 20,
  };
}

export function mapDashboard(summary) {
  const fallback = createEmptyDashboard();
  const metrics = Array.isArray(summary?.metrics) ? summary.metrics.map(mapMetric) : [];
  const requests = Array.isArray(summary?.requests) ? summary.requests : [];

  return {
    metrics: metrics.length > 0 ? metrics : fallback.metrics,
    statusChart: Array.isArray(summary?.statusChart) ? summary.statusChart : fallback.statusChart,
    requests: requests.map(mapRequest),
  };
}

function mapMetric(metric) {
  return {
    id: metric?.id ?? 'total',
    label: metric?.label ?? 'Solicitações',
    trend: metric?.trend ?? '',
    value: Number.isFinite(Number(metric?.value)) ? Number(metric.value) : 0,
  };
}

function formatDate(value) {
  if (!value) {
    return '-';
  }

  return new Intl.DateTimeFormat('pt-BR').format(new Date(value));
}
