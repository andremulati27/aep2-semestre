import { Link } from 'react-router-dom';
import { getStoredAuth } from '@/services/auth/authStorage.js';

function DashboardLayout({ children }) {
  const auth = getStoredAuth();

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <span className="app-mark">Portal do Cidadao</span>
          <p>{auth?.temporary ? 'Acesso visitante' : 'Area do cidadao'}</p>
        </div>
        <Link className="btn btn-outline-light btn-sm" to="/login">
          Trocar acesso
        </Link>
      </header>
      {children}
    </main>
  );
}

export default DashboardLayout;
