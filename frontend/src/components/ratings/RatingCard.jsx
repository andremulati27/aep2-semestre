import { useEffect, useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { saveRating } from '@/services/ratings/ratingService.js';
import { playSystemSound } from '@/services/system/systemSound.js';

const completedOnlyMessage = 'A avaliação só pode ser realizada após a conclusão da solicitação.';

function RatingCard({ onRated = () => undefined, requests = [] }) {
  const completedRequests = useMemo(
    () => (Array.isArray(requests) ? requests.filter((request) => request?.statusValue === 'CONCLUIDO') : []),
    [requests],
  );
  const { preferences } = usePreferences();
  const { showToast } = useToast();
  const [requestId, setRequestId] = useState('');
  const [score, setScore] = useState(0);
  const hasCompletedRequests = completedRequests.length > 0;

  useEffect(() => {
    if (!completedRequests.some((request) => String(request.id) === String(requestId))) {
      setRequestId(completedRequests[0]?.id ? String(completedRequests[0].id) : '');
      setScore(0);
    }
  }, [requestId, completedRequests]);

  const handleSave = async () => {
    if (!hasCompletedRequests) {
      playSystemSound(preferences, 'error');
      showToast(completedOnlyMessage, 'error');
      return;
    }

    if (!requestId || score === 0) {
      playSystemSound(preferences, 'error');
      showToast('Selecione uma solicitação concluída e uma nota.', 'error');
      return;
    }

    try {
      await saveRating({ requestId: Number(requestId), score });
      playSystemSound(preferences, 'success');
      showToast('Avaliação realizada com sucesso!');
      onRated(Number(requestId));
      setRequestId('');
      setScore(0);
    } catch (requestError) {
      const message = requestError.response?.data?.message ?? 'Não foi possível salvar a avaliação agora.';
      playSystemSound(preferences, 'error');
      showToast(message, 'error');
    }
  };

  return (
    <section className="dashboard-panel rating-panel">
      <div className="dashboard-panel__header">
        <h2>Avaliação de Atendimento</h2>
        <span>Solicitações concluídas</span>
      </div>

      <label className="rating-panel__field" title={!hasCompletedRequests ? completedOnlyMessage : undefined}>
        Solicitação
        <select
          disabled={!hasCompletedRequests}
          value={requestId}
          onChange={(event) => setRequestId(event.target.value)}
        >
          <option value="">{hasCompletedRequests ? 'Selecione' : 'Nenhuma solicitação disponível para avaliação.'}</option>
          {completedRequests.map((request) => (
            <option key={request.id} value={request.id}>
              #{request.id} - {request.title}
            </option>
          ))}
        </select>
      </label>

      {!hasCompletedRequests && <p className="rating-panel__message">{completedOnlyMessage}</p>}

      <div className="rating-stars" aria-label="Nota do atendimento">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            aria-label={`Avaliar com ${star} estrelas`}
            className={star <= score ? 'is-selected' : ''}
            disabled={!hasCompletedRequests}
            key={star}
            onClick={() => setScore(star)}
            title={!hasCompletedRequests ? completedOnlyMessage : undefined}
            type="button"
          >
            <Star fill="currentColor" size={22} strokeWidth={1.8} />
          </button>
        ))}
      </div>

      <button
        className="btn btn-dark w-100"
        disabled={!hasCompletedRequests}
        onClick={handleSave}
        title={!hasCompletedRequests ? completedOnlyMessage : undefined}
        type="button"
      >
        Salvar avaliação
      </button>
    </section>
  );
}

export default RatingCard;
