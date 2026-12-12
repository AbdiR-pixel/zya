import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/theme';

/**
 * Géométrie du logo ASH sur la grille 512 de l'icône : deux carrés arrondis imbriqués
 * (rayons 50), deux congés concaves aux jonctions, et la fenêtre ronde au centre.
 * Même géométrie que scripts/brand-assets.cjs, qui produit les icônes.
 */
export const MARK_BODY =
  'M255 105H355A50 50 0 0 1 405 155V255A50 50 0 0 1 355 305A50 50 0 0 0 305 355A50 50 0 0 1 255 405' +
  'H155A50 50 0 0 1 105 355V255A50 50 0 0 1 155 205A50 50 0 0 0 205 155A50 50 0 0 1 255 105Z';
export const MARK_WINDOW = 'M305 255A50 50 0 1 0 205 255A50 50 0 1 0 305 255Z';
export const MARK_VIEWBOX = '105 105 300 300';

export type LogoProps = {
  size?: number;
  /** Couleur de la marque ; par défaut l'encre du thème (papier en mode sombre). */
  color?: string;
};

/** La marque seule, sans fond. La fenêtre laisse voir ce qu'il y a derrière. */
export function Logo({ size = 48, color }: LogoProps) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox={MARK_VIEWBOX} accessibilityRole="image" accessibilityLabel="ASH">
      <Path d={MARK_BODY + MARK_WINDOW} fill={color ?? colors.ink} fillRule="evenodd" />
    </Svg>
  );
}
