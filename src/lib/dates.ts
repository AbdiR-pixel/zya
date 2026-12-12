import { locale } from '@/i18n';
export const DAY_MS = 24 * 60 * 60 * 1000;

/** Clé de jour locale (YYYY-MM-DD) — jamais UTC, pour que « aujourd'hui » suive l'utilisateur. */
export function dayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isSameDay(a: string | undefined, b: string): boolean {
  return Boolean(a) && a === b;
}

/** Nombre de jours calendaires entre deux clés de jour. */
export function daysBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  const start = Date.UTC(fy ?? 0, (fm ?? 1) - 1, fd ?? 1);
  const end = Date.UTC(ty ?? 0, (tm ?? 1) - 1, td ?? 1);
  return Math.round((end - start) / DAY_MS);
}

/** Lundi de la semaine d'une clé de jour : une semaine = une clé. */
export function weekKey(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(y ?? 0, (m ?? 1) - 1, d ?? 1);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return dayKey(date);
}

/** Clé du jour décalée de `delta` jours. */
export function addDays(day: string, delta: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y ?? 0, (m ?? 1) - 1, (d ?? 1) + delta));
}

export function greeting(date: Date = new Date()): string {
  const h = date.getHours();
  if (h < 5) return 'Bonne nuit';
  if (h < 18) return 'Bonjour';
  return 'Bonsoir';
}

/** Salutation courte de l'accueil Zya : Bonjour le matin, Salut l'après-midi, Bonsoir ensuite. */
export function hello(date: Date = new Date()): string {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'Bonjour';
  if (h >= 12 && h < 18) return 'Salut';
  return 'Bonsoir';
}

export function relativeDay(timestamp: number, now: number = Date.now()): string {
  const diff = Math.round((timestamp - now) / DAY_MS);
  if (diff <= 0) return 'à revoir';
  if (diff === 1) return 'demain';
  return `dans ${diff} jours`;
}

/** Date courte pour le haut des écrans : « jeu. 5 nov. ». */
export function shortDate(date: Date = new Date()): string {
  return date.toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' });
}
