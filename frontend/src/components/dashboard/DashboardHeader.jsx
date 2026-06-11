function DashboardHeader({ user }) {
  const firstName = user?.fullName?.split(' ')[0] ?? 'Cidadao';

  return (
    <header className="dashboard-topbar">
      <div>
        <span className="dashboard-kicker">Central de atendimento</span>
        <h1>Minhas Solicitacoes</h1>
        <p>Ola, {firstName}. Acompanhe suas solicitacoes e proximas etapas em um unico painel.</p>
      </div>
    </header>
  );
}

export default DashboardHeader;
