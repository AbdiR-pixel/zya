import type { BloubMood } from '@/components/brand/Bloub';

/**
 * Humeur de Bloub en fin de session : la fête pour une série qui grandit ou un badge, sinon
 * selon le score. Un score faible le rend triste, jamais fâché : il encourage.
 */
export function recapMood(ratio: number, streakUp: boolean, newBadges: number): BloubMood {
  if (streakUp || newBadges > 0) return 'party';
  if (ratio >= 0.8) return 'proud';
  if (ratio >= 0.5) return 'happy';
  return 'sad';
}

/** Humeur après un examen, selon la part de bonnes réponses. */
export function examMood(ratio: number): BloubMood {
  if (ratio >= 0.8) return 'success';
  if (ratio >= 0.5) return 'thinking';
  return 'worried';
}

/** Humeur pendant une session, réponse par réponse. */
export function answerMood(correct: boolean, streakInSession: number): BloubMood {
  if (!correct) return 'failed';
  return streakInSession >= 3 ? 'love' : 'success';
}
