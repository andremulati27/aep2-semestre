import { Inbox } from 'lucide-react';

function MetricCard({ icon: Icon, id, label, trend, value }) {
  const SafeIcon = Icon ?? Inbox;

  return (
    <article className="metric-card">
      <div className="metric-card__top">
        <span className={`metric-card__icon metric-card__icon--${id}`}>
          <SafeIcon aria-hidden="true" size={16} strokeWidth={2} />
        </span>
        <small>{trend ?? ''}</small>
      </div>
      <div className="metric-card__content">
        <strong>{value ?? 0}</strong>
        <p>{label ?? 'Métrica'}</p>
      </div>
    </article>
  );
}

export default MetricCard;
