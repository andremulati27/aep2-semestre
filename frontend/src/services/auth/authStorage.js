import {
  getJsonStorageItem,
  getStorageItem,
  removeStorageItem,
  setJsonStorageItem,
} from '@/services/storage/safeStorage.js';

const AUTH_STORAGE_KEY = 'portal.auth';
const AUTH_CHANGED_EVENT = 'portal:auth-changed';
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function getStoredAuth() {
  const auth = getJsonStorageItem(localStorage, AUTH_STORAGE_KEY) ?? getJsonStorageItem(sessionStorage, AUTH_STORAGE_KEY);

  if (!isStoredAuthValid(auth)) {
    removeStorageItem(localStorage, AUTH_STORAGE_KEY);
    removeStorageItem(sessionStorage, AUTH_STORAGE_KEY);
    return null;
  }

  return auth;
}

export function getAuthStorageMode() {
  return getStorageItem(localStorage, AUTH_STORAGE_KEY) ? 'local' : 'session';
}

export function storeAuth(authData, keepLogged = true) {
  const storage = keepLogged ? localStorage : sessionStorage;
  const fallbackStorage = keepLogged ? sessionStorage : localStorage;

  removeStorageItem(fallbackStorage, AUTH_STORAGE_KEY);
  setJsonStorageItem(storage, AUTH_STORAGE_KEY, {
    ...authData,
    sessionValidatedAt: authData?.sessionValidatedAt ?? new Date().toISOString(),
  });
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
  removeStorageItem(localStorage, AUTH_STORAGE_KEY);
  removeStorageItem(sessionStorage, AUTH_STORAGE_KEY);
  notifyAuthChanged();
}

export { AUTH_CHANGED_EVENT };

function isStoredAuthValid(auth) {
  return Boolean(
    auth
      && Number.isFinite(Number(auth.userId))
      && Number(auth.userId) > 0
      && typeof auth.token === 'string'
      && UUID_PATTERN.test(auth.token),
  );
}
