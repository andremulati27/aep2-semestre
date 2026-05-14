import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { MonitorPlay } from 'lucide-react';
import AuthCard from '@/components/auth/AuthCard.jsx';
import { storeAuth } from '@/services/auth/authStorage.js';
import { createVisitorSession, loginUser } from '@/services/auth/authService.js';

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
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
      navigate('/dashboard', { state: { message: 'Login realizado com sucesso.' } });
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Email ou senha invalidos.');
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleDemoAccess = () => {
    storeAuth({
      userId: 0,
      fullName: 'Cidadao Demo',
      email: 'demo@portal.local',
      role: 'VISITOR',
      temporary: true,
      active: true,
      lastLogin: new Date().toISOString(),
      token: 'demo-local-session',
    });

    navigate('/dashboard', { state: { message: 'Modo demonstracao iniciado.' } });
  };

  const handleVisitorAccess = async () => {
    setError('');
    setIsVisitorLoading(true);

    try {
      const response = await createVisitorSession();
      storeAuth(response.data);
      navigate('/dashboard', { state: { message: 'Voce entrou como visitante.' } });
    } catch {
      setError('Nao foi possivel iniciar o acesso anonimo agora.');
    } finally {
      setIsVisitorLoading(false);
    }
  };

  return (
    <AuthCard
      eyebrow="Acesso"
      footerNote="O Portal do Cidadao centraliza solicitacoes publicas, acompanhamento de servicos e comunicacao entre cidadaos e orgaos responsaveis."
      subtitle="Entre com sua conta ou continue como visitante."
      title="Portal do Cidadao"
    >
      {location.state?.message && <div className="alert alert-success">{location.state.message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="auth-login-placeholder" onSubmit={handleLogin}>
        <label className="form-label" htmlFor="loginEmail">
          Email
        </label>
        <input
          className="form-control"
          id="loginEmail"
          onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
          required
          type="email"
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
        {isVisitorLoading ? 'Iniciando acesso...' : 'Entrar Anonimamente'}
      </button>

      <button className="btn btn-demo w-100 mt-3" onClick={handleDemoAccess} type="button">
        <MonitorPlay aria-hidden="true" size={17} />
        Entrar em Demonstracao
      </button>

      <Link className="btn btn-link auth-create-link" to="/cadastro">
        Criar Conta
      </Link>
    </AuthCard>
  );
}

export default LoginPage;
