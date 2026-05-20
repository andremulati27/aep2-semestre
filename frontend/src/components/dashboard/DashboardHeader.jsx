import { SlidersHorizontal } from 'lucide-react';

const statusOptions = [
  { label: 'Todos os status', value: 'all' },
  { label: 'Pendente', value: 'pending' },
  { label: 'Em analise', value: 'review' },
  { label: 'Concluida', value: 'completed' },
];

const priorityOptions = [
  { label: 'Todas prioridades', value: 'all' },
  { label: 'Alta', value: 'high' },
  { label: 'Media', value: 'medium' },
  { label: 'Baixa', value: 'low' },
];

function DashboardHeader({ categories = [], filters, onFilterChange, user }) {
  const firstName = user?.fullName?.split(' ')[0] ?? 'Cidadao';

  return (
    <header className="dashboard-topbar">
      <div>
        <span className="dashboard-kicker">Central de atendimento</span>
        <h1>Minhas Solicitacoes</h1>
        <p>Ola, {firstName}. Acompanhe seus protocolos e proximas etapas em um unico painel.</p>
      </div>

      <details className="filter-menu">
        <summary>
          <SlidersHorizontal aria-hidden="true" size={17} />
          Filtros
        </summary>
        <div className="filter-menu__panel">
          <label>
            Status
            <select value={filters.status} onChange={(event) => onFilterChange('status', event.target.value)}>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Prioridade
            <select value={filters.priority} onChange={(event) => onFilterChange('priority', event.target.value)}>
              {priorityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Categoria
            <select value={filters.category} onChange={(event) => onFilterChange('category', event.target.value)}>
              <option value="all">Todas categorias</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
    </header>
  );
}

export default DashboardHeader;
