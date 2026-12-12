import { generateDrafts } from '@/features/content/generator.service';
import { validateChoices, validateSubjectName } from '@/lib/validation';

const COURS = `Chapitre 1 — Analyse
Dérivée : limite du taux d'accroissement d'une fonction en un point.
Intégrale : aire algébrique sous la courbe d'une fonction sur un intervalle.
Limite : valeur dont une fonction s'approche quand la variable tend vers un point.
Continuité : propriété d'une fonction dont la courbe ne présente aucun saut.
Une fonction dérivable en un point est nécessairement continue en ce point, mais la réciproque est fausse.`;

describe('génération locale de supports', () => {
  it('produit un mélange de fiches et de QCM', () => {
    const summary = generateDrafts(COURS);
    expect(summary.drafts.length).toBeGreaterThanOrEqual(4);
    expect(summary.flashcards).toBeGreaterThan(0);
    expect(summary.mcq).toBeGreaterThan(0);
    expect(summary.suggestedTitle).toBe('Analyse');
  });

  it('produit des QCM à 4 propositions distinctes avec une seule bonne réponse', () => {
    const mcq = generateDrafts(COURS).drafts.filter((draft) => draft.type === 'mcq');
    for (const draft of mcq) {
      expect(draft.choices).toHaveLength(4);
      expect(new Set(draft.choices)).toHaveProperty('size', 4);
      expect(draft.choices?.[draft.correctIndex ?? -1]).toBe(draft.answer);
    }
  });

  it('ne renvoie rien sur un texte vide plutôt que du bruit', () => {
    expect(generateDrafts('').drafts).toHaveLength(0);
  });
});

const ENERGY = `Chapter 1 — Introduction to Energy Systems

An energy system is the set of processes used to produce, convert and use energy.
It connects primary energy sources to final consumers such as households, industry and transport.

Primary energy is the energy found in nature before any conversion.

Renewable energy is energy that comes from sources that are naturally replenished.

Efficiency is the ratio between the useful energy obtained and the energy supplied.

Solar, wind, hydropower, geothermal and biomass are the main renewable sources.

Key formula: Efficiency (%) = (useful energy output ÷ energy input) × 100`;

describe('cours en anglais', () => {
  const summary = generateDrafts(ENERGY);
  const questions = summary.drafts.map((draft) => draft.question);

  it('reconnaît la langue et écrit les questions en anglais', () => {
    expect(summary.language).toBe('en');
    expect(questions).toContain('What is an energy system?');
    expect(questions.some((q) => q.startsWith('Qu'))).toBe(false);
  });

  it('ne colle pas le titre au paragraphe et ne fait pas du titre une notion', () => {
    expect(questions.some((q) => q.includes('Chapter 1'))).toBe(false);
    expect(summary.suggestedTitle).toBe('Introduction to Energy Systems');
  });

  it('transforme « Key formula » en carte de formule, pas en notion', () => {
    expect(questions).toContain('What is the formula for Efficiency (%)?');
    expect(questions.some((q) => /key formula/i.test(q))).toBe(false);
  });

  it('ne prend pas une énumération pour un terme', () => {
    expect(questions.some((q) => q.startsWith('What are solar'))).toBe(false);
  });
});

describe('cours en français', () => {
  it('recolle les lignes coupées par le PDF', () => {
    const text = 'La photosynthèse est le processus par lequel les plantes vertes\ntransforment l’énergie lumineuse en énergie chimique.';
    const card = generateDrafts(text).drafts[0];
    expect(card?.question).toBe('Qu’est-ce que la photosynthèse ?');
    expect(card?.answer).toBe('Le processus par lequel les plantes vertes transforment l’énergie lumineuse en énergie chimique');
  });

  it('lit la définition derrière une étiquette et fait l’élision', () => {
    const card = generateDrafts('Définition : un chloroplaste est un organite présent dans les cellules végétales.').drafts[0];
    expect(card?.question).toBe('Qu’est-ce qu’un chloroplaste ?');
  });

  it('ne prend pas un adjectif pour une définition', () => {
    const drafts = generateDrafts('Les réglages précis de ces protections sont essentiels pour assurer le bon fonctionnement des lignes.').drafts;
    expect(drafts.some((draft) => draft.question.startsWith('Qu’est-ce que'))).toBe(false);
  });

  it('garde l’apostrophe hors de la réponse d’un texte à trous', () => {
    const drafts = generateDrafts('Le transformateur abaisse la tension avant la distribution de l’électricité dans les quartiers.').drafts;
    for (const draft of drafts) expect(draft.answer).not.toMatch(/^l[eé]/i);
  });
});

describe('validation', () => {
  it('nettoie le nom d’une matière', () => {
    const result = validateSubjectName('  Maths   avancées ');
    expect(result).toEqual({ ok: true, value: 'Maths avancées' });
  });
  it('refuse un nom vide', () => expect(validateSubjectName('   ').ok).toBe(false));
  it('refuse deux propositions identiques', () => expect(validateChoices(['a', 'b', 'c', 'a'], 0).ok).toBe(false));
  it('accepte un QCM correct', () => expect(validateChoices(['a', 'b', 'c', 'd'], 1)).toEqual({ ok: true, value: 'b' }));
});
