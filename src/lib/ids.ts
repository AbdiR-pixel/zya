/** Identifiants locaux : pas de dépendance crypto, suffisant pour un usage mono-appareil. */
export function createId(prefix = 'id'): string {
  const time = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${time}${rand}`;
}
