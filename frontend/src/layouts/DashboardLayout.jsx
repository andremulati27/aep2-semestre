import Sidebar from '@/components/sidebar/Sidebar.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';

function DashboardLayout({ children }) {
  const auth = getStoredAuth();

  return (
    <div className="app-shell">
      <Sidebar user={auth} />
      <main className="dashboard-shell">{children}</main>
    </div>
  );
}

export default DashboardLayout;
