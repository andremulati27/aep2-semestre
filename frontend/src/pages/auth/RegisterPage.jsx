import { useNavigate } from 'react-router-dom';
import AuthCard from '@/components/auth/AuthCard.jsx';
import RegisterForm from '@/components/auth/RegisterForm.jsx';

function RegisterPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/login', {
      state: {
        message: 'Conta criada com sucesso. Entre com seu email e senha.',
      },
    });
  };

  return (
    <AuthCard
      eyebrow="Cadastro"
      mode="register"
      subtitle="Crie sua conta para acompanhar solicitações e receber atualizações do atendimento público."
      title="Portal do Cidadão"
    >
      <RegisterForm onSuccess={handleSuccess} />
    </AuthCard>
  );
}

export default RegisterPage;
