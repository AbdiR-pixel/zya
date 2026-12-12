import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { sessionsRepository } from '@/db/sessions.repository';
import { countByDay, HEATMAP_WEEKS } from '@/features/progress/activity';
import { DAY_MS } from '@/lib/dates';

/** Révisions par jour, rechargées à chaque retour sur l'écran. */
export function useActivity(): Map<string, number> {
  const [counts, setCounts] = useState<Map<string, number>>(new Map());
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      sessionsRepository
        .reviewTimesSince(Date.now() - (HEATMAP_WEEKS + 1) * 7 * DAY_MS)
        .then((times) => {
          if (alive) setCounts(countByDay(times));
        })
        .catch(() => undefined);
      return () => {
        alive = false;
      };
    }, []),
  );
  return counts;
}
