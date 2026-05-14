function MetricCard({ icon, label, value }) {
  return (
    <article className="metric-card">
      <span className="metric-card__icon">{icon}</span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

export default MetricCard;
