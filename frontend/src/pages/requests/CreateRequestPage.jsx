import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, X } from 'lucide-react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { createRequest, uploadRequestAttachment } from '@/services/requests/requestsService.js';
import { playSystemSound } from '@/services/system/systemSound.js';

const initialForm = {
  title: '',
  description: '',
  category: 'Infraestrutura',
  location: '',
  occurrenceType: 'Iluminacao publica',
  observations: '',
};

function CreateRequestPage() {
  const navigate = useNavigate();
  const { preferences } = usePreferences();
  const { showToast } = useToast();
  const [form, setForm] = useState(initialForm);
  const [attachments, setAttachments] = useState([]);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const attachmentPreviews = useMemo(
    () => attachments.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [attachments],
  );

  useEffect(
    () => () => {
      attachmentPreviews.forEach((preview) => URL.revokeObjectURL(preview.url));
    },
    [attachmentPreviews],
  );

  const handleFiles = (files) => {
    const nextFiles = Array.from(files ?? []).filter((file) => file.type.startsWith('image/'));
    setAttachments((currentFiles) => [...currentFiles, ...nextFiles].slice(0, 4));
  };

  const removeAttachment = (index) => {
    setAttachments((currentFiles) => currentFiles.filter((_, currentIndex) => currentIndex !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      const request = await createRequest(form);
      await Promise.all(attachments.map((file) => uploadRequestAttachment(request.id, file)));
      playSystemSound(preferences, 'success');
      showToast('Solicitacao criada com sucesso.');
      navigate('/minhas-solicitacoes', { state: { message: 'Solicitacao criada com sucesso.' } });
    } catch (requestError) {
      const errorMessage = requestError.response?.data?.message ?? 'Nao foi possivel criar a solicitacao.';
      playSystemSound(preferences, 'error');
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Nova solicitacao</span>
          <h1>Criar Solicitacao</h1>
          <p>Registre uma demanda para acompanhamento pelo Portal do Cidadao.</p>
        </div>
      </section>

      <section className="dashboard-panel form-panel">
        {error && <div className="alert alert-danger">{error}</div>}
        <form className="request-form" onSubmit={handleSubmit}>
          <label>
            Titulo
            <input
              required
              type="text"
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </label>
          <label>
            Descricao detalhada
            <textarea
              required
              rows="5"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </label>
          <div className="request-form__grid">
            <label>
              Categoria
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                <option>Infraestrutura</option>
                <option>Meio ambiente</option>
                <option>Atendimento</option>
                <option>Saude</option>
                <option>Transporte</option>
                <option>Limpeza urbana</option>
              </select>
            </label>
            <label>
              Tipo da ocorrencia
              <select
                value={form.occurrenceType}
                onChange={(event) => setForm({ ...form, occurrenceType: event.target.value })}
              >
                <option>Iluminacao publica</option>
                <option>Vazamento</option>
                <option>Limpeza</option>
                <option>Manutencao urbana</option>
                <option>Atendimento ao cidadao</option>
              </select>
            </label>
          </div>
          <label>
            Localizacao
            <input
              required
              type="text"
              value={form.location}
              onChange={(event) => setForm({ ...form, location: event.target.value })}
              placeholder="Rua, bairro ou ponto de referencia"
            />
          </label>
          <label>
            Observacoes adicionais
            <textarea
              rows="3"
              value={form.observations}
              onChange={(event) => setForm({ ...form, observations: event.target.value })}
            />
          </label>
          <div
            className="upload-dropzone"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleFiles(event.dataTransfer.files);
            }}
          >
            <ImagePlus aria-hidden="true" size={22} />
            <div>
              <strong>Anexos de imagem</strong>
              <span>Arraste imagens ou selecione arquivos para evidencias.</span>
            </div>
            <input accept="image/*" multiple onChange={(event) => handleFiles(event.target.files)} type="file" />
          </div>
          {attachments.length > 0 && (
            <div className="upload-preview-grid">
              {attachmentPreviews.map(({ file, url }, index) => (
                <div className="upload-preview" key={`${file.name}-${index}`}>
                  <img alt={file.name} src={url} />
                  <button onClick={() => removeAttachment(index)} type="button">
                    <X aria-hidden="true" size={14} />
                  </button>
                  <span>{file.name}</span>
                </div>
              ))}
            </div>
          )}
          <p className="form-helper">A prioridade sera classificada automaticamente conforme categoria e criticidade.</p>
          <button className="btn btn-dark" disabled={isSaving} type="submit">
            {isSaving ? 'Salvando...' : 'Criar solicitacao'}
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default CreateRequestPage;
