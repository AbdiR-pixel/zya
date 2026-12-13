import { buildHeatmap, countByDay, longestRun, sessionSuggestions, weekCounts } from '@/features/progress/activity';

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

describe('weekCounts', () => {
  it('runs Monday to Sunday, marks today and empties the days to come', () => {
    const wednesday = new Date(2026, 11, 9, 15); // mercredi 9 décembre 2026
    const counts = new Map([
      ['2026-12-07', 4],
      ['2026-12-09', 2],
      ['2026-12-10', 9],
    ]);
    const week = weekCounts(counts, wednesday);
    expect(week.map((d) => d.letter).join('')).toBe('LMMJVSD');
    expect(week[0]).toMatchObject({ day: '2026-12-07', count: 4, today: false, future: false });
    expect(week[2]).toMatchObject({ count: 2, today: true, future: false });
    expect(week[3]).toMatchObject({ count: 0, future: true });
  });
});

describe('longestRun', () => {
  it('finds the longest run of consecutive active days, across a month end', () => {
    const counts = new Map([
      ['2026-11-29', 2],
      ['2026-11-30', 1],
      ['2026-12-01', 4],
      ['2026-12-03', 1],
      ['2026-12-05', 0],
    ]);
    expect(longestRun(counts)).toBe(3);
    expect(longestRun(new Map())).toBe(0);
  });
});
