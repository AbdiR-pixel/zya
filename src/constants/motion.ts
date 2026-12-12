import type { WithSpringConfig } from 'react-native-reanimated';

/**
 * Ressorts au format Apple (WWDC 2018, « Designing Fluid Interfaces ») : on choisit
 * l'amortissement (1 = aucun rebond) et la réponse (en secondes, pas une durée), puis on
 * convertit en raideur / amortissement physiques pour Reanimated (masse 1).
 */
export function spring(dampingRatio: number, response: number): WithSpringConfig {
  const stiffness = (2 * Math.PI / response) ** 2;
  const damping = (4 * Math.PI * dampingRatio) / response;
  return { stiffness, damping, mass: 1 };
}

/** Échelle de mouvement de l'app. Par défaut : aucun rebond. Le rebond se mérite. */
export const motion = {
  /** Appui et relâché d'un bouton. */
  press: spring(1, 0.15),
  /** Pastilles, onglets, interrupteurs, sélection. */
  snap: spring(1, 0.3),
  /** Déplacements, apparitions, changements de taille. */
  move: spring(1, 0.4),
  /** Feuilles et cartes lancées au doigt : un léger dépassement, parce qu'un geste l'a lancé. */
  sheet: spring(0.8, 0.3),
  /** Célébrations (bonne réponse, objectif, badge). */
  bounce: spring(0.7, 0.35),
  /** Bloub seulement : un corps souple et vivant. */
  alive: spring(0.55, 0.4),
} as const;

/** Durées des fondus (mouvement réduit, apparitions de texte). */
export const durations = { instant: 100, fade: 180, slow: 280, stagger: 45 } as const;

/** Échelle d'un élément sous le doigt. */
export const PRESS_SCALE = 0.96;
