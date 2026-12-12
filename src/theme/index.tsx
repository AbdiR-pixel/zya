import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { ThemeProvider as SuissThemeProvider, useTheme as useSuissTheme } from '@/components/ui/theme';
import { darkPalette, lightPalette, ThemePalette } from '@/constants/colors';
import { useSettings } from '@/features/settings/settings.store';

export type Theme = {
  colors: ThemePalette;
  isDark: boolean;
  /**
   * `true` si l'utilisatrice a réduit les animations (réglage système ou réglage de l'app).
   * Les composants remplacent alors le mouvement par un simple fondu.
   */
  reduceMotion: boolean;
  /** Réglage « Réduire la transparence » (iOS) : les matières floues deviennent pleines. */
  reduceTransparency: boolean;
};

const ReduceMotionContext = createContext(false);
const ReduceTransparencyContext = createContext(false);

/** Applique le choix clair / sombre / système des réglages au thème suiss. */
function ThemeModeSync() {
  const { settings } = useSettings();
  const { setTheme } = useSuissTheme();
  useEffect(() => {
    setTheme(settings.themeMode);
  }, [setTheme, settings.themeMode]);
  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { settings } = useSettings();
  const [systemReduceMotion, setSystemReduceMotion] = useState(false);
  const [reduceTransparency, setReduceTransparency] = useState(false);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (alive) setSystemReduceMotion(value);
      })
      .catch(() => undefined);
    AccessibilityInfo.isReduceTransparencyEnabled?.()
      .then((value) => {
        if (alive) setReduceTransparency(value);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduceMotion);
    const transparency = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduceTransparency);
    return () => {
      alive = false;
      subscription.remove();
      transparency.remove();
    };
  }, []);

  return (
    <SuissThemeProvider>
      <ThemeModeSync />
      <ReduceMotionContext.Provider value={systemReduceMotion || !settings.animations}>
        <ReduceTransparencyContext.Provider value={reduceTransparency}>{children}</ReduceTransparencyContext.Provider>
      </ReduceMotionContext.Provider>
    </SuissThemeProvider>
  );
}

export function useTheme(): Theme {
  const { isDark } = useSuissTheme();
  const reduceMotion = useContext(ReduceMotionContext);
  const reduceTransparency = useContext(ReduceTransparencyContext);
  return useMemo(
    () => ({ colors: isDark ? darkPalette : lightPalette, isDark, reduceMotion, reduceTransparency }),
    [isDark, reduceMotion, reduceTransparency],
  );
}
