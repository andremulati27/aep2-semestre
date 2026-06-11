function DashboardHeader({ user }) {
  const firstName = user?.fullName?.split(' ')[0] ?? 'Cidadão';

  return (
    <header className="dashboard-topbar">
      <div>
        <span className="dashboard-kicker">Central de atendimento</span>
        <h1>Minhas Solicitações</h1>
        <p>Olá, {firstName}. Acompanhe suas solicitações e próximas etapas em um único painel.</p>
      </div>
    </header>
  );
}

export default DashboardHeader;
