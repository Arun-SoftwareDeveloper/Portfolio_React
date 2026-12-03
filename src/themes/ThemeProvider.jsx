import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DESIGN_THEMES, DEFAULT_THEME_ID } from './themeRegistry';

const THEME_STORAGE_KEY = 'ar_design_theme_v1';

const ThemeSystemContext = createContext(null);

export function DesignThemeProvider({ children }) {
  const [activeTheme, setActiveTheme] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME_ID;
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    const valid = DESIGN_THEMES.some((t) => t.id === saved);
    return valid ? saved : DEFAULT_THEME_ID;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    document.documentElement.setAttribute('data-design-theme', activeTheme);
  }, [activeTheme]);

  const selectTheme = useCallback((themeId) => {
    if (!DESIGN_THEMES.some((t) => t.id === themeId)) return;
    setActiveTheme(themeId);
  }, []);

  const currentThemeMeta =
    DESIGN_THEMES.find((t) => t.id === activeTheme) || DESIGN_THEMES[0];

  return (
    <ThemeSystemContext.Provider
      value={{
        activeTheme,
        selectTheme,
        currentThemeMeta,
        themes: DESIGN_THEMES,
      }}
    >
      {children}
    </ThemeSystemContext.Provider>
  );
}

export function useDesignTheme() {
  const ctx = useContext(ThemeSystemContext);
  if (!ctx) {
    throw new Error('useDesignTheme must be used within DesignThemeProvider');
  }
  return ctx;
}
