import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="container py-5">
      <h1 className="h3">Página não encontrada</h1>
      <p className="text-secondary">O endereço informado não existe no Portal do Cidadão.</p>
      <Link className="btn btn-primary" to="/">
        Voltar ao início
      </Link>
    </main>
  );
}

export default NotFoundPage;
