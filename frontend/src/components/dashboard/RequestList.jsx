function RequestList({ requests = [], title = 'Histórico de Solicitações' }) {
  const safeRequests = Array.isArray(requests) ? requests : [];

  return (
    <section className="dashboard-panel requests-panel">
      <div className="dashboard-panel__header">
        <h2>{title}</h2>
        <span>Atendimento e andamento</span>
      </div>

      <div className="request-history">
        <div className="request-history__head">
          <span>Protocolo</span>
          <span>Status</span>
          <span>Prioridade</span>
          <span>Data</span>
          <span>Anexos</span>
          <span>Andamento</span>
        </div>
        {safeRequests.map((request) => (
          <article className="request-history__row" key={request.id}>
            <div className="request-history__protocol">
              <strong>#{request.id}</strong>
              <div>
                <h3>{request.title}</h3>
                <p>{request.category}</p>
              </div>
            </div>

            <span className={`status-pill status-pill--${request.statusKey}`}>{request.status}</span>
            <span className={`priority-pill priority-pill--${request.priorityKey}`}>{request.priority}</span>
            <span className="request-history__date">{request.date}</span>
            <span className="request-history__attachments">{request.attachmentsCount}</span>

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
        {safeRequests.length === 0 && <p className="empty-state">Nenhuma solicitação encontrada para os filtros atuais.</p>}
      </div>
    </section>
  );
}

export default RequestList;
