import { useEffect, useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth } from '@/services/auth/authStorage.js';
import { getProfile, updateProfile } from '@/services/profile/profileService.js';

function ProfilePage() {
  const auth = getStoredAuth();
  const [profile, setProfile] = useState({
    fullName: auth?.fullName ?? '',
    phone: '',
    email: auth?.email ?? '',
    notificationsEnabled: false,
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedProfile = await updateProfile({
      fullName: profile.fullName,
      phone: profile.phone,
      notificationsEnabled: profile.notificationsEnabled,
    });
    setProfile(updatedProfile);
    setMessage('Perfil atualizado.');
  };

  return (
    <DashboardLayout>
      <section className="dashboard-topbar">
        <div>
          <span className="dashboard-kicker">Conta</span>
          <h1>Perfil</h1>
          <p>Mantenha seus dados de atendimento atualizados.</p>
        </div>
      </section>

      <section className="dashboard-panel form-panel">
        {message && <div className="alert alert-success">{message}</div>}
        <form className="request-form" onSubmit={handleSubmit}>
          <label>
            Nome completo
            <input
              required
              type="text"
              value={profile.fullName ?? ''}
              onChange={(event) => setProfile({ ...profile, fullName: event.target.value })}
            />
          </label>
          <label>
            Email
            <input disabled type="email" value={profile.email ?? ''} />
          </label>
          <label>
            Telefone
            <input
              required
              type="text"
              value={profile.phone ?? ''}
              onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
            />
          </label>
          <label className="form-check form-switch settings-switch">
            <input
              checked={Boolean(profile.notificationsEnabled)}
              className="form-check-input"
              onChange={(event) => setProfile({ ...profile, notificationsEnabled: event.target.checked })}
              type="checkbox"
            />
            <span>Receber notificacoes</span>
          </label>
          <button className="btn btn-dark" type="submit">
            Salvar perfil
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default ProfilePage;
