import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard.jsx';
import { createVisitorSession } from '@/services/auth/authService.js';

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isVisitorLoading, setIsVisitorLoading] = useState(false);

  const handleVisitorAccess = async () => {
    setError('');
    setIsVisitorLoading(true);

    try {
      const response = await createVisitorSession();
      localStorage.setItem('portal.auth', JSON.stringify(response.data));
      navigate('/', { state: { message: 'Voce entrou como visitante.' } });
    } catch {
      setError('Nao foi possivel iniciar o acesso anonimo agora.');
    } finally {
      setIsVisitorLoading(false);
    }
  };

  return (
    <AuthCard
      eyebrow="Acesso"
      subtitle="Entre com sua conta ou continue como visitante para usar as funcionalidades publicas."
      title="Portal do Cidadao"
    >
      {location.state?.message && <div className="alert alert-success">{location.state.message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="auth-login-placeholder">
        <label className="form-label" htmlFor="loginEmail">
          Email
        </label>
        <input className="form-control" disabled id="loginEmail" placeholder="Login sera ativado no fluxo JWT" />

        <label className="form-label mt-3" htmlFor="loginPassword">
          Senha
        </label>
        <input className="form-control" disabled id="loginPassword" placeholder="********" type="password" />

        <button className="btn btn-secondary w-100 mt-4" disabled type="button">
          Entrar
        </button>
      </div>

      <button
        className="btn btn-outline-dark w-100 mt-3"
        disabled={isVisitorLoading}
        onClick={handleVisitorAccess}
        type="button"
      >
        {isVisitorLoading ? 'Iniciando acesso...' : 'Entrar Anonimamente'}
      </button>

      <p className="auth-form__footer">
        Ainda nao possui conta? <Link to="/cadastro">Criar conta</Link>
      </p>
    </AuthCard>
  );
}

export default LoginPage;
