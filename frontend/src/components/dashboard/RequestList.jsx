function RequestList({ requests, title = 'Historico de Solicitacoes' }) {
  return (
    <section className="dashboard-panel requests-panel">
      <div className="dashboard-panel__header">
        <h2>{title}</h2>
        <span>Paginacao futura</span>
      </div>

      <div className="request-list">
        {requests.map((request) => (
          <article className="request-card" key={request.id}>
            <div className="request-card__main">
              <span className="request-card__id">#{request.id}</span>
              <div>
                <h3>{request.title}</h3>
                <p>{request.category}</p>
              </div>
            </div>

            <div className="request-card__meta">
              <span className={`status-pill status-pill--${request.statusKey}`}>{request.status}</span>
              <span className={`priority-pill priority-pill--${request.priorityKey}`}>{request.priority}</span>
              <span>{request.assignedTo}</span>
              <span>{request.date}</span>
            </div>

            <div
              aria-label={`Andamento ${request.progress}%`}
              className="progress request-card__progress"
              role="progressbar"
            >
              <div className="progress-bar" style={{ width: `${request.progress}%` }} />
            </div>
          </article>
        ))}
        {requests.length === 0 && <p className="empty-state">Nenhuma solicitacao encontrada para os filtros atuais.</p>}
      </div>
    </section>
  );
}

export default RequestList;
