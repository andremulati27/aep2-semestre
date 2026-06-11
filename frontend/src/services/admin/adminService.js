import api from '@/services/api.js';

const statusMap = {
  EM_ANDAMENTO: { key: 'inProgress', label: 'Em andamento' },
  PENDENTE: { key: 'pending', label: 'Pendente' },
  CONCLUIDO: { key: 'completed', label: 'Concluida' },
  CANCELADO: { key: 'canceled', label: 'Cancelada' },
};

const priorityMap = {
  BAIXA: { key: 'low', label: 'Baixa' },
  MEDIA: { key: 'medium', label: 'Media' },
  ALTA: { key: 'high', label: 'Alta' },
};

export async function getAdminRequests() {
  const response = await api.get('/admin/requests');
  return Array.isArray(response.data?.data) ? response.data.data.map(mapAdminRequest) : [];
}

export async function updateAdminRequestStatus(requestId, payload) {
  const response = await api.patch(`/admin/requests/${requestId}/status`, payload);
  return mapAdminRequest(response.data?.data);
}

export async function updateAdminRequestProgress(requestId, payload) {
  const response = await api.patch(`/admin/requests/${requestId}/progress`, payload);
  return mapAdminRequest(response.data?.data);
}

function mapAdminRequest(request) {
  const status = statusMap[request?.status] ?? statusMap.PENDENTE;
  const priority = priorityMap[request?.priority] ?? priorityMap.MEDIA;

  return {
    id: request?.id,
    requesterName: request?.requesterName ?? 'Cidadao',
    requesterEmail: request?.requesterEmail ?? '',
    title: request?.title ?? 'Solicitacao sem titulo',
    description: request?.description ?? '',
    category: request?.category ?? 'Geral',
    location: request?.location ?? '',
    occurrenceType: request?.occurrenceType ?? '',
    status: request?.status ?? 'PENDENTE',
    statusKey: status.key,
    statusLabel: status.label,
    progress: request?.progress ?? 'Atendimento municipal',
    priority: request?.priority ?? 'MEDIA',
    priorityKey: priority.key,
    priorityLabel: priority.label,
    attachmentsCount: Number.isFinite(Number(request?.attachmentsCount)) ? Number(request.attachmentsCount) : 0,
    progressPercent: Number.isFinite(Number(request?.progressPercent)) ? Number(request.progressPercent) : 0,
    createdAt: request?.createdAt,
    updatedAt: request?.updatedAt,
    date: request?.createdAt ? new Intl.DateTimeFormat('pt-BR').format(new Date(request.createdAt)) : '-',
  };
}
