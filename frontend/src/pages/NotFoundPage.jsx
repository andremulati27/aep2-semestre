import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="container py-5">
      <h1 className="h3">Pagina nao encontrada</h1>
      <p className="text-secondary">O endereco informado nao existe no Portal do Cidadao.</p>
      <Link className="btn btn-primary" to="/">
        Voltar ao inicio
      </Link>
    </main>
  );
}

export default NotFoundPage;
