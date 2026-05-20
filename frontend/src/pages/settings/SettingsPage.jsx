import { useEffect, useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getSettings, updateSettings } from '@/services/profile/profileService.js';

function SettingsPage() {
  const [settings, setSettings] = useState({
    notificationsEnabled: false,
    preferredLanguage: 'pt-BR',
    visualDensity: 'compact',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    getSettings()
      .then(setSettings)
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedSettings = await updateSettings({ notificationsEnabled: settings.notificationsEnabled });
    setSettings(updatedSettings);
    setMessage('Configuracoes salvas.');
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
        {message && <div className="alert alert-success">{message}</div>}
        <form className="request-form" onSubmit={handleSubmit}>
          <label className="form-check form-switch settings-switch">
            <input
              checked={Boolean(settings.notificationsEnabled)}
              className="form-check-input"
              onChange={(event) => setSettings({ ...settings, notificationsEnabled: event.target.checked })}
              type="checkbox"
            />
            <span>Notificacoes por atualizacao de solicitacao</span>
          </label>
          <div className="settings-readonly">
            <span>Idioma</span>
            <strong>{settings.preferredLanguage}</strong>
          </div>
          <div className="settings-readonly">
            <span>Densidade visual</span>
            <strong>{settings.visualDensity}</strong>
          </div>
          <button className="btn btn-dark" type="submit">
            Salvar configuracoes
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default SettingsPage;
