import { Activity, CircleCheck, Clock3, Inbox, XCircle } from 'lucide-react';

const metricIcons = {
  total: Inbox,
  inProgress: Activity,
  pending: Clock3,
  completed: CircleCheck,
  canceled: XCircle,
};

function MetricCard({ id, label, trend, value }) {
  const SafeIcon = metricIcons[id] ?? Inbox;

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
        <p>{label ?? 'Metrica'}</p>
      </div>
    </article>
  );
}

export default MetricCard;
