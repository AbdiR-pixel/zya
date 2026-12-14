/**
 * Lecture sûre des réponses de Better Auth : selon la méthode, le type renvoyé mélange la donnée
 * brute, `{ data, error: null }` et `{ data: null, error }`. Ces deux fonctions lisent l'erreur
 * ou l'utilisateur sans supposer la forme exacte.
 */
export type AuthError = { code?: string; status?: number };

export function authError(result: unknown): AuthError | null {
  if (!result || typeof result !== 'object' || !('error' in result)) return null;
  const error = (result as { error: unknown }).error;
  return error && typeof error === 'object' ? (error as AuthError) : null;
}

export function sessionUser(result: unknown): unknown {
  if (!result || typeof result !== 'object') return null;
  const data = 'data' in result ? (result as { data: unknown }).data : result;
  if (!data || typeof data !== 'object' || !('user' in data)) return null;
  return (data as { user: unknown }).user ?? null;
}
