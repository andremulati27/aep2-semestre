import { Search } from 'lucide-react';

function DashboardHeader({ user }) {
  const firstName = user?.fullName?.split(' ')[0] ?? 'Cidadao';

  return (
    <header className="dashboard-topbar">
      <div>
        <span className="dashboard-kicker">Central de atendimento</span>
        <h1>Minhas Solicitacoes</h1>
        <p>Ola, {firstName}. Acompanhe seus protocolos e proximas etapas em um unico painel.</p>
      </div>

      <label className="dashboard-search">
        <Search aria-hidden="true" size={17} />
        <input placeholder="Buscar solicitacoes" type="search" />
      </label>
    </header>
  );
}

export default DashboardHeader;
