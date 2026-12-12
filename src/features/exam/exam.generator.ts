import { t } from '@/i18n';
import type { Card } from '@/types';

export type ExamLevel = 'easy' | 'normal' | 'hard' | 'extreme' | 'advanced';

export const EXAM_LEVELS: { value: ExamLevel; label: string; description: string }[] = [
  { value: 'easy', label: 'Facile', description: 'Calculs d’une étape' },
  { value: 'normal', label: 'Normal', description: 'Pourcentages, moyennes, vitesses' },
  { value: 'hard', label: 'Difficile', description: 'Deux étapes, proportions, équations' },
  { value: 'extreme', label: 'Extrême', description: 'Raisonnements à plusieurs étapes' },
  {
    value: 'advanced',
    label: 'Avancé',
    description: 'Inspiré du format SAT. Non affilié au SAT ni au College Board.',
  },
];

export type ExamQuestion = {
  id: string;
  kind: 'applied' | 'theory';
  prompt: string;
  /** Toujours quatre propositions distinctes, A à D. */
  choices: string[];
  correctIndex: number;
  explanation: string;
};

export const EXAM_SIZE = 10;

type Rng = () => number;

/** Générateur à graine (mulberry32) : un même examen peut être reproduit et testé. */
function seededRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T,>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)] as T;

function shuffled<T>(rng: Rng, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

const NAMES = ['Leyla', 'Hodan', 'Amina', 'Yacin', 'Samira', 'Idris', 'Fatouma', 'Omar'] as const;

function num(value: number): string {
  return String(Math.round(value * 100) / 100).replace('.', ',');
}

type Applied = { prompt: string; answer: number; wrong: number[]; unit: string; explanation: string };
type Template = (rng: Rng) => Applied;

const TEMPLATES: Record<ExamLevel, Template[]> = {
  easy: [
    (rng) => {
      const count = int(rng, 3, 12);
      const name = pick(rng, NAMES);
      return {
        prompt: t('{0} achète {1} pains à 0,5 $ pièce. Combien paie-t-il ou elle ?', name, count),
        answer: count * 0.5,
        wrong: [count, count + 0.5, count * 0.5 + 2],
        unit: ' $',
        explanation: `${count} × 0,5 = ${num(count * 0.5)} $.`,
      };
    },
    (rng) => {
      const paid = pick(rng, [20, 50, 100]);
      const cost = int(rng, 3, 18);
      return {
        prompt: t('Un article coûte {0} $. Avec un billet de {1} $, combien de monnaie rend-on ?', cost, paid),
        answer: paid - cost,
        wrong: [paid + cost, paid - cost + 1, paid - cost - 2],
        unit: ' $',
        explanation: `${paid} − ${cost} = ${paid - cost} $.`,
      };
    },
    (rng) => {
      const a = int(rng, 3, 15);
      const b = int(rng, 2, 9);
      return {
        prompt: t('Un rectangle mesure {0} cm sur {1} cm. Quel est son périmètre ?', a, b),
        answer: 2 * (a + b),
        wrong: [a * b, a + b, 2 * a + b],
        unit: ' cm',
        explanation: t('2 × ({0} + {1}) = {2} cm. Le périmètre additionne les côtés.', a, b, 2 * (a + b)),
      };
    },
  ],
  normal: [
    (rng) => {
      const price = int(rng, 4, 20) * 10;
      const rate = pick(rng, [10, 20, 25, 50]);
      const answer = (price * (100 - rate)) / 100;
      return {
        prompt: t('Un manteau coûte {0} $. Il est soldé à −{1} %. Quel est son nouveau prix ?', price, rate),
        answer,
        wrong: [(price * rate) / 100, price - rate, answer + 5],
        unit: ' $',
        explanation: t('La remise vaut {0} $, donc {1} − {2} = {3} $.', num((price * rate) / 100), price, num((price * rate) / 100), num(answer)),
      };
    },
    (rng) => {
      const a = int(rng, 8, 14);
      const b = int(rng, 8, 16);
      const answer = int(rng, 9, 15);
      const c = answer * 3 - a - b;
      return {
        prompt: t('Trois notes valent {0}, {1} et {2}. Quelle est la moyenne ?', a, b, c),
        answer,
        wrong: [a + b + c, answer + 1, answer - 2],
        unit: '',
        explanation: `(${a} + ${b} + ${c}) ÷ 3 = ${a + b + c} ÷ 3 = ${answer}.`,
      };
    },
    (rng) => {
      const speed = int(rng, 4, 12) * 10;
      const hours = int(rng, 2, 5);
      return {
        prompt: t('Un bus roule à {0} km/h pendant {1} h. Quelle distance parcourt-il ?', speed, hours),
        answer: speed * hours,
        wrong: [speed + hours, speed * hours + 10, speed * (hours + 1)],
        unit: ' km',
        explanation: `Distance = vitesse × temps = ${speed} × ${hours} = ${speed * hours} km.`,
      };
    },
  ],
  hard: [
    (rng) => {
      const x = int(rng, 2, 12);
      const a = int(rng, 2, 7);
      const b = int(rng, 1, 15);
      return {
        prompt: t('Résous {0}x + {1} = {2}. Que vaut x ?', a, b, a * x + b),
        answer: x,
        wrong: [x + 1, a * x, x + b],
        unit: '',
        explanation: t('{0}x = {1} − {2} = {3}, donc x = {4} ÷ {5} = {6}.', a, a * x + b, b, a * x, a * x, a, x),
      };
    },
    (rng) => {
      const part = int(rng, 2, 6);
      const eggs = int(rng, 2, 4);
      const people = part * int(rng, 2, 4);
      const answer = (eggs * people) / part;
      return {
        prompt: t('Une recette pour {0} personnes demande {1} œufs. Combien en faut-il pour {2} personnes ?', part, eggs, people),
        answer,
        wrong: [eggs + people - part, answer + 1, people],
        unit: ' œufs',
        explanation: t('{0} ÷ {1} = {2} fois la recette, donc {3} × {4} = {5} œufs.', people, part, people / part, eggs, people / part, answer),
      };
    },
    (rng) => {
      const distance = int(rng, 3, 9) * 60;
      const speed = pick(rng, [60, 80, 90, 120]);
      const answer = distance / speed;
      return {
        prompt: t('Un trajet de {0} km se fait à {1} km/h. Combien d’heures dure-t-il ?', distance, speed),
        answer,
        wrong: [answer + 1, answer * 2, distance - speed],
        unit: ' h',
        explanation: t('Temps = distance ÷ vitesse = {0} ÷ {1} = {2} h.', distance, speed, num(answer)),
      };
    },
  ],
  extreme: [
    (rng) => {
      const price = int(rng, 2, 9) * 100;
      const up = pick(rng, [10, 20, 50]);
      const down = pick(rng, [10, 20, 25]);
      const answer = (price * (100 + up) * (100 - down)) / 10000;
      return {
        prompt: t('Un prix de {0} $ augmente de {1} %, puis baisse de {2} %. Quel est le prix final ?', price, up, down),
        answer,
        wrong: [(price * (100 + up - down)) / 100 + (up === down ? 5 : 0), price, answer + 10],
        unit: ' $',
        explanation: t('{0} × {1} × {2} = {3} $. Les pourcentages successifs se multiplient, ils ne s’additionnent pas.', price, num(1 + up / 100), num(1 - down / 100), num(answer)),
      };
    },
    (rng) => {
      const small = int(rng, 8, 20);
      const gap = int(rng, 2, 12);
      const sum = 2 * small + gap;
      return {
        prompt: t('La somme des âges de deux sœurs est {0} ans et leur écart est {1} ans. Quel âge a la plus jeune ?', sum, gap),
        answer: small,
        wrong: [small + gap, sum / 2 + 1, small - 1],
        unit: ' ans',
        explanation: t('La plus jeune a x ans : x + (x + {0}) = {1}, donc 2x = {2} et x = {3}.', gap, sum, sum - gap, small),
      };
    },
    (rng) => {
      const [a, b] = pick(rng, [[3, 6], [4, 12], [6, 12], [10, 15], [12, 24]] as const);
      const answer = (a * b) / (a + b);
      return {
        prompt: t('Un robinet remplit un bac en {0} h, un second en {1} h. Ensemble, combien d’heures faut-il ?', a, b),
        answer,
        wrong: [(a + b) / 2, a + b, Math.abs(b - a)],
        unit: ' h',
        explanation: t('Par heure : 1/{0} + 1/{1} du bac. Le temps total vaut ({2} × {3}) ÷ ({4} + {5}) = {6} h.', a, b, a, b, a, b, num(answer)),
      };
    },
  ],
  advanced: [
    (rng) => {
      const pen = int(rng, 2, 6);
      const book = int(rng, 7, 15);
      const a = int(rng, 2, 5);
      const b = int(rng, 1, 3);
      const c = int(rng, 1, 3);
      const d = b + int(rng, 1, 3);
      return {
        prompt: t('{0} stylos et {1} cahiers coûtent {2} $. {3} stylos et {4} cahiers coûtent {5} $. Combien coûte un cahier ?', a, b, a * pen + b * book, c, d, c * pen + d * book),
        answer: book,
        wrong: [pen, book + 1, book + pen],
        unit: ' $',
        explanation: t('Système de deux équations : en éliminant le prix du stylo, on trouve un stylo à {0} $ et un cahier à {1} $.', pen, book),
      };
    },
    (rng) => {
      const x = int(rng, 3, 12);
      const k = int(rng, 1, 6);
      return {
        prompt: t('Un rectangle a une longueur supérieure de {0} m à sa largeur, et une aire de {1} m². Quelle est sa largeur ?', k, x * (x + k)),
        answer: x,
        wrong: [x + k, x + 1, x * 2],
        unit: ' m',
        explanation: t('x(x + {0}) = {1} a pour solution positive x = {2}, car {3} × {4} = {5}.', k, x * (x + k), x, x, x + k, x * (x + k)),
      };
    },
    (rng) => {
      const slope = int(rng, 2, 7);
      const intercept = int(rng, 1, 9);
      const p = int(rng, 1, 4);
      const q = p + int(rng, 1, 4);
      const target = q + int(rng, 1, 5);
      const answer = slope * target + intercept;
      return {
        prompt: t('La fonction affine f vérifie f({0}) = {1} et f({2}) = {3}. Que vaut f({4}) ?', p, slope * p + intercept, q, slope * q + intercept, target),
        answer,
        wrong: [answer + slope, slope * target, answer - intercept - 1],
        unit: '',
        explanation: t('Pente = {0} ÷ {1} = {2}, ordonnée à l’origine = {3}, donc f({4}) = {5} × {6} + {7} = {8}.', slope * (q - p), q - p, slope, intercept, target, slope, target, intercept, answer),
      };
    },
  ],
};

function appliedQuestion(rng: Rng, level: ExamLevel, index: number): ExamQuestion {
  const { prompt, answer, wrong, unit, explanation } = pick(rng, TEMPLATES[level])(rng);
  const format = (value: number) => `${num(value)}${unit}`;
  const correct = format(answer);
  const options = new Set([correct]);
  for (const value of wrong) {
    if (options.size < 4 && value > 0) options.add(format(value));
  }
  // Un faux choix peut coïncider avec la réponse selon les valeurs tirées : on complète.
  for (let delta = 1; options.size < 4; delta += 1) options.add(format(answer + delta));
  const choices = shuffled(rng, [...options]);
  return {
    id: `applied-${index}`,
    kind: 'applied',
    prompt,
    choices,
    correctIndex: choices.indexOf(correct),
    explanation,
  };
}

function theoryQuestion(rng: Rng, card: Card, pool: Card[], index: number): ExamQuestion | null {
  const correct = card.answer.trim();
  let distractors: string[];
  if (card.type === 'mcq' && card.choices && card.choices.length === 4) {
    distractors = card.choices.filter((_, i) => i !== card.correctIndex);
  } else {
    distractors = shuffled(rng, pool.filter((other) => other.id !== card.id).map((other) => other.answer.trim()));
  }
  const options = [...new Set([correct, ...distractors.filter((text) => text && text !== correct)])].slice(0, 4);
  if (!correct || options.length < 4) return null;
  const choices = shuffled(rng, options);
  return {
    id: `theory-${card.id}-${index}`,
    kind: 'theory',
    prompt: card.question,
    choices,
    correctIndex: choices.indexOf(correct),
    explanation: card.explanation?.trim() || t('La bonne réponse est : {0}.', correct),
  };
}

export type ExamInput = { level: ExamLevel; cards: Card[]; seed: number; size?: number };

/** Une IA pourra plus tard implémenter cette interface sans changer l'écran. */
export interface ExamProvider {
  generate(input: ExamInput): ExamQuestion[];
}

/**
 * Modèles locaux, sans IA : problèmes appliqués de calcul, et questions de théorie tirées
 * uniquement des cartes de la matière. Sans assez de cartes, l'examen reste tout en calcul.
 */
export const localExamProvider: ExamProvider = {
  generate({ level, cards, seed, size = EXAM_SIZE }) {
    const rng = seededRng(seed);
    const theoryTarget = Math.floor(size / 2);
    const theory: ExamQuestion[] = [];
    for (const card of shuffled(rng, cards)) {
      if (theory.length >= theoryTarget) break;
      const question = theoryQuestion(rng, card, cards, theory.length);
      if (question) theory.push(question);
    }
    const applied: ExamQuestion[] = [];
    const seen = new Set<string>();
    for (let attempt = 0; applied.length < size - theory.length && attempt < size * 20; attempt += 1) {
      const question = appliedQuestion(rng, level, attempt);
      if (!seen.has(question.prompt)) {
        seen.add(question.prompt);
        applied.push(question);
      }
    }
    return shuffled(rng, [...applied, ...theory]);
  },
};
