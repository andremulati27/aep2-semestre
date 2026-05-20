import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { createRequest } from '@/services/requests/requestsService.js';

const initialForm = {
  title: '',
  description: '',
  category: 'Infraestrutura',
  priority: 'MEDIA',
};

function CreateRequestPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      await createRequest(form);
      navigate('/minhas-solicitacoes', { state: { message: 'Solicitacao criada com sucesso.' } });
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Nao foi possivel criar a solicitacao.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Novo protocolo</span>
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
            Descricao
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
              </select>
            </label>
            <label>
              Prioridade
              <select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                <option value="BAIXA">Baixa</option>
                <option value="MEDIA">Media</option>
                <option value="ALTA">Alta</option>
              </select>
            </label>
          </div>
          <button className="btn btn-dark" disabled={isSaving} type="submit">
            {isSaving ? 'Salvando...' : 'Criar solicitacao'}
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default CreateRequestPage;
