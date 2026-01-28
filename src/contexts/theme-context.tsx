'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
  useCallback,
} from 'react';
import { useUser } from './user-context';

export type Theme =
  | 'theme-her'
  | 'theme-him'
  | 'theme-rose'
  | 'theme-ocean'
  | 'theme-forest';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const user = useUser();
  const themeKey = useMemo(() => (user ? `theme-${user}` : null), [user]);
  const defaultTheme = useMemo(
    () => (user === 'Her' ? 'theme-her' : 'theme-him'),
    [user]
  );

  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    const savedTheme = themeKey ? (localStorage.getItem(themeKey) as Theme) : null;
    if (savedTheme) {
      setThemeState(savedTheme);
    } else {
      setThemeState(defaultTheme);
    }
  }, [themeKey, defaultTheme]);

  useEffect(() => {
    const allThemes: Theme[] = [
      'theme-her',
      'theme-him',
      'theme-rose',
      'theme-ocean',
      'theme-forest',
    ];
    document.body.classList.remove(...allThemes);
    if (theme) {
      document.body.classList.add(theme);
    }
  }, [theme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      if (themeKey) {
        localStorage.setItem(themeKey, newTheme);
      }
      setThemeState(newTheme);
    },
    [themeKey]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
