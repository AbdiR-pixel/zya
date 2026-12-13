import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import type { MoodColor } from '@/constants/colors';
import { COURSES } from '@/content';
import { cardsRepository } from '@/db/cards.repository';
import { chapterDocumentId, courseSubjectId } from '@/features/content/course.mapper';
import { buildFeed, type FeedFilter, type FeedItem } from '@/features/feed/feed.service';
import { schedule } from '@/features/study/leitner.service';
import type { Card, LoadState } from '@/types';

export type CourseMeta = { subjectId: string; short: string; name: string; mood: MoodColor; index: number };

/** Libellés des cours et chapitres, lus dans le registre (le contenu vient de l'app). */
const COURSE_META: CourseMeta[] = COURSES.map((course, index) => ({
  subjectId: courseSubjectId(course.id),
  short: course.short,
  name: course.name,
  mood: course.mood,
  index,
}));
const CHAPTER_TITLES = new Map<string, string>(
  COURSES.flatMap((course) => course.chapters.map((chapter) => [chapterDocumentId(course.id, chapter.id), chapter.title] as const)),
);

export const courseMeta = (subjectId: string) => COURSE_META.find((meta) => meta.subjectId === subjectId);
/** « Ch. 3 · Théorèmes des circuits » → « Théorèmes des circuits » (le cours est déjà affiché). */
/** « Ch. 3 · Théorèmes des circuits » → « Ch. 3 » (sur-titre des cartes du fil). */
export const chapterShort = (documentId: string | undefined) => {
  const title = CHAPTER_TITLES.get(documentId ?? '') ?? '';
  const cut = title.indexOf(' · ');
  return cut > 0 && cut <= 8 ? title.slice(0, cut) : '';
};
export const chapterTitle = (documentId: string | undefined) => (CHAPTER_TITLES.get(documentId ?? '') ?? '').replace(/^Ch\. \d+ · /, '');

/**
 * État du fil. L'ordre est calculé une fois par filtre (ou au mélange) puis figé :
 * mettre une carte en favori ne fait pas sauter le fil sous le doigt.
 */
export function useFeed() {
  const [cards, setCards] = useState<Card[]>([]);
  const [filter, setFilterState] = useState<FeedFilter>('all');
  const [items, setItems] = useState<FeedItem[]>([]);
  const [state, setState] = useState<LoadState>('idle');
  const [version, setVersion] = useState(0);
  const loaded = useRef(false);

  const load = useCallback(async () => {
    try {
      const next = await cardsRepository.feedCards();
      setCards(next);
      setState('success');
      return next;
    } catch {
      setState('error');
      return null;
    }
  }, []);

  // Premier chargement : on construit l'ordre. Ensuite, on ne fait que rafraîchir les états.
  useFocusEffect(
    useCallback(() => {
      void load().then((next) => {
        if (next && !loaded.current) {
          loaded.current = true;
          setItems(buildFeed(next, 'all'));
        }
      });
    }, [load]),
  );

  const rebuild = useCallback(
    (nextFilter: FeedFilter) => {
      setFilterState(nextFilter);
      setItems(buildFeed(cards, nextFilter));
      setVersion((value) => value + 1);
    },
    [cards],
  );

  // Les éléments affichés suivent l'état à jour des cartes (favori, à revoir).
  const byId = new Map(cards.map((card) => [card.id, card]));
  const visible = items.map((item) => ({ ...item, card: byId.get(item.card.id) ?? item.card }));

  const patch = useCallback((id: string, change: Partial<Card>) => {
    setCards((current) => current.map((card) => (card.id === id ? { ...card, ...change } : card)));
  }, []);

  const toggleFavorite = useCallback(
    async (card: Card) => {
      const value = !card.favorite;
      patch(card.id, { favorite: value });
      await cardsRepository.setFavorite(card.id, value);
    },
    [patch],
  );

  const toggleFlagged = useCallback(
    async (card: Card) => {
      const value = !card.flagged;
      patch(card.id, { flagged: value });
      await cardsRepository.setFlagged(card.id, value);
    },
    [patch],
  );

  const markSeen = useCallback(
    (card: Card) => {
      if (card.seenAt) return;
      const now = Date.now();
      patch(card.id, { seenAt: now });
      void cardsRepository.markSeen(card.id, now);
    },
    [patch],
  );

  /** Quiz flash : la réponse compte pour la répétition espacée ; ratée, la question passe « À revoir ». */
  const answerQuiz = useCallback(
    async (card: Card, correct: boolean) => {
      const outcome = schedule(card, correct);
      const updated: Card = {
        ...card,
        box: outcome.box,
        level: outcome.level,
        nextReviewAt: outcome.nextReviewAt,
        lastReviewedAt: outcome.lastReviewedAt,
        flagged: correct ? card.flagged : true,
        seenAt: card.seenAt ?? Date.now(),
      };
      patch(card.id, updated);
      await cardsRepository.update(updated);
      if (!correct) await cardsRepository.setFlagged(card.id, true);
      await cardsRepository.markSeen(card.id);
    },
    [patch],
  );

  const counts = {
    fav: cards.filter((card) => card.favorite).length,
    flagged: cards.filter((card) => card.flagged).length,
  };

  // Un filtre vidé (dernier favori retiré) reste affiché jusqu'au prochain choix : pas de saut.
  useEffect(() => {
    if (state === 'success' && cards.length === 0) setItems([]);
  }, [cards.length, state]);

  return {
    state,
    items: visible,
    filter,
    setFilter: rebuild,
    shuffle: () => rebuild(filter),
    version,
    courses: COURSE_META,
    counts,
    toggleFavorite,
    toggleFlagged,
    markSeen,
    answerQuiz,
  };
}
