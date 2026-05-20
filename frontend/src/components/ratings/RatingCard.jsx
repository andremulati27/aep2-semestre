import { useState } from 'react';
import { Star } from 'lucide-react';
import { saveRating } from '@/services/ratings/ratingService.js';

function RatingCard({ requests }) {
  const [requestId, setRequestId] = useState(requests[0]?.id ?? '');
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (!requestId || score === 0) {
      setMessage('Selecione uma solicitacao e uma nota.');
      return;
    }

    try {
      await saveRating({ requestId: Number(requestId), score });
      setMessage('Avaliacao salva com sucesso.');
    } catch {
      setMessage('Nao foi possivel salvar a avaliacao agora.');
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
          {requests.map((request) => (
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

      <button className="btn btn-dark w-100" onClick={handleSave} type="button">
        Salvar avaliacao
      </button>
      {message && <p className="rating-panel__message">{message}</p>}
    </section>
  );
}

export default RatingCard;
