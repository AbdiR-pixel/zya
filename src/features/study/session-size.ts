/** Cartes par session : le rythme choisi à l'accueil (5, 10 ou 20 minutes environ). */
export const SESSION_SIZES = [5, 10, 20] as const;
export type SessionSize = (typeof SESSION_SIZES)[number];
export const DEFAULT_SESSION_SIZE: SessionSize = 10;

/** Valeur lue dans les réglages enregistrés : tout ce qui n'est pas prévu revient à 10. */
export function asSessionSize(value: unknown): SessionSize {
  return (SESSION_SIZES as readonly unknown[]).includes(value) ? (value as SessionSize) : DEFAULT_SESSION_SIZE;
}
