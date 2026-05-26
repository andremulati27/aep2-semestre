function MetricCard({ icon: Icon, id, label, trend, value }) {
  return (
    <article className="metric-card">
      <div className="metric-card__top">
        <span className={`metric-card__icon metric-card__icon--${id}`}>
          <Icon aria-hidden="true" size={16} strokeWidth={2} />
        </span>
        <small>{trend}</small>
      </div>
      <div className="metric-card__content">
        <strong>{value}</strong>
        <p>{label}</p>
      </div>
    </article>
  );
}

export default MetricCard;
