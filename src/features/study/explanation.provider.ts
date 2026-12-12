import { ApiError, apiRequest, bumpAiUsage } from '@/features/account/api';
import { getLanguage } from '@/i18n';
import type { Card } from '@/types';

export type Explanation = { text: string; source: 'user' | 'ai' };

/** Source des explications de « Je n'ai pas compris ». */
export interface ExplanationProvider {
  explain(card: Card): Promise<Explanation | null>;
}

/** Sans IA : seulement ce que l'utilisatrice a écrit. Sans explication, rien n'est inventé. */
export const localExplanationProvider: ExplanationProvider = {
  async explain(card) {
    const text = card.explanation?.trim();
    return text ? { text, source: 'user' } : null;
  },
};

/**
 * Avec un compte : l'explication écrite (ou générée à l'import) d'abord, sinon Bloub demande
 * à l'IA une explication plus simple. En cas d'échec, on retombe sur le comportement hors ligne.
 */
export const aiExplanationProvider: ExplanationProvider = {
  async explain(card) {
    const own = await localExplanationProvider.explain(card);
    if (own) return own;
    try {
      const { data } = await apiRequest<{ text: string; cached: boolean }>('/v1/ai/explain', {
        body: { question: card.question, answer: card.answer, language: getLanguage() },
        timeoutMs: 30_000,
      });
      if (!data.cached) bumpAiUsage();
      return { text: data.text, source: 'ai' };
    } catch (error) {
      if (error instanceof ApiError) return null;
      throw error;
    }
  },
};
