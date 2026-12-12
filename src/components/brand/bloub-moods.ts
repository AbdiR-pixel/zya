import type { MoodColor } from '@/constants/colors';

/**
 * Les humeurs de Bloub. `questioning` est l'ancien nom de `curious`.
 * Chaque humeur combine une couleur de corps, des yeux, des sourcils, une bouche,
 * un mouvement et parfois un accessoire (docs/design/bloub.md).
 */
export type BloubMood =
  | 'idle'
  | 'happy'
  | 'success'
  | 'party'
  | 'love'
  | 'proud'
  | 'hello'
  | 'curious'
  | 'questioning'
  | 'thinking'
  | 'reading'
  | 'focused'
  | 'surprised'
  | 'sleepy'
  | 'worried'
  | 'sad'
  | 'failed';

export type Eyes = 'open' | 'half' | 'big' | 'happy' | 'closed' | 'heart' | 'squint';
export type Brows = 'none' | 'up' | 'worried' | 'focused' | 'curious';
export type Mouth = 'none' | 'smile' | 'grin' | 'o' | 'flat' | 'frown' | 'wavy';
export type Move = 'breathe' | 'hop' | 'party' | 'pulse' | 'proud' | 'droop' | 'shiver' | 'oops' | 'tilt' | 'scan' | 'doze' | 'jump' | 'steady' | 'wave';
export type Prop = 'none' | 'sparkles' | 'confetti' | 'hearts' | 'zzz' | 'question' | 'exclaim' | 'dots' | 'sweat' | 'tear';

export type MoodSpec = {
  body: 'ink' | MoodColor;
  eyes: Eyes;
  brows: Brows;
  mouth: Mouth;
  cheeks: boolean;
  move: Move;
  prop: Prop;
  /** Regard fixe (-1 → 1) ; sans valeur, il regarde autour de lui. */
  look?: [number, number];
  blink: boolean;
};

export const MOODS: Record<Exclude<BloubMood, 'questioning'>, MoodSpec> = {
  idle: { body: 'ink', eyes: 'open', brows: 'none', mouth: 'none', cheeks: false, move: 'breathe', prop: 'none', blink: true },
  happy: { body: 'ink', eyes: 'happy', brows: 'none', mouth: 'smile', cheeks: true, move: 'hop', prop: 'none', blink: false },
  success: { body: 'moss', eyes: 'happy', brows: 'none', mouth: 'grin', cheeks: true, move: 'hop', prop: 'sparkles', blink: false },
  party: { body: 'berry', eyes: 'happy', brows: 'none', mouth: 'grin', cheeks: true, move: 'party', prop: 'confetti', blink: false },
  love: { body: 'berry', eyes: 'heart', brows: 'none', mouth: 'smile', cheeks: true, move: 'pulse', prop: 'hearts', blink: false },
  proud: { body: 'sun', eyes: 'closed', brows: 'none', mouth: 'smile', cheeks: true, move: 'proud', prop: 'sparkles', blink: false },
  hello: { body: 'ink', eyes: 'happy', brows: 'none', mouth: 'smile', cheeks: true, move: 'wave', prop: 'none', blink: false },
  curious: { body: 'sky', eyes: 'big', brows: 'curious', mouth: 'o', cheeks: false, move: 'tilt', prop: 'question', look: [0.6, -0.6], blink: true },
  thinking: { body: 'lilac', eyes: 'open', brows: 'focused', mouth: 'flat', cheeks: false, move: 'tilt', prop: 'dots', look: [0.8, -0.9], blink: true },
  reading: { body: 'ink', eyes: 'half', brows: 'none', mouth: 'flat', cheeks: false, move: 'scan', prop: 'none', blink: true },
  focused: { body: 'lilac', eyes: 'half', brows: 'focused', mouth: 'flat', cheeks: false, move: 'steady', prop: 'none', look: [0, 0], blink: true },
  surprised: { body: 'sun', eyes: 'big', brows: 'up', mouth: 'o', cheeks: false, move: 'jump', prop: 'exclaim', look: [0, 0], blink: false },
  sleepy: { body: 'lilac', eyes: 'closed', brows: 'none', mouth: 'o', cheeks: false, move: 'doze', prop: 'zzz', blink: false },
  worried: { body: 'coral', eyes: 'open', brows: 'worried', mouth: 'wavy', cheeks: false, move: 'shiver', prop: 'sweat', look: [-0.4, 0], blink: true },
  sad: { body: 'sky', eyes: 'open', brows: 'worried', mouth: 'frown', cheeks: false, move: 'droop', prop: 'tear', look: [0, 1], blink: true },
  failed: { body: 'coral', eyes: 'squint', brows: 'none', mouth: 'flat', cheeks: false, move: 'oops', prop: 'none', blink: false },
};

export function moodSpec(mood: BloubMood): MoodSpec {
  return MOODS[mood === 'questioning' ? 'curious' : mood];
}
