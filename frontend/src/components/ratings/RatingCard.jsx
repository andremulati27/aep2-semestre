import { useEffect, useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { saveRating } from '@/services/ratings/ratingService.js';
import { playSystemSound } from '@/services/system/systemSound.js';

function RatingCard({ onRated = () => undefined, requests = [] }) {
  const safeRequests = useMemo(() => (Array.isArray(requests) ? requests : []), [requests]);
  const { preferences } = usePreferences();
  const { showToast } = useToast();
  const [requestId, setRequestId] = useState('');
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!safeRequests.some((request) => String(request.id) === String(requestId))) {
      setRequestId(safeRequests[0]?.id ? String(safeRequests[0].id) : '');
    }
  }, [requestId, safeRequests]);

  const handleSave = async () => {
    if (!requestId || score === 0) {
      playSystemSound(preferences, 'error');
      showToast('Selecione uma solicitacao e uma nota.', 'error');
      return;
    }

    try {
      await saveRating({ requestId: Number(requestId), score });
      playSystemSound(preferences, 'success');
      showToast('Avaliacao salva com sucesso.');
      onRated(Number(requestId));
      setScore(0);
    } catch {
      playSystemSound(preferences, 'error');
      showToast('Nao foi possivel salvar a avaliacao agora.', 'error');
    }
  };

  return (
    <section className="dashboard-panel rating-panel">
      <div className="dashboard-panel__header">
        <h2>Avaliacao de Atendimento</h2>
        <span>1 a 5 estrelas</span>
      </div>

      <label className="rating-panel__field">
        Solicitacao
        <select value={requestId} onChange={(event) => setRequestId(event.target.value)}>
          <option value="">Selecione</option>
          {safeRequests.map((request) => (
            <option key={request.id} value={request.id}>
              #{request.id} - {request.title}
            </option>
          ))}
        </select>
      </label>

      <div className="rating-stars" aria-label="Nota do atendimento">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            aria-label={`Avaliar com ${star} estrelas`}
            className={star <= score ? 'is-selected' : ''}
            key={star}
            onClick={() => setScore(star)}
            type="button"
          >
            <Star fill="currentColor" size={22} strokeWidth={1.8} />
          </button>
        ))}
      </div>

      <button className="btn btn-dark w-100" disabled={safeRequests.length === 0} onClick={handleSave} type="button">
        Salvar avaliacao
      </button>
    </section>
  );
}

export default RatingCard;
