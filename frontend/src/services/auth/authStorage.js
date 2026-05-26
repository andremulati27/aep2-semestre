const AUTH_STORAGE_KEY = 'portal.auth';
const AUTH_CHANGED_EVENT = 'portal:auth-changed';

function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function getStoredAuth() {
  const rawAuth = localStorage.getItem(AUTH_STORAGE_KEY) ?? sessionStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawAuth) {
    return null;
  }

  try {
    return JSON.parse(rawAuth);
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    notifyAuthChanged();
    return null;
  }
}

export function getAuthStorageMode() {
  return localStorage.getItem(AUTH_STORAGE_KEY) ? 'local' : 'session';
}

export function storeAuth(authData, keepLogged = true) {
  const storage = keepLogged ? localStorage : sessionStorage;
  const fallbackStorage = keepLogged ? sessionStorage : localStorage;

  fallbackStorage.removeItem(AUTH_STORAGE_KEY);
  storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
  notifyAuthChanged();
}

export function persistAuthStorageMode(keepLogged) {
  const auth = getStoredAuth();

  if (auth) {
    storeAuth(auth, keepLogged);
  }
}

export function updateStoredAuth(patch) {
  const auth = getStoredAuth();

  if (!auth) {
    return null;
  }

  const nextAuth = { ...auth, ...patch };
  const keepLogged = getAuthStorageMode() === 'local';
  storeAuth(nextAuth, keepLogged);
  return nextAuth;
}

export function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  notifyAuthChanged();
}

export { AUTH_CHANGED_EVENT };
