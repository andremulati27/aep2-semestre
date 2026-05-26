import { useEffect, useState } from 'react';
import Sidebar from '@/components/sidebar/Sidebar.jsx';
import { AUTH_CHANGED_EVENT, getStoredAuth } from '@/services/auth/authStorage.js';

function DashboardLayout({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth());

  useEffect(() => {
    const updateAuth = () => setAuth(getStoredAuth());

    window.addEventListener(AUTH_CHANGED_EVENT, updateAuth);

    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, updateAuth);
    };
  }, []);

  return (
    <div className="app-shell">
      <Sidebar user={auth} />
      <main className="dashboard-shell">{children}</main>
    </div>
  );
}

export default DashboardLayout;
