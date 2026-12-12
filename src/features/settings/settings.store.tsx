import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LanguageSetting } from '@/i18n';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { setHapticsEnabled } from '@/lib/haptics';

export type ThemeMode = 'system' | 'light' | 'dark';
export type { LanguageSetting } from '@/i18n';

export type Settings = {
  themeMode: ThemeMode;
  animations: boolean;
  sounds: boolean;
  haptics: boolean;
  notifications: boolean;
  onboarded: boolean;
  /** Date d'acceptation des conditions, conservée sur l'appareil. */
  consentAt: number | null;
  /** La visite guidée de l'accueil a déjà été montrée. */
  coachSeen: boolean;
  /** Langue de l'interface : celle du téléphone par défaut. */
  language: LanguageSetting;
};

const DEFAULTS: Settings = {
  themeMode: 'dark',
  animations: true,
  sounds: false, // §58 : les sons sont désactivés par défaut.
  haptics: true,
  notifications: false,
  onboarded: false,
  consentAt: null,
  coachSeen: false,
  language: 'system',
};

const STORAGE_KEY = 'revision.settings.v1';

type SettingsContextValue = {
  settings: Settings;
  ready: boolean;
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!alive) return;
        if (raw) {
          try {
            const parsed = JSON.parse(raw) as Partial<Settings>;
            // Une installation d'avant le thème sombre par défaut passe aussi en sombre, une seule fois.
            const fromOldVersion = parsed.coachSeen === undefined && parsed.themeMode === 'system';
            setSettings({ ...DEFAULTS, ...parsed, ...(fromOldVersion ? { themeMode: 'dark' as const } : {}) });
          } catch {
            setSettings(DEFAULTS);
          }
        }
      })
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setHapticsEnabled(settings.haptics);
  }, [settings.haptics]);

  const update = useCallback<SettingsContextValue['update']>((key, value) => {
    setSettings((previous) => {
      const next = { ...previous, [key]: value };
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({ settings, ready, update }), [settings, ready, update]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings doit être utilisé dans SettingsProvider');
  return context;
}
