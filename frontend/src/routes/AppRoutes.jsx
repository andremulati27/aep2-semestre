import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '@/routes/ProtectedRoute.jsx';

const HomePage = lazy(() => import('@/pages/HomePage.jsx'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage.jsx'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage.jsx'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage.jsx'));
const CreateRequestPage = lazy(() => import('@/pages/requests/CreateRequestPage.jsx'));
const MyRequestsPage = lazy(() => import('@/pages/requests/MyRequestsPage.jsx'));
const ProfilePage = lazy(() => import('@/pages/profile/ProfilePage.jsx'));
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage.jsx'));
const AdminPanelPage = lazy(() => import('@/pages/admin/AdminPanelPage.jsx'));

function AppRoutes() {
  return (
    <Suspense fallback={<div className="route-loader" />}>
      <Routes>
        <Route path="/" element={<Navigate replace to="/login" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/cadastro" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Navigate replace to="/minhas-solicitacoes" />} />
        <Route
          path="/minhas-solicitacoes"
          element={
            <ProtectedRoute>
              <MyRequestsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/criar-solicitacao"
          element={
            <ProtectedRoute>
              <CreateRequestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracoes"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/painel-admin"
          element={
            <ProtectedRoute>
              <AdminPanelPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
