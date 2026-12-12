import { cardsRepository } from '@/db/cards.repository';
import { subjectsRepository } from '@/db/subjects.repository';
import { createId } from '@/lib/ids';
import { validateAnswer, validateChoices, validateQuestion } from '@/lib/validation';
import type { Card, Difficulty, DocumentType, DraftCard } from '@/types';
import type { ServiceResult } from '@/features/subjects/subject.service';

export type FlashcardInput = {
  subjectId: string;
  documentId?: string;
  question: string;
  answer: string;
  difficulty: Difficulty;
};

export type McqInput = FlashcardInput & { choices: string[]; correctIndex: number; explanation?: string };

function baseCard(subjectId: string, documentId: string | undefined, now: number) {
  return {
    id: createId('card'),
    subjectId,
    documentId,
    level: 0,
    box: 0,
    // Une carte neuve est due immédiatement : elle doit pouvoir être révisée tout de suite.
    nextReviewAt: now,
    createdAt: now,
  };
}

/** Brouillon importé utilisable : question et réponse présentes, QCM complet. */
export function draftIsValid(draft: DraftCard): boolean {
  if (!validateQuestion(draft.question).ok) return false;
  if (draft.type === 'mcq') return validateChoices(draft.choices ?? [], draft.correctIndex ?? -1).ok;
  return validateAnswer(draft.answer).ok;
}

export const cardsService = {
  async createFlashcard(input: FlashcardInput): Promise<ServiceResult<Card>> {
    const question = validateQuestion(input.question);
    if (!question.ok) return { ok: false, message: question.message };
    const answer = validateAnswer(input.answer);
    if (!answer.ok) return { ok: false, message: answer.message };

    const now = Date.now();
    const card: Card = {
      ...baseCard(input.subjectId, input.documentId, now),
      type: 'flashcard',
      question: question.value,
      answer: answer.value,
      difficulty: input.difficulty,
    };
    try {
      await cardsRepository.insert(card);
      await subjectsRepository.touch(input.subjectId, now);
      return { ok: true, value: card };
    } catch {
      return { ok: false, message: 'Impossible d’enregistrer cette carte. Vérifie les informations puis réessaie.' };
    }
  },

  async createMcq(input: McqInput): Promise<ServiceResult<Card>> {
    const question = validateQuestion(input.question);
    if (!question.ok) return { ok: false, message: question.message };
    const choices = validateChoices(input.choices, input.correctIndex);
    if (!choices.ok) return { ok: false, message: choices.message };

    const now = Date.now();
    const card: Card = {
      ...baseCard(input.subjectId, input.documentId, now),
      type: 'mcq',
      question: question.value,
      answer: choices.value,
      choices: input.choices.map((c) => c.trim()),
      correctIndex: input.correctIndex,
      explanation: input.explanation?.trim() || undefined,
      difficulty: input.difficulty,
    };
    try {
      await cardsRepository.insert(card);
      await subjectsRepository.touch(input.subjectId, now);
      return { ok: true, value: card };
    } catch {
      return { ok: false, message: 'Impossible d’enregistrer cette carte. Vérifie les informations puis réessaie.' };
    }
  },

  async update(card: Card): Promise<ServiceResult<Card>> {
    const question = validateQuestion(card.question);
    if (!question.ok) return { ok: false, message: question.message };
    if (card.type === 'mcq') {
      const choices = validateChoices(card.choices ?? [], card.correctIndex ?? -1);
      if (!choices.ok) return { ok: false, message: choices.message };
    } else {
      const answer = validateAnswer(card.answer);
      if (!answer.ok) return { ok: false, message: answer.message };
    }
    try {
      await cardsRepository.update(card);
      await subjectsRepository.touch(card.subjectId);
      return { ok: true, value: card };
    } catch {
      return { ok: false, message: 'Impossible d’enregistrer cette carte. Réessaie.' };
    }
  },

  async remove(card: Card): Promise<void> {
    await cardsRepository.remove(card.id);
    await subjectsRepository.touch(card.subjectId);
  },

  /** Enregistre un document importé et les cartes retenues, en une seule transaction. */
  async saveImport(params: {
    subjectId: string;
    title: string;
    type: DocumentType;
    rawText: string;
    localUri?: string;
    drafts: DraftCard[];
  }): Promise<ServiceResult<{ documentId: string; created: number }>> {
    const selected = params.drafts.filter((d) => d.selected);
    if (selected.length === 0) {
      return { ok: false, message: 'Sélectionne au moins une carte à créer.' };
    }
    // Une carte générée mal formée est écartée plutôt qu'enregistrée cassée.
    const valid = selected.filter((draft) => draftIsValid(draft));
    if (valid.length === 0) {
      return { ok: false, message: 'Aucune des cartes choisies n’est complète. Modifie-les ou choisis-en d’autres.' };
    }
    const now = Date.now();
    const documentId = createId('doc');
    try {
      const cards: Card[] = valid.map((draft, index) => ({
        ...baseCard(params.subjectId, documentId, now + index),
        type: draft.type,
        question: draft.question,
        answer: draft.answer,
        choices: draft.choices,
        correctIndex: draft.correctIndex,
        explanation: draft.explanation,
        difficulty: draft.difficulty,
      }));

      await cardsRepository.insertImport(
        {
          id: documentId,
          subjectId: params.subjectId,
          title: params.title,
          type: params.type,
          localUri: params.localUri,
          extractedText: params.rawText,
          createdAt: now,
        },
        cards,
      );
      await subjectsRepository.touch(params.subjectId, now);
      return { ok: true, value: { documentId, created: cards.length } };
    } catch {
      return { ok: false, message: 'L’enregistrement a échoué. Ton texte est encore là, réessaie.' };
    }
  },
};
