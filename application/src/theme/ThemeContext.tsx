import React, { createContext, useContext, useMemo, useState } from 'react';
import { palette, type Palette } from './tokens';

export type ThemeMode = 'light' | 'dark';

type ThemeValue = {
  mode: ThemeMode;
  colors: Palette;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeValue>({
  mode: 'light',
  colors: palette.light,
  setMode: () => undefined,
  toggle: () => undefined,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const value = useMemo<ThemeValue>(
    () => ({
      mode,
      colors: mode === 'dark' ? palette.dark : palette.light,
      setMode,
      toggle: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    }),
    [mode],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
