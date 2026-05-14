function RequestList({ requests }) {
  return (
    <section className="dashboard-panel">
      <div className="dashboard-panel__header">
        <h2>Solicitacoes Recentes</h2>
        <span>Mocks iniciais</span>
      </div>

      <div className="request-list">
        {requests.map((request) => (
          <article className="request-card" key={request.id}>
            <div>
              <span className="request-card__id">#{request.id}</span>
              <h3>{request.title}</h3>
              <p>{request.category}</p>
            </div>

            <div className="request-card__meta">
              <span>{request.date}</span>
              <strong>{request.status}</strong>
            </div>

            <div className="progress request-card__progress" role="progressbar">
              <div className="progress-bar" style={{ width: `${request.progress}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RequestList;
