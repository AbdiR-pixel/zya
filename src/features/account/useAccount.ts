import { useCallback, useEffect, useState } from 'react';
import { cachedMe, fetchMe, forgetMe, type Me } from './api';
import { accountsEnabled, authClient } from './auth-client';

export type AccountState = {
  /** Le serveur est configuré (EXPO_PUBLIC_API_URL). */
  enabled: boolean;
  /** Session en cours de lecture (depuis SecureStore puis le serveur). */
  pending: boolean;
  signedIn: boolean;
  email: string | null;
  me: Me | null;
  /** L'IA est disponible pour ce compte : connecté, serveur avec clé, quota non épuisé. */
  aiReady: boolean;
  refresh: () => void;
};

/**
 * État du compte pour les écrans. Sans serveur configuré, tout reste hors ligne
 * et aucun appel réseau n'est fait.
 */
const OFFLINE_SESSION = { data: null, isPending: false } as const;

export function useAccount(): AccountState {
  // `accountsEnabled` est fixé à la compilation : la branche ne change jamais d'un rendu à l'autre.
  // Sans serveur configuré, la session n'est jamais lue, donc aucun appel réseau.
  const session: { data: { user: { email: string } } | null; isPending: boolean } = accountsEnabled
    ? authClient.useSession()
    : OFFLINE_SESSION;
  const signedIn = accountsEnabled && Boolean(session.data?.user);
  const [me, setMe] = useState<Me | null>(signedIn ? cachedMe() : null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!signedIn) {
      forgetMe();
      setMe(null);
      return;
    }
    let alive = true;
    fetchMe(tick > 0)
      .then((value) => {
        if (alive) setMe(value);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [signedIn, tick]);

  const refresh = useCallback(() => setTick((value) => value + 1), []);

  return {
    enabled: accountsEnabled,
    pending: accountsEnabled && session.isPending,
    signedIn,
    email: session.data?.user.email ?? null,
    me,
    aiReady: Boolean(signedIn && me?.ai.enabled && me.ai.used < me.ai.limit),
    refresh,
  };
}
