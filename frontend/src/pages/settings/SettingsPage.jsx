import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { useState } from 'react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';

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
      ['soundsEnabled', 'Sons do sistema', 'Prepara alertas sonoros para eventos futuros.'],
      ['emailNotifications', 'Notificacoes por email', 'Permite comunicacoes por email quando disponivel.'],
      ['compactMode', 'Compactar dashboard', 'Reduz espacamentos do painel principal.'],
      ['showRecentHistory', 'Exibir historico recente', 'Mantem o historico em destaque em Minhas Solicitacoes.'],
      ['autoRefresh', 'Auto atualizar solicitacoes', 'Atualiza o painel periodicamente.'],
    ],
  },
];

function SettingsPage() {
  const { isPreferencesLoading, preferences, savePreferences } = usePreferences();
  const { showToast } = useToast();
  const [savingKey, setSavingKey] = useState('');

  const handleToggle = async (key) => {
    const nextValue = !preferences[key];
    setSavingKey(key);

    try {
      await savePreferences({ [key]: nextValue });
      showToast('Preferencia atualizada.');
    } catch {
      showToast('Nao foi possivel salvar a preferencia.', 'error');
    } finally {
      setSavingKey('');
    }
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
                    aria-pressed={Boolean(preferences[key])}
                    className={`switch-control ${preferences[key] ? 'is-on' : ''}`}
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
