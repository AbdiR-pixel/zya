import { dayKey } from '@/lib/dates';

export const HEATMAP_WEEKS = 16;

export type HeatmapCell = { day: string; count: number; level: 0 | 1 | 2 | 3; future: boolean };

export function countByDay(timestamps: number[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const timestamp of timestamps) {
    const key = dayKey(new Date(timestamp));
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

function levelFor(count: number): HeatmapCell['level'] {
  if (count === 0) return 0;
  if (count < 5) return 1;
  if (count < 15) return 2;
  return 3;
}

/** Colonnes de 7 jours, lundi en haut, la semaine courante à droite. */
export function buildHeatmap(counts: Map<string, number>, today: Date = new Date(), weeks: number = HEATMAP_WEEKS): HeatmapCell[][] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const mondayOffset = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - mondayOffset - (weeks - 1) * 7);
  const todayKey = dayKey(today);
  const columns: HeatmapCell[][] = [];
  let future = false;
  for (let w = 0; w < weeks; w += 1) {
    const column: HeatmapCell[] = [];
    for (let d = 0; d < 7; d += 1) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
      const day = dayKey(date);
      const count = counts.get(day) ?? 0;
      column.push({ day, count, level: levelFor(count), future });
      if (day === todayKey) future = true;
    }
    columns.push(column);
  }
  return columns;
}

export type Suggestion = { title: string; detail: string; target: 'review' | 'exam' | 'content' };

/** Trois idées pour la suite, selon le résultat. Aucune promesse, juste la prochaine action. */
export function sessionSuggestions(ratio: number): [Suggestion, Suggestion, Suggestion] {
  const review: Suggestion =
    ratio < 0.6
      ? { title: 'Revoir ces cartes', detail: 'Tant qu’elles sont encore fraîches', target: 'review' }
      : { title: 'Faire une autre session', detail: 'Quelques minutes de plus', target: 'review' };
  const exam: Suggestion =
    ratio >= 0.8
      ? { title: 'Tenter un examen', detail: 'Monte d’un niveau pour voir', target: 'exam' }
      : { title: 'Faire un examen facile', detail: 'Pour t’entraîner sans pression', target: 'exam' };
  const content: Suggestion = { title: 'Ajouter un cours', detail: 'Un PDF, un texte ou une carte', target: 'content' };
  return [review, exam, content];
}

export type WeekDay = { day: string; letter: string; count: number; today: boolean; future: boolean };

const LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/** La semaine en cours, du lundi au dimanche : cartes révisées par jour. */
export function weekCounts(counts: Map<string, number>, today: Date = new Date()): WeekDay[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const todayKey = dayKey(today);
  let future = false;
  return LETTERS.map((letter, index) => {
    const day = dayKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
    const isToday = day === todayKey;
    const entry = { day, letter, count: future ? 0 : counts.get(day) ?? 0, today: isToday, future };
    if (isToday) future = true;
    return entry;
  });
}

/** Plus longue suite de jours actifs consécutifs dans les comptes donnés (le « record » de Progrès). */
export function longestRun(counts: Map<string, number>): number {
  const active = new Set([...counts].filter(([, count]) => count > 0).map(([day]) => day));
  let best = 0;
  for (const day of active) {
    const [y, m, d] = day.split('-').map(Number);
    const previous = new Date(y ?? 0, (m ?? 1) - 1, (d ?? 1) - 1);
    if (active.has(dayKey(previous))) continue; // pas le début d'une suite
    let run = 1;
    const cursor = new Date(y ?? 0, (m ?? 1) - 1, d ?? 1);
    for (;;) {
      cursor.setDate(cursor.getDate() + 1);
      if (!active.has(dayKey(cursor))) break;
      run += 1;
    }
    best = Math.max(best, run);
  }
  return best;
}
