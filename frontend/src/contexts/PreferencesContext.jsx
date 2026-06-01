/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getStoredAuth, persistAuthStorageMode } from '@/services/auth/authStorage.js';
import {
  defaultPreferences,
  getPreferences,
  normalizePreferences,
  updatePreferences,
} from '@/services/preferences/preferencesService.js';
import { useTheme } from '@/contexts/ThemeContext.jsx';

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const { setTheme } = useTheme();
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [isPreferencesLoading, setIsPreferencesLoading] = useState(false);

  const syncPreferences = useCallback(async () => {
    const auth = getStoredAuth();

    if (!auth?.userId || auth.userId <= 0) {
      setPreferences(defaultPreferences);
      setTheme(defaultPreferences.darkMode ? 'dark' : 'light');
      document.documentElement.dataset.compact = String(defaultPreferences.compactMode);
      return defaultPreferences;
    }

    setIsPreferencesLoading(true);

    try {
      const nextPreferences = normalizePreferences(await getPreferences());
      setPreferences(nextPreferences);
      setTheme(nextPreferences.darkMode ? 'dark' : 'light');
      document.documentElement.dataset.compact = String(nextPreferences.compactMode);
      persistAuthStorageMode(nextPreferences.keepLogged);
      return nextPreferences;
    } catch {
      setPreferences(defaultPreferences);
      setTheme(defaultPreferences.darkMode ? 'dark' : 'light');
      document.documentElement.dataset.compact = String(defaultPreferences.compactMode);
      return defaultPreferences;
    } finally {
      setIsPreferencesLoading(false);
    }
  }, [setTheme]);

  const savePreferences = useCallback(
    async (patch) => {
      const currentPreferences = normalizePreferences(preferences);
      const optimisticPreferences = normalizePreferences({ ...currentPreferences, ...patch });
      setPreferences(optimisticPreferences);
      setTheme(optimisticPreferences.darkMode ? 'dark' : 'light');
      document.documentElement.dataset.compact = String(optimisticPreferences.compactMode);
      persistAuthStorageMode(optimisticPreferences.keepLogged);

      const auth = getStoredAuth();
      if (!auth?.userId || auth.userId <= 0) {
        return optimisticPreferences;
      }

      try {
        const savedPreferences = normalizePreferences(await updatePreferences(patch));
        setPreferences(savedPreferences);
        setTheme(savedPreferences.darkMode ? 'dark' : 'light');
        document.documentElement.dataset.compact = String(savedPreferences.compactMode);
        persistAuthStorageMode(savedPreferences.keepLogged);
        return savedPreferences;
      } catch (error) {
        setPreferences(currentPreferences);
        setTheme(currentPreferences.darkMode ? 'dark' : 'light');
        document.documentElement.dataset.compact = String(currentPreferences.compactMode);
        persistAuthStorageMode(currentPreferences.keepLogged);
        throw error;
      }
    },
    [preferences, setTheme],
  );

  useEffect(() => {
    syncPreferences();
  }, [syncPreferences]);

  const value = useMemo(
    () => ({ isPreferencesLoading, preferences, savePreferences, syncPreferences }),
    [isPreferencesLoading, preferences, savePreferences, syncPreferences],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error('usePreferences must be used inside PreferencesProvider');
  }

  return context;
}
