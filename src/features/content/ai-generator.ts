import { ApiError, apiRequest, bumpAiUsage } from '@/features/account/api';
import { createId } from '@/lib/ids';
import type { DraftCard } from '@/types';
import { generateDrafts, type GenerationSummary, type Language } from './generator.service';

type AiCard = {
  type: 'flashcard' | 'mcq';
  question: string;
  answer: string;
  choices: string[];
  correctIndex: number;
  difficulty: DraftCard['difficulty'];
  explanation: string;
};

/** Carte de l'API → brouillon relu par l'utilisatrice avant enregistrement. */
export function toDraft(card: AiCard): DraftCard {
  const mcq = card.type === 'mcq' && card.choices.length === 4 && card.correctIndex >= 0 && card.correctIndex < 4;
  return {
    tempId: createId('draft'),
    type: mcq ? 'mcq' : 'flashcard',
    question: card.question,
    answer: mcq ? (card.choices[card.correctIndex] ?? card.answer) : card.answer,
    choices: mcq ? card.choices : undefined,
    correctIndex: mcq ? card.correctIndex : undefined,
    difficulty: card.difficulty,
    explanation: card.explanation.trim() || undefined,
    selected: true,
  };
}

/** Taille maximale acceptée par l'API pour un cours. */
export const AI_MAX_CHARS = 120_000;
const AI_MIN_CHARS = 200;
/** Une génération longue peut prendre plusieurs dizaines de secondes. */
const AI_TIMEOUT_MS = 90_000;

export type SmartGeneration = GenerationSummary & {
  source: 'ai' | 'local';
  /** Pourquoi l'IA n'a pas servi, à montrer sans bloquer (les cartes hors ligne sont là). */
  notice?: string;
};

/**
 * Génère les cartes avec l'IA si elle est disponible, sinon (ou en cas d'échec) avec le
 * générateur hors ligne. L'utilisatrice obtient toujours des cartes à relire.
 */
export async function generateSmart(text: string, useAi: boolean): Promise<SmartGeneration> {
  const local = generateDrafts(text);
  if (!useAi || text.length < AI_MIN_CHARS || text.length > AI_MAX_CHARS) {
    return { ...local, source: 'local' };
  }
  try {
    const { data } = await apiRequest<{ cards: AiCard[]; cached: boolean }>('/v1/ai/cards', {
      body: { text, language: local.language as Language, count: 24 },
      timeoutMs: AI_TIMEOUT_MS,
    });
    if (!data.cached) bumpAiUsage();
    const drafts = data.cards.map(toDraft);
    if (drafts.length === 0) return { ...local, source: 'local' };
    return {
      ...local,
      drafts,
      flashcards: drafts.filter((draft) => draft.type === 'flashcard').length,
      mcq: drafts.filter((draft) => draft.type === 'mcq').length,
      source: 'ai',
    };
  } catch (error) {
    return { ...local, source: 'local', notice: error instanceof ApiError ? error.message : undefined };
  }
}
