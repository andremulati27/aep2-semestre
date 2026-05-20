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
      { date: '14/05', pending: 2, inProgress: 1, completed: 1 },
      { date: '15/05', pending: 3, inProgress: 2, completed: 2 },
      { date: '16/05', pending: 4, inProgress: 3, completed: 3 },
      { date: '17/05', pending: 3, inProgress: 4, completed: 5 },
      { date: '18/05', pending: 5, inProgress: 4, completed: 7 },
      { date: '19/05', pending: 6, inProgress: 5, completed: 9 },
      { date: '20/05', pending: 7, inProgress: 6, completed: 11 },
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
