import { ChartBar, CircleCheck, Clock3, Inbox } from 'lucide-react';

const statusMap = {
  PENDENTE: { key: 'pending', label: 'Pendente' },
  EM_ANALISE: { key: 'review', label: 'Em análise' },
  CONCLUIDO: { key: 'completed', label: 'Concluída' },
};

const priorityMap = {
  BAIXA: { key: 'low', label: 'Baixa' },
  MEDIA: { key: 'medium', label: 'Média' },
  ALTA: { key: 'high', label: 'Alta' },
};

const iconMap = {
  total: Inbox,
  pending: Clock3,
  completed: CircleCheck,
  review: ChartBar,
};

export function mapRequest(request) {
  const status = statusMap[request?.status] ?? statusMap.PENDENTE;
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
    statusValue: request?.status ?? 'PENDENTE',
    assignedTo: request?.assignedTo ?? 'Triagem municipal',
    priority: priority.label,
    priorityKey: priority.key,
    priorityValue: request?.priority ?? 'MEDIA',
    attachmentsCount: request?.attachmentsCount ?? 0,
    date: formatDate(request?.createdAt),
    progress: Number.isFinite(request?.progress) ? request.progress : 20,
  };
}

export function mapDashboard(summary) {
  const metrics = Array.isArray(summary?.metrics) ? summary.metrics : [];
  const requests = Array.isArray(summary?.requests) ? summary.requests : [];

  return {
    metrics: metrics.map((metric) => ({
      ...metric,
      icon: iconMap[metric.id] ?? Inbox,
    })),
    statusChart: Array.isArray(summary?.statusChart) ? summary.statusChart : [],
    requests: requests.map(mapRequest),
  };
}

function formatDate(value) {
  if (!value) {
    return '-';
  }

  return new Intl.DateTimeFormat('pt-BR').format(new Date(value));
}
