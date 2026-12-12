import { t } from '@/i18n';
import { API_URL, accountsEnabled, authClient } from './auth-client';

/** Erreur de l'API, avec un code stable et un message prêt à afficher. */
export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

function messageFor(code: string, body: { limit?: number; retryAfter?: number }): string {
  switch (code) {
    case 'unauthorized':
      return t('Connecte-toi pour utiliser l’IA et la sauvegarde.');
    case 'quota_exceeded':
      return t('Tu as utilisé tes {0} générations IA du jour. Le générateur hors ligne reste là.', body.limit ?? 0);
    case 'rate_limited':
      return t('Doucement : réessaie dans {0} s.', body.retryAfter ?? 10);
    case 'ai_busy':
      return t('L’IA est très demandée. Réessaie dans un instant.');
    case 'ai_unavailable':
      return t('L’IA n’est pas activée sur ce serveur.');
    case 'text_too_short':
      return t('Ce texte est trop court pour l’IA : ajoute quelques phrases.');
    case 'text_too_long':
      return t('Ce cours est trop long pour l’IA en une fois. Garde un chapitre.');
    case 'ai_refused':
    case 'ai_empty':
      return t('L’IA n’a pas pu faire de cartes avec ce texte.');
    case 'backup_too_large':
      return t('Ta sauvegarde dépasse 5 Mo.');
    case 'network':
      return t('Pas de connexion au serveur.');
    case 'timeout':
      return t('Le serveur met trop de temps à répondre.');
    default:
      return t('Le serveur a rencontré un problème. Réessaie.');
  }
}

/**
 * Appel à l'API avec la session du compte. Délai maximal par appel : au-delà, on abandonne
 * proprement et l'écran garde son fonctionnement hors ligne.
 */
export async function apiRequest<T>(
  path: string,
  options: { method?: string; body?: unknown; timeoutMs?: number; headers?: Record<string, string> } = {},
): Promise<{ data: T; status: number; headers: Headers }> {
  if (!accountsEnabled) throw new ApiError('network', 0, messageFor('network', {}));
  const cookie = await authClient.getCookie();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 10_000);
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? (options.body === undefined ? 'GET' : 'POST'),
      headers: {
        'content-type': 'application/json',
        // Le cookie de session vient de SecureStore ; `omit` évite qu'il soit remplacé.
        cookie,
        ...options.headers,
      },
      credentials: 'omit',
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: controller.signal,
    });
  } catch {
    const code = controller.signal.aborted ? 'timeout' : 'network';
    throw new ApiError(code, 0, messageFor(code, {}));
  } finally {
    clearTimeout(timer);
  }
  if (response.status === 304) return { data: undefined as T, status: 304, headers: response.headers };
  const text = await response.text();
  const body = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  if (!response.ok) {
    const code = typeof body.error === 'string' ? body.error : 'internal';
    throw new ApiError(code, response.status, messageFor(code, body as { limit?: number; retryAfter?: number }));
  }
  return { data: body as T, status: response.status, headers: response.headers };
}

export type Me = {
  user: { id: string; email: string; name: string };
  ai: { enabled: boolean; used: number; limit: number };
};

// Petit cache mémoire : le profil et le quota changent peu, inutile de les redemander à chaque écran.
let meCache: { value: Me; at: number } | null = null;
const ME_TTL_MS = 60_000;

export async function fetchMe(force = false): Promise<Me> {
  if (!force && meCache && Date.now() - meCache.at < ME_TTL_MS) return meCache.value;
  const { data } = await apiRequest<Me>('/v1/me');
  meCache = { value: data, at: Date.now() };
  return data;
}

export function cachedMe(): Me | null {
  return meCache?.value ?? null;
}

export function forgetMe(): void {
  meCache = null;
}

/** Le quota a bougé côté serveur : le profil en cache n'est plus à jour. */
export function bumpAiUsage(): void {
  if (meCache) meCache = { ...meCache, value: { ...meCache.value, ai: { ...meCache.value.ai, used: meCache.value.ai.used + 1 } } };
}
