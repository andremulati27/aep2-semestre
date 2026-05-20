import { Navigate } from 'react-router-dom';
import { getStoredAuth } from '@/services/auth/authStorage.js';

function ProtectedRoute({ children }) {
  const auth = getStoredAuth();

  if (!auth?.token) {
    return <Navigate replace to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
