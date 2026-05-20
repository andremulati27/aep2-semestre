const AUTH_STORAGE_KEY = 'portal.auth';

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
    return null;
  }
}

export function storeAuth(authData, keepLogged = true) {
  const storage = keepLogged ? localStorage : sessionStorage;
  const fallbackStorage = keepLogged ? sessionStorage : localStorage;

  fallbackStorage.removeItem(AUTH_STORAGE_KEY);
  storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
}

export function persistAuthStorageMode(keepLogged) {
  const auth = getStoredAuth();

  if (auth) {
    storeAuth(auth, keepLogged);
  }
}

export function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
}
