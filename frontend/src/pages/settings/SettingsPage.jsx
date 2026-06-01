import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { useState } from 'react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { normalizePreferences } from '@/services/preferences/preferencesService.js';

const preferenceGroups = [
  {
    title: 'Preferências',
    items: [
      ['notifications', 'Receber notificações', 'Alertas dentro do portal para mudanças de status.'],
      ['darkMode', 'Modo escuro', 'Aplica o tema escuro em toda a interface.'],
      ['keepLogged', 'Manter logado', 'Preserva a sessão local ao reabrir o navegador.'],
    ],
  },
  {
    title: 'Experiência',
    items: [
      ['soundsEnabled', 'Sons do sistema', 'Prepara alertas sonoros para eventos futuros.'],
      ['emailNotifications', 'Notificações por email', 'Permite comunicações por email quando disponível.'],
      ['compactMode', 'Compactar dashboard', 'Reduz espaçamentos do painel principal.'],
      ['showRecentHistory', 'Exibir histórico recente', 'Mantém o histórico em destaque em Minhas Solicitações.'],
      ['autoRefresh', 'Auto atualizar solicitações', 'Atualiza o painel periodicamente.'],
    ],
  },
];

function SettingsPage() {
  const { isPreferencesLoading, preferences, savePreferences } = usePreferences();
  const safePreferences = normalizePreferences(preferences);
  const { showToast } = useToast();
  const [savingKey, setSavingKey] = useState('');

  const handleToggle = async (key) => {
    const nextValue = !safePreferences[key];
    setSavingKey(key);

    try {
      await savePreferences({ [key]: nextValue });
      showToast('Preferência atualizada.');
    } catch {
      showToast('Não foi possível salvar a preferência.', 'error');
    } finally {
      setSavingKey('');
    }
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Preferências</span>
          <h1>Configurações</h1>
          <p>Ajustes persistidos para sua experiência no portal.</p>
        </div>
      </section>

      <section className="dashboard-panel form-panel">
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
                    aria-label={`${safePreferences[key] ? 'Desativar' : 'Ativar'} ${label}`}
                    aria-pressed={Boolean(safePreferences[key])}
                    className={`switch-control ${safePreferences[key] ? 'is-on' : ''}`}
                    disabled={isPreferencesLoading || Boolean(savingKey)}
                    onClick={() => handleToggle(key)}
                    type="button"
                  >
                    <span className={savingKey === key ? 'is-saving' : ''} />
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default SettingsPage;
