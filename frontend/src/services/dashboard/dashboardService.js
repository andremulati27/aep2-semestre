export function getDashboardSummary() {
  return {
    metrics: [
      { id: 'total', icon: 'TS', label: 'Total de Solicitacoes', value: 24 },
      { id: 'completed', icon: 'OK', label: 'Solicitacoes Concluidas', value: 11 },
      { id: 'pending', icon: 'PD', label: 'Solicitacoes Pendentes', value: 7 },
      { id: 'review', icon: 'AN', label: 'Em Analise', value: 6 },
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
        date: '14/05/2026',
        progress: 62,
      },
      {
        id: 1002,
        title: 'Solicitacao de poda de arvore',
        category: 'Meio ambiente',
        status: 'Pendente',
        date: '13/05/2026',
        progress: 28,
      },
      {
        id: 1003,
        title: 'Atualizacao cadastral municipal',
        category: 'Atendimento',
        status: 'Concluida',
        date: '10/05/2026',
        progress: 100,
      },
    ],
  };
}
