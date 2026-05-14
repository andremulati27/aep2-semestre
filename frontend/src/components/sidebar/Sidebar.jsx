import {
  Bell,
  Clock3,
  FilePlus2,
  LayoutDashboard,
  ListChecks,
  Settings,
  UserRound,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PortalLogo from '@/components/branding/PortalLogo.jsx';

const mainItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: ListChecks, label: 'Minhas Solicitacoes', path: '/dashboard?view=minhas' },
  { icon: FilePlus2, label: 'Nova Solicitacao', path: '/dashboard?view=nova' },
  { icon: Clock3, label: 'Historico', path: '/dashboard?view=historico' },
];

const secondaryItems = [
  { icon: UserRound, label: 'Perfil', path: '/dashboard?view=perfil' },
  { icon: Settings, label: 'Configuracoes', path: '/dashboard?view=configuracoes' },
];

function Sidebar({ user }) {
  const location = useLocation();

  const renderItem = (item) => {
    const Icon = item.icon;
    const isActive = location.pathname === '/dashboard' && item.label === 'Dashboard';

    return (
      <Link className={`sidebar-link ${isActive ? 'is-active' : ''}`} key={item.label} to={item.path}>
        <Icon aria-hidden="true" size={17} strokeWidth={1.9} />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <PortalLogo />
      </div>

      <nav className="sidebar__nav" aria-label="Navegacao principal">
        <span className="sidebar__section">Menu</span>
        {mainItems.map(renderItem)}
      </nav>

      <nav className="sidebar__nav sidebar__nav--secondary" aria-label="Navegacao secundaria">
        <span className="sidebar__section">Conta</span>
        {secondaryItems.map(renderItem)}
      </nav>

      <div className="sidebar-user">
        <div className="sidebar-user__avatar">
          <Bell size={16} strokeWidth={1.9} />
        </div>
        <div>
          <strong>{user?.fullName ?? 'Visitante'}</strong>
          <span>{user?.temporary ? 'Sessao demo' : 'Cidadao'}</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
