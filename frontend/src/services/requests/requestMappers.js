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
  const status = statusMap[request.status] ?? statusMap.PENDENTE;
  const priority = priorityMap[request.priority] ?? priorityMap.MEDIA;

  return {
    id: request.id,
    title: request.title,
    description: request.description,
    category: request.category,
    location: request.location,
    occurrenceType: request.occurrenceType,
    observations: request.observations,
    status: status.label,
    statusKey: status.key,
    statusValue: request.status,
    assignedTo: request.assignedTo ?? 'Triagem municipal',
    priority: priority.label,
    priorityKey: priority.key,
    priorityValue: request.priority,
    attachmentsCount: request.attachmentsCount ?? 0,
    date: formatDate(request.createdAt),
    progress: request.progress,
  };
}

export function mapDashboard(summary) {
  return {
    metrics: summary.metrics.map((metric) => ({
      ...metric,
      icon: iconMap[metric.id] ?? Inbox,
    })),
    statusChart: summary.statusChart,
    requests: summary.requests.map(mapRequest),
  };
}

function formatDate(value) {
  if (!value) {
    return '-';
  }

  return new Intl.DateTimeFormat('pt-BR').format(new Date(value));
}
