/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getStorageItem, setStorageItem } from '@/services/storage/safeStorage.js';

const THEME_STORAGE_KEY = 'portal.theme';
const ThemeContext = createContext(null);
const validThemes = new Set(['light', 'dark']);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => normalizeTheme(getStorageItem(localStorage, THEME_STORAGE_KEY)));

  const setTheme = (nextTheme) => {
    setThemeState(normalizeTheme(nextTheme));
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    setStorageItem(localStorage, THEME_STORAGE_KEY, theme);
  }, [theme]);

  const value = useMemo(() => ({ setTheme, theme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function normalizeTheme(theme) {
  return validThemes.has(theme) ? theme : 'light';
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
}
