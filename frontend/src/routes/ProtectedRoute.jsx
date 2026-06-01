import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getSession } from '@/services/auth/authService.js';
import { clearAuth, getStoredAuth, updateStoredAuth } from '@/services/auth/authStorage.js';

function ProtectedRoute({ children }) {
  const location = useLocation();
  const auth = getStoredAuth();
  const [sessionStatus, setSessionStatus] = useState(auth?.token ? 'checking' : 'anonymous');

  useEffect(() => {
    let isMounted = true;

    async function validateSession() {
      if (!auth?.token || !auth?.userId) {
        clearAuth();
        if (isMounted) {
          setSessionStatus('anonymous');
        }
        return;
      }

      try {
        const response = await getSession();
        updateStoredAuth({ ...response.data, token: auth.token, sessionValidatedAt: new Date().toISOString() });

        if (isMounted) {
          setSessionStatus('ready');
        }
      } catch {
        clearAuth();

        if (isMounted) {
          setSessionStatus('anonymous');
        }
      }
    }

    validateSession();

    return () => {
      isMounted = false;
    };
  }, [auth?.token, auth?.userId]);

  if (sessionStatus === 'checking') {
    return <div className="route-loader" aria-label="Carregando sessão" />;
  }

  if (sessionStatus === 'anonymous') {
    return <Navigate replace state={{ from: location.pathname }} to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
