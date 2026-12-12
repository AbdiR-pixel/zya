import { motion } from './motion';

/** Grille de 4 : chaque espace est un multiple de 4. */
export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 28,
  xxl: 32,
  xxxl: 48,
} as const;

/**
 * Rayons tirés du logo : un coin vaut 1/6 du côté du bloc (50 sur 300). Une puce de 48 a donc
 * des coins de 8, une carte de 150 des coins de 24. Boutons et fenêtres : entièrement ronds.
 * Toujours avec `borderCurve: 'continuous'` (coins continus, comme le logo).
 */
export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 28,
  xxl: 32,
  full: 9999,
} as const;

/** Rayon d'un bloc de côté `size`, dans la proportion du logo. */
export const blockRadius = (size: number) => Math.round(size / 6);

/** Zone tactile minimale iOS 44 pt, Android 48 dp : on retient la plus grande. */
export const MIN_TOUCH = 48;

/**
 * Élévation : une surface plus grande paraît plus épaisse (ombre plus large et plus douce).
 * Ombre chaude et très légère en clair ; en sombre, c'est la teinte de surface qui sépare.
 */
export const elevation = {
  flat: {},
  soft: {
    shadowColor: '#3a2f1a',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  raised: {
    shadowColor: '#3a2f1a',
    shadowOpacity: 0.12,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  floating: {
    shadowColor: '#3a2f1a',
    shadowOpacity: 0.18,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
} as const;

/** Anciens noms, redirigés vers l'échelle de mouvement (`constants/motion.ts`). */
export const springs = {
  press: motion.press,
  standard: motion.snap,
  crisp: motion.move,
  playful: motion.bounce,
} as const;
