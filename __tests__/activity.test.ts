import { buildHeatmap, countByDay, sessionSuggestions } from '@/features/progress/activity';

describe('carte de chaleur', () => {
  it('compte par jour local', () => {
    const noon = new Date(2026, 0, 14, 12).getTime();
    expect(countByDay([noon, noon + 1000]).get('2026-01-14')).toBe(2);
  });

  it('commence chaque colonne un lundi et marque les jours à venir', () => {
    const today = new Date(2026, 0, 14); // mercredi
    const columns = buildHeatmap(new Map([['2026-01-14', 20]]), today, 2);
    expect(columns).toHaveLength(2);
    expect(columns[0]?.[0]?.day).toBe('2026-01-05');
    const current = columns[1];
    expect(current?.[2]).toEqual({ day: '2026-01-14', count: 20, level: 3, future: false });
    expect(current?.[3]?.future).toBe(true);
  });
});

describe('suggestions de fin de session', () => {
  it('en propose toujours trois, adaptées au résultat', () => {
    expect(sessionSuggestions(0.2)).toHaveLength(3);
    expect(sessionSuggestions(0.2)[0].title).toBe('Revoir ces cartes');
    expect(sessionSuggestions(0.9)[1].title).toBe('Tenter un examen');
  });
});
