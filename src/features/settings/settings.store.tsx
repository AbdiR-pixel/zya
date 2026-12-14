import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LanguageSetting } from '@/i18n';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { setHapticsEnabled } from '@/lib/haptics';

export type ThemeMode = 'system' | 'light' | 'dark';
export type { LanguageSetting } from '@/i18n';

import { asSessionSize, DEFAULT_SESSION_SIZE, type SessionSize } from '@/features/study/session-size';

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
  /** Rythme choisi à l'accueil : cartes par session (5, 10 ou 20). */
  sessionSize: SessionSize;
  /** Révision bilingue : anglais pour retenir, français dessous pour comprendre. */
  bilingual: boolean;
  /** Prénom affiché dans Réglages, gardé sur le téléphone. */
  profileName: string;
  /** Photo de profil : fichier copié dans le dossier de l'app, jamais envoyé. */
  profilePhoto: string | null;
  /** Verrou de Zya : empreinte, visage ou code du téléphone à l'ouverture. */
  appLock: boolean;
};

const DEFAULTS: Settings = {
  themeMode: 'light',
  animations: true,
  sounds: false, // §58 : les sons sont désactivés par défaut.
  haptics: true,
  notifications: false,
  onboarded: false,
  consentAt: null,
  coachSeen: false,
  language: 'system',
  sessionSize: DEFAULT_SESSION_SIZE,
  bilingual: true,
  profileName: '',
  profilePhoto: null,
  appLock: false,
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
            // Zya : thème clair seulement, quel que soit le choix enregistré.
            setSettings({ ...DEFAULTS, ...parsed, themeMode: 'light' as const, sessionSize: asSessionSize(parsed.sessionSize) });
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
