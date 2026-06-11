import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { usePreferences } from '@/contexts/PreferencesContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import { getStoredAuth, updateStoredAuth } from '@/services/auth/authStorage.js';
import { getProfile, updateProfile, uploadAvatar } from '@/services/profile/profileService.js';
import { playSystemSound } from '@/services/system/systemSound.js';

function ProfilePage() {
  const auth = getStoredAuth();
  const { preferences } = usePreferences();
  const { showToast } = useToast();
  const [profile, setProfile] = useState({
    fullName: auth?.fullName ?? '',
    phone: '',
    email: auth?.email ?? '',
    avatarPath: '',
    temporary: Boolean(auth?.temporary),
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [avatarPreview, setAvatarPreview] = useState('');
  const isVisitor = Boolean(profile.temporary || auth?.temporary);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => setError('Nao foi possivel carregar o perfil agora.'));
  }, []);

  useEffect(
    () => () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    },
    [avatarPreview],
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      const updatedProfile = await updateProfile({
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
      });
      setProfile(updatedProfile);
      updateStoredAuth({ fullName: updatedProfile.fullName, email: updatedProfile.email });
      playSystemSound(preferences, 'success');
      setMessage('Perfil atualizado com sucesso.');
      showToast('Perfil atualizado com sucesso.');
    } catch (requestError) {
      const errorMessage = requestError.response?.data?.message ?? 'Nao foi possivel salvar o perfil agora.';
      playSystemSound(preferences, 'error');
      setError(errorMessage);
      showToast(errorMessage, 'error');
    }
  };

  const handleAvatarUpload = async (file) => {
    if (!file) {
      return;
    }

    setError('');
    const nextPreview = URL.createObjectURL(file);
    setAvatarPreview(nextPreview);

    try {
      const updatedProfile = await uploadAvatar(file);
      setProfile(updatedProfile);
      playSystemSound(preferences, 'success');
      showToast('Foto de perfil atualizada.');
    } catch (requestError) {
      const errorMessage = requestError.response?.data?.message ?? 'Nao foi possivel atualizar a foto.';
      playSystemSound(preferences, 'error');
      setError(errorMessage);
      showToast(errorMessage, 'error');
    }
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
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="profile-summary">
          <div className="profile-avatar">
            {isVisitor ? (
              <span>UV</span>
            ) : avatarPreview ? (
              <img alt="Foto de perfil" src={avatarPreview} />
            ) : (
              <span>{profile.fullName?.slice(0, 2).toUpperCase() || 'PC'}</span>
            )}
          </div>
          <div>
            <strong>{isVisitor ? 'Usuario Visitante' : profile.fullName}</strong>
            <span>{isVisitor ? 'Edicao de perfil indisponivel para acesso anonimo.' : profile.email}</span>
          </div>
          {!isVisitor && (
            <label className="avatar-upload-button">
              <Camera aria-hidden="true" size={16} />
              Alterar foto
              <input accept="image/*" onChange={(event) => handleAvatarUpload(event.target.files[0])} type="file" />
            </label>
          )}
        </div>
        <form className="request-form" onSubmit={handleSubmit}>
          <label>
            Nome completo
            <input
              disabled={isVisitor}
              required
              type="text"
              value={profile.fullName ?? ''}
              onChange={(event) => setProfile({ ...profile, fullName: event.target.value })}
            />
          </label>
          <label>
            Email
            <input
              disabled={isVisitor}
              required
              type="email"
              value={profile.email ?? ''}
              onChange={(event) => setProfile({ ...profile, email: event.target.value })}
            />
          </label>
          <label>
            Telefone
            <input
              disabled={isVisitor}
              required
              type="text"
              value={profile.phone ?? ''}
              onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
            />
          </label>
          <button className="btn btn-dark" disabled={isVisitor} type="submit">
            Salvar perfil
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default ProfilePage;
