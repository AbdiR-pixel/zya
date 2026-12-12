import { MOODS, moodSpec } from '@/components/brand/bloub-moods';
import { answerMood, examMood, recapMood } from '@/features/study/mood';
import { project, rubberband, swipeDecision } from '@/lib/gesture';

describe('humeur de Bloub', () => {
  it('fait la fête quand la série grandit ou qu’un badge tombe', () => {
    expect(recapMood(0.2, true, 0)).toBe('party');
    expect(recapMood(0.2, false, 1)).toBe('party');
  });

  it('suit le score sinon, sans jamais se fâcher', () => {
    expect(recapMood(0.9, false, 0)).toBe('proud');
    expect(recapMood(0.6, false, 0)).toBe('happy');
    expect(recapMood(0.3, false, 0)).toBe('sad');
    expect(examMood(0.8)).toBe('success');
    expect(examMood(0.6)).toBe('thinking');
    expect(examMood(0.49)).toBe('worried');
  });

  it('s’emballe après trois bonnes réponses d’affilée', () => {
    expect(answerMood(true, 1)).toBe('success');
    expect(answerMood(true, 3)).toBe('love');
    expect(answerMood(false, 5)).toBe('failed');
  });

  it('a seize humeurs distinctes, et l’ancien nom reste compris', () => {
    const faces = new Set(Object.values(MOODS).map((m) => `${m.body}/${m.eyes}/${m.brows}/${m.mouth}/${m.move}/${m.prop}`));
    expect(Object.keys(MOODS)).toHaveLength(16);
    expect(faces.size).toBe(16);
    expect(moodSpec('questioning')).toBe(MOODS.curious);
  });
});

describe('physique des gestes', () => {
  it('projette un lancer comme le défilement d’iOS', () => {
    expect(project(0)).toBe(0);
    expect(project(1000)).toBeCloseTo(499, 0);
  });

  it('résiste de plus en plus au-delà d’une limite', () => {
    expect(rubberband(100, 300)).toBeLessThan(100);
    expect(rubberband(400, 300)).toBeLessThan(rubberband(400, 300) + 1);
    expect(rubberband(400, 300) - rubberband(200, 300)).toBeLessThan(rubberband(200, 300));
  });

  it('choisit le côté sur l’élan, pas sur la position au relâché', () => {
    expect(swipeDecision(40, 0, 400)).toBe(0);
    expect(swipeDecision(40, 2500, 400)).toBe(1);
    expect(swipeDecision(-40, -2500, 400)).toBe(-1);
    expect(swipeDecision(200, -1500, 400)).toBe(0);
  });
});
