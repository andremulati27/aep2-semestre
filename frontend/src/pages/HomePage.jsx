import { Link, useLocation } from 'react-router-dom';

function HomePage() {
  const location = useLocation();

  return (
    <main className="min-vh-100 bg-body-tertiary">
      <nav className="navbar navbar-expand-lg bg-white border-bottom">
        <div className="container gap-3">
          <span className="navbar-brand fw-semibold">Portal do Cidadão</span>
          <div className="d-flex gap-2 ms-auto">
            <Link className="btn btn-outline-secondary btn-sm" to="/login">
              Entrar
            </Link>
            <Link className="btn btn-dark btn-sm" to="/cadastro">
              Criar conta
            </Link>
          </div>
        </div>
      </nav>

      <section className="container py-5">
        {location.state?.message && <div className="alert alert-success">{location.state.message}</div>}
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="text-uppercase text-primary fw-semibold small mb-2">
              Serviços públicos digitais
            </p>
            <h1 className="display-5 fw-bold mb-3">Acompanhe solicitações em um só lugar</h1>
            <p className="lead text-secondary mb-4">
              Estrutura inicial pronta para receber os fluxos de cidadãos e administradores.
            </p>
            <div className="d-flex gap-2 flex-wrap">
              <button className="btn btn-primary" type="button">
                Abrir solicitação
              </button>
              <Link className="btn btn-outline-secondary" to="/login">
                Acompanhar status
              </Link>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="request-panel bg-white border rounded-3 p-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">Resumo inicial</h2>
                <span className="badge text-bg-success">Base ativa</span>
              </div>
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0 d-flex justify-content-between">
                  <span>Frontend</span>
                  <strong>Configurado</strong>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between">
                  <span>Backend</span>
                  <strong>Configurado</strong>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between">
                  <span>Banco local</span>
                  <strong>H2</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
