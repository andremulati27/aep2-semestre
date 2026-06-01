export function getStorageItem(storage, key) {
  try {
    return storage.getItem(key);
  } catch (error) {
    logStorageError('read', key, error);
    return null;
  }
}

export function setStorageItem(storage, key, value) {
  try {
    storage.setItem(key, value);
    return true;
  } catch (error) {
    logStorageError('write', key, error);
    return false;
  }
}

export function removeStorageItem(storage, key) {
  try {
    storage.removeItem(key);
  } catch (error) {
    logStorageError('remove', key, error);
  }
}

export function getJsonStorageItem(storage, key, fallback = null) {
  const rawValue = getStorageItem(storage, key);

  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue);
  } catch (error) {
    removeStorageItem(storage, key);
    logStorageError('parse', key, error);
    return fallback;
  }
}

export function setJsonStorageItem(storage, key, value) {
  try {
    return setStorageItem(storage, key, JSON.stringify(value));
  } catch (error) {
    logStorageError('serialize', key, error);
    return false;
  }
}

function logStorageError(operation, key, error) {
  if (import.meta.env.DEV) {
    console.warn(`[storage:${operation}] ${key}`, error);
  }
}
