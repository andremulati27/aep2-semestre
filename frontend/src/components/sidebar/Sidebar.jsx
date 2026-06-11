import {
  Bell,
  FilePlus2,
  LogOut,
  ListChecks,
  Settings,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PortalLogo from '@/components/branding/PortalLogo.jsx';
import { clearAuth } from '@/services/auth/authStorage.js';
import { logoutSession } from '@/services/auth/authService.js';
import { confirmNavigation } from '@/services/navigation/navigationGuard.js';

const mainItems = [
  { icon: ListChecks, label: 'Minhas Solicitacoes', path: '/minhas-solicitacoes' },
  { icon: FilePlus2, label: 'Criar Solicitacao', path: '/criar-solicitacao' },
  { icon: ShieldCheck, label: 'Painel Admin', path: '/painel-admin' },
  { icon: Settings, label: 'Configuracoes', path: '/configuracoes' },
  { icon: UserRound, label: 'Perfil', path: '/perfil' },
];

function Sidebar({ user }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutSession();
    } finally {
      clearAuth();
      navigate('/login', { replace: true, state: { message: 'Sessao encerrada.' } });
    }
  };

  const renderItem = (item) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;

    return (
      <Link
        className={`sidebar-link ${isActive ? 'is-active' : ''}`}
        key={item.label}
        onClick={(event) => {
          if (!confirmNavigation(item.path)) {
            event.preventDefault();
          }
        }}
        to={item.path}
      >
        <Icon aria-hidden="true" size={17} strokeWidth={1.9} />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <PortalLogo compact={false} tone="light" />
      </div>

      <nav className="sidebar__nav" aria-label="Navegacao principal">
        <span className="sidebar__section">Menu</span>
        {mainItems.map(renderItem)}
      </nav>

      <div className="sidebar-user">
        <div className="sidebar-user__avatar">
          <Bell size={16} strokeWidth={1.9} />
        </div>
        <div>
          <strong>{user?.fullName ?? 'Visitante'}</strong>
          <span>{user?.temporary ? 'Visitante' : 'Cidadao'}</span>
        </div>
        <button className="sidebar-logout" onClick={handleLogout} title="Sair" type="button">
          <LogOut aria-hidden="true" size={15} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
