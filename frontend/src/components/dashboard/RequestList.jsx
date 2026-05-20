function RequestList({ requests, title = 'Historico de Solicitacoes' }) {
  const initialsFor = (name) =>
    name
      ?.split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'AT';

  return (
    <section className="dashboard-panel requests-panel">
      <div className="dashboard-panel__header">
        <h2>{title}</h2>
        <span>Atendimento e andamento</span>
      </div>

      <div className="request-history">
        <div className="request-history__head">
          <span>Protocolo</span>
          <span>Responsavel</span>
          <span>Status</span>
          <span>Prioridade</span>
          <span>Data</span>
          <span>Andamento</span>
        </div>
        {requests.map((request) => (
          <article className="request-history__row" key={request.id}>
            <div className="request-history__protocol">
              <strong>#{request.id}</strong>
              <div>
                <h3>{request.title}</h3>
                <p>{request.category}</p>
              </div>
            </div>

            <div className="request-history__assignee">
              <span className="assignee-avatar">{initialsFor(request.assignedTo)}</span>
              <span>{request.assignedTo}</span>
            </div>

            <span className={`status-pill status-pill--${request.statusKey}`}>{request.status}</span>
            <span className={`priority-pill priority-pill--${request.priorityKey}`}>{request.priority}</span>
            <span className="request-history__date">{request.date}</span>

            <div className="request-history__progress">
              <div
                aria-label={`Andamento ${request.progress}%`}
                className="progress request-card__progress"
                role="progressbar"
              >
                <div className="progress-bar" style={{ width: `${request.progress}%` }} />
              </div>
              <strong>{request.progress}%</strong>
            </div>
          </article>
        ))}
        {requests.length === 0 && <p className="empty-state">Nenhuma solicitacao encontrada para os filtros atuais.</p>}
      </div>
    </section>
  );
}

export default RequestList;
