import type { BloubMood } from '@/components/brand/Bloub';
import type { StreakRisk } from './gamification.service';

export type BuddyAction = { label: string; route: string };
export type BuddyTip = { key: string; mood: BloubMood; message: string; values: (string | number)[]; action?: BuddyAction };

export type BuddyInput = {
  subjects: { id: string; name: string; stats: { due: number; cards: number } }[];
  goalDone: number;
  goalTarget: number;
  /** Série en danger : `last_chance` si le repos de la semaine est déjà utilisé. */
  streakRisk?: StreakRisk;
  streak?: number;
  /** Comptes configurés mais pas connectée : Bloub peut proposer l'IA. */
  canSuggestAccount: boolean;
  /** Jour de l'année, pour varier les encouragements sans hasard. */
  day: number;
  /** Heure locale (0-23). */
  hour?: number;
};

const CHEERS = [
  'Petit à petit : 5 cartes par jour valent mieux qu’une nuit blanche.',
  'Une carte ratée aujourd’hui, c’est une carte retenue demain.',
  'Je retourne les cartes, tu retiens. On fait équipe ?',
];

/**
 * Ce que Bloub dit et ressent sur l'accueil : une seule phrase utile, une humeur qui va avec,
 * et une action quand il y en a une. Les textes sont en français, traduits à l'affichage.
 */
export function buddyTip(input: BuddyInput): BuddyTip | null {
  if (input.subjects.length === 0) return null;
  const hour = input.hour ?? 12;
  const due = input.subjects.filter((subject) => subject.stats.due > 0).sort((a, b) => b.stats.due - a.stats.due);
  const first = due[0];
  const review = first ? { label: 'Réviser', route: `/study/setup?subjectId=${first.id}` } : undefined;

  if (input.streakRisk && input.streakRisk !== 'none' && input.goalDone < input.goalTarget) {
    return {
      key: 'risk',
      mood: 'worried',
      message:
        input.streakRisk === 'last_chance'
          ? 'Dernière chance pour tes {0} jours de série : ton repos de la semaine est déjà pris.'
          : 'Ta série de {0} jours m’inquiète un peu. Une petite session et on la sauve ?',
      values: [input.streak ?? 0],
      action: review,
    };
  }

  if (input.goalDone >= input.goalTarget) {
    return { key: 'goal', mood: 'proud', message: 'Objectif du jour atteint ! Tu peux t’arrêter là, ou continuer sur ta lancée.', values: [] };
  }

  if (hour >= 23 || hour < 5) {
    return { key: 'late', mood: 'sleepy', message: 'Il est tard… Cinq cartes et au lit ? Le sommeil aide à retenir.', values: [], action: review };
  }

  if (first) {
    return {
      key: 'due',
      mood: hour < 11 ? 'hello' : 'idle',
      message: first.stats.due > 1 ? '{0} cartes de {1} t’attendent. Cinq minutes et c’est fait.' : 'Une carte de {1} t’attend. Trente secondes et c’est fait.',
      values: [first.stats.due, first.name],
      action: review,
    };
  }

  const empty = input.subjects.find((subject) => subject.stats.cards === 0);
  if (empty) {
    return {
      key: 'empty',
      mood: 'curious',
      message: '{0} n’a pas encore de cartes. Donne-moi un PDF ou un texte, je m’en occupe.',
      values: [empty.name],
      action: { label: 'Ajouter du contenu', route: `/content/add?subjectId=${empty.id}` },
    };
  }

  if (input.canSuggestAccount && input.day % 3 === 0) {
    return {
      key: 'account',
      mood: 'thinking',
      message: 'Avec un compte, l’IA transforme tes cours en questions et m’aide à t’expliquer ce qui bloque.',
      values: [],
      action: { label: 'Découvrir', route: '/account' },
    };
  }

  return { key: 'cheer', mood: 'happy', message: CHEERS[input.day % CHEERS.length] ?? CHEERS[0]!, values: [] };
}

export function dayOfYear(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86_400_000);
}

type StudySubject = { id: string; name: string; stats: { due: number; cards: number } };

/** La matière de « Commencer » et du bouton lecture : la plus en retard, sinon la première qui a des cartes. */
export function nextToStudy<T extends StudySubject>(subjects: readonly T[]): T | undefined {
  const due = [...subjects].filter((subject) => subject.stats.due > 0).sort((a, b) => b.stats.due - a.stats.due);
  return due[0] ?? subjects.find((subject) => subject.stats.cards > 0) ?? subjects[0];
}

/** Durée annoncée d'une session : environ 30 secondes par carte, une minute au moins. */
export const sessionMinutes = (cards: number) => Math.max(1, Math.ceil(cards / 2));

export type BuddyNudge = { key: string; mood: BloubMood; message: string; values: (string | number)[]; subjectId?: string };

/**
 * Zya : la bulle de Bloub sur l'accueil tient en une ligne courte, avec une seule action
 * (toucher la bulle lance la matière proposée).
 */
export function buddyNudge(input: BuddyInput): BuddyNudge | null {
  if (input.subjects.length === 0) return null;
  const hour = input.hour ?? 12;
  const first = input.subjects.filter((subject) => subject.stats.due > 0).sort((a, b) => b.stats.due - a.stats.due)[0];
  const subjectId = first?.id;
  if (input.streakRisk && input.streakRisk !== 'none' && input.goalDone < input.goalTarget) {
    return { key: 'risk', mood: 'worried', message: 'Ta série est en danger ! Une session ?', values: [], subjectId };
  }
  if (input.goalDone >= input.goalTarget) return { key: 'goal', mood: 'proud', message: 'Objectif du jour atteint, bravo !', values: [] };
  if (hour >= 23 || hour < 5) return { key: 'late', mood: 'sleepy', message: 'Cinq cartes et au lit ?', values: [], subjectId };
  if (first) return { key: 'due', mood: hour < 11 ? 'hello' : 'idle', message: 'Psst ! On attaque {0} ?', values: [first.name], subjectId };
  return { key: 'cheer', mood: 'happy', message: 'Tout est à jour. Bien joué !', values: [] };
}
