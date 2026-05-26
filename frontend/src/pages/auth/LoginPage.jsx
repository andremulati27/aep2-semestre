import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard.jsx';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { storeAuth } from '@/services/auth/authStorage.js';
import { createVisitorSession, loginUser } from '@/services/auth/authService.js';

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { syncPreferences } = usePreferences();
  const { showToast } = useToast();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isVisitorLoading, setIsVisitorLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');

    setIsLoginLoading(true);

    try {
      const response = await loginUser(credentials);
      storeAuth(response.data);
      await syncPreferences();
      showToast('Login realizado com sucesso!');
      navigate('/minhas-solicitacoes', { state: { message: 'Login realizado com sucesso.' } });
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Email ou senha inválidos.');
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleVisitorAccess = async () => {
    setError('');
    setIsVisitorLoading(true);

    try {
      const response = await createVisitorSession();
      storeAuth(response.data);
      await syncPreferences();
      showToast('Login realizado com sucesso!');
      navigate('/minhas-solicitacoes', { state: { message: 'Você entrou como visitante.' } });
    } catch {
      setError('Não foi possível iniciar o acesso anônimo agora.');
    } finally {
      setIsVisitorLoading(false);
    }
  };

  return (
    <AuthCard
      eyebrow="Acesso"
      footerNote="O Portal do Cidadão centraliza solicitações públicas, acompanhamento de serviços e comunicação entre cidadãos e órgãos responsáveis."
      mode="login"
      subtitle="Entre com sua conta ou continue como visitante."
      title="Portal do Cidadão"
    >
      {location.state?.message && <div className="alert alert-success">{location.state.message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="auth-login-placeholder" noValidate onSubmit={handleLogin}>
        <label className="form-label" htmlFor="loginEmail">
          Email
        </label>
        <input
          className="form-control"
          id="loginEmail"
          onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
          required
          type="text"
          value={credentials.email}
        />

        <label className="form-label mt-3" htmlFor="loginPassword">
          Senha
        </label>
        <input
          className="form-control"
          id="loginPassword"
          onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
          required
          type="password"
          value={credentials.password}
        />

        <button className="btn btn-dark w-100 mt-4" disabled={isLoginLoading} type="submit">
          {isLoginLoading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <button
        className="btn btn-outline-dark w-100 mt-3"
        disabled={isVisitorLoading}
        onClick={handleVisitorAccess}
        type="button"
      >
        {isVisitorLoading ? 'Entrando...' : 'Entrar anonimamente'}
      </button>

      <Link className="btn btn-link auth-create-link" to="/cadastro">
        Criar conta
      </Link>
    </AuthCard>
  );
}

export default LoginPage;
