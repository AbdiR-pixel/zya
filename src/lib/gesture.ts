/**
 * Physique des gestes, d'après « Designing Fluid Interfaces » (Apple, WWDC 2018).
 * Fonctions pures, utilisables dans un worklet Reanimated.
 */

/**
 * Distance que parcourrait un élément lancé à `velocity` (px/s) avant de s'arrêter,
 * avec la décélération du défilement (0,998). Sert à choisir où il va « atterrir ».
 */
export function project(velocity: number, decelerationRate = 0.998): number {
  'worklet';
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Résistance progressive au-delà d'une limite : plus on tire, moins ça suit. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  'worklet';
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/**
 * Décision à la fin d'un lancer horizontal : -1 (gauche), 1 (droite) ou 0 (retour au centre).
 * On décide sur la position projetée, pas sur la position au relâché.
 */
export function swipeDecision(position: number, velocity: number, width: number, threshold = 0.4): -1 | 0 | 1 {
  'worklet';
  const landing = position + project(velocity, 0.99);
  if (Math.abs(landing) < width * threshold) return 0;
  return landing > 0 ? 1 : -1;
}
