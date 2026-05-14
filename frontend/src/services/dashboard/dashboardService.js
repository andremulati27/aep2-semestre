import { ChartBar, CircleCheck, Clock3, Inbox } from 'lucide-react';

export function getDashboardSummary() {
  return {
    metrics: [
      { id: 'total', icon: Inbox, label: 'Total', trend: '+12% no mes', value: 24 },
      { id: 'pending', icon: Clock3, label: 'Pendentes', trend: '7 aguardando', value: 7 },
      { id: 'completed', icon: CircleCheck, label: 'Concluidas', trend: '+4 finalizadas', value: 11 },
      { id: 'review', icon: ChartBar, label: 'Em analise', trend: '6 em triagem', value: 6 },
    ],
    statusChart: [
      { status: 'Concluidas', total: 11 },
      { status: 'Pendentes', total: 7 },
      { status: 'Analise', total: 6 },
      { status: 'Canceladas', total: 2 },
    ],
    requests: [
      {
        id: 1001,
        title: 'Manutencao de iluminacao publica',
        category: 'Infraestrutura',
        status: 'Em analise',
        statusKey: 'review',
        priority: 'Media',
        priorityKey: 'medium',
        date: '14/05/2026',
        progress: 62,
      },
      {
        id: 1002,
        title: 'Solicitacao de poda de arvore',
        category: 'Meio ambiente',
        status: 'Pendente',
        statusKey: 'pending',
        priority: 'Alta',
        priorityKey: 'high',
        date: '13/05/2026',
        progress: 28,
      },
      {
        id: 1003,
        title: 'Atualizacao cadastral municipal',
        category: 'Atendimento',
        status: 'Concluida',
        statusKey: 'completed',
        priority: 'Baixa',
        priorityKey: 'low',
        date: '10/05/2026',
        progress: 100,
      },
    ],
  };
}
