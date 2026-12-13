import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { ICON_PATHS, type IconName } from './icons.data';

/**
 * Icônes de l'app : une seule famille, UIcons Rounded de Flaticon.
 * `regular` donne le contour, `fill` le plein (état actif ou acquis), `bold` le contour appuyé.
 * Pour une nouvelle icône : l'ajouter au générateur de `icons.data.ts` puis l'exporter ici.
 */
export type IconWeight = 'regular' | 'fill' | 'bold';

export type IconProps = {
  size?: number;
  color?: string;
  weight?: IconWeight;
  style?: StyleProp<ViewStyle>;
};

export type Icon = React.ComponentType<IconProps>;

const WEIGHT_KEY = { regular: 'r', fill: 's', bold: 'b' } as const;

function icon(name: IconName): Icon {
  function GlyphIcon({ size = 24, color = '#000000', weight = 'regular', style }: IconProps) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" style={style} accessible={false}>
        <Path d={ICON_PATHS[name][WEIGHT_KEY[weight]]} fill={color} />
      </Svg>
    );
  }
  GlyphIcon.displayName = `Icon(${name})`;
  return React.memo(GlyphIcon);
}

export const Book = icon('Book');
export const BookOpen = icon('BookOpen');
export const Brain = icon('Brain');
export const Calculator = icon('Calculator');
export const Calendar = icon('Calendar');
export const Cards = icon('Cards');
export const CaretLeft = icon('CaretLeft');
export const CaretRight = icon('CaretRight');
export const ChartLineUp = icon('ChartLineUp');
export const Check = icon('Check');
export const CheckCircle = icon('CheckCircle');
export const Clipboard = icon('Clipboard');
export const DiceFive = icon('DiceFive');
export const Dna = icon('Dna');
export const Exam = icon('Exam');
export const ExclamationMark = icon('ExclamationMark');
export const FilePdf = icon('FilePdf');
export const FileText = icon('FileText');
export const Fire = icon('Fire');
export const Flask = icon('Flask');
export const Gavel = icon('Gavel');
export const GearSix = icon('GearSix');
export const Globe = icon('Globe');
export const House = icon('House');
export const Language = icon('Language');
export const Laptop = icon('Laptop');
export const Leaf = icon('Leaf');
export const Lightbulb = icon('Lightbulb');
export const Lightning = icon('Lightning');
export const Menu = icon('Menu');
export const Minus = icon('Minus');
export const Music = icon('Music');
export const Palette = icon('Palette');
export const PencilSimple = icon('PencilSimple');
export const Play = icon('Play');
export const Plus = icon('Plus');
export const SmileyMeh = icon('SmileyMeh');
export const Search = icon('Search');
export const Envelope = icon('Envelope');
export const CloudUpload = icon('CloudUpload');
export const Bell = icon('Bell');
export const Sparkles = icon('Sparkles');
export const Star = icon('Star');
export const Stats = icon('Stats');
export const Stethoscope = icon('Stethoscope');
export const Target = icon('Target');
export const Trash = icon('Trash');
export const Trophy = icon('Trophy');
export const X = icon('X');
export const XCircle = icon('XCircle');

/** Noms repris par les composants suiss/ui copiés dans le projet. */
export const CaretLeftIcon = CaretLeft;
export const CheckIcon = Check;
export const ExclamationMarkIcon = ExclamationMark;
export const MinusIcon = Minus;
export const XIcon = X;
