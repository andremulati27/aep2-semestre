import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { normalizePreferences } from '@/services/preferences/preferencesService.js';
import { setNavigationGuard } from '@/services/navigation/navigationGuard.js';
import { playSystemSound } from '@/services/system/systemSound.js';

const preferenceGroups = [
  {
    title: 'Preferencias',
    items: [
      ['notifications', 'Receber notificacoes', 'Alertas dentro do portal para mudancas de status.'],
      ['darkMode', 'Modo escuro', 'Aplica o tema escuro em toda a interface.'],
      ['keepLogged', 'Manter logado', 'Preserva a sessao local ao reabrir o navegador.'],
    ],
  },
  {
    title: 'Experiencia',
    items: [
      ['soundsEnabled', 'Sons do sistema', 'Ativa retornos sonoros para acoes importantes.'],
      ['emailNotifications', 'Notificacoes por email', 'Permite comunicacoes por email quando disponivel.'],
      ['compactMode', 'Compactar dashboard', 'Reduz espacamentos do painel principal.'],
      ['showRecentHistory', 'Exibir historico recente', 'Mantem o historico em destaque em Minhas Solicitacoes.'],
      ['autoRefresh', 'Auto atualizar solicitacoes', 'Atualiza o painel periodicamente.'],
    ],
  },
];

function SettingsPage() {
  const navigate = useNavigate();
  const { isPreferencesLoading, preferences, savePreferences } = usePreferences();
  const safePreferences = useMemo(() => normalizePreferences(preferences), [preferences]);
  const { showToast } = useToast();
  const [draftPreferences, setDraftPreferences] = useState(safePreferences);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingPath, setPendingPath] = useState('');

  useEffect(() => {
    setDraftPreferences(safePreferences);
  }, [safePreferences]);

  const changedFields = useMemo(
    () => Object.keys(draftPreferences).filter((key) => draftPreferences[key] !== safePreferences[key]),
    [draftPreferences, safePreferences],
  );
  const hasChanges = changedFields.length > 0;

  useEffect(() => {
    setNavigationGuard((path) => {
      if (!hasChanges) {
        return true;
      }

      setPendingPath(path);
      return false;
    });

    return () => setNavigationGuard(null);
  }, [hasChanges]);

  const handleToggle = (key) => {
    setDraftPreferences((currentPreferences) => ({
      ...currentPreferences,
      [key]: !currentPreferences[key],
    }));
  };

  const handleApply = async () => {
    if (!hasChanges) {
      return;
    }

    const patch = changedFields.reduce((payload, key) => ({ ...payload, [key]: draftPreferences[key] }), {});
    setIsSaving(true);

    try {
      await savePreferences(patch);
      playSystemSound(draftPreferences, 'success');
      showToast('Configuracoes aplicadas.');
    } catch {
      playSystemSound(draftPreferences, 'error');
      showToast('Nao foi possivel salvar as configuracoes.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const discardAndNavigate = () => {
    setDraftPreferences(safePreferences);
    setPendingPath('');
    setNavigationGuard(null);
    navigate(pendingPath);
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Preferencias</span>
          <h1>Configuracoes</h1>
          <p>Ajustes persistidos para sua experiencia no portal.</p>
        </div>
      </section>

      <section className="dashboard-panel form-panel settings-panel">
        <div className="settings-board">
          {preferenceGroups.map((group) => (
            <div className="settings-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.items.map(([key, label, description]) => (
                <div className="settings-row" key={key}>
                  <div>
                    <strong>{label}</strong>
                    <span>{description}</span>
                  </div>
                  <button
                    aria-label={`${draftPreferences[key] ? 'Desativar' : 'Ativar'} ${label}`}
                    aria-pressed={Boolean(draftPreferences[key])}
                    className={`switch-control ${draftPreferences[key] ? 'is-on' : ''}`}
                    disabled={isPreferencesLoading || isSaving}
                    onClick={() => handleToggle(key)}
                    type="button"
                  >
                    <span />
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>

        <footer className="settings-footer">
          <span>{hasChanges ? `${changedFields.length} alteracao(oes) pendente(s)` : 'Nenhuma alteracao pendente'}</span>
          <button className="btn btn-dark" disabled={!hasChanges || isSaving} onClick={handleApply} type="button">
            {isSaving ? 'Aplicando...' : 'Aplicar configuracoes'}
          </button>
        </footer>
      </section>

      {pendingPath && (
        <div className="portal-modal-backdrop" role="presentation">
          <div className="portal-modal">
            <h2>Alteracoes nao salvas</h2>
            <p>Voce tem configuracoes pendentes. Salve antes de sair ou descarte as mudancas.</p>
            <div className="modal-actions">
              <button className="btn btn-light" onClick={() => setPendingPath('')} type="button">
                Continuar editando
              </button>
              <button className="btn btn-dark" onClick={discardAndNavigate} type="button">
                Sair sem salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default SettingsPage;
