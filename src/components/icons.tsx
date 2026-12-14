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

/** Icônes au trait (verrou, empreinte, appareil photo) : même grille de 24, trait arrondi. */
function strokeIcon(name: string, paths: string[]): Icon {
  function StrokeIcon({ size = 24, color = '#000000', weight = 'regular', style }: IconProps) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} accessible={false}>
        {paths.map((d) => (
          <Path key={d} d={d} stroke={color} strokeWidth={weight === 'bold' ? 2.4 : 2} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
    );
  }
  StrokeIcon.displayName = `Icon(${name})`;
  return React.memo(StrokeIcon);
}

export const Lock = strokeIcon('Lock', [
  'M9 10H15C18.69 10 19.5 10.81 19.5 14.5V16.5C19.5 20.19 18.69 21 15 21H9C5.31 21 4.5 20.19 4.5 16.5V14.5C4.5 10.81 5.31 10 9 10Z',
  'M8 10V8A4 4 0 0 1 16 8V10',
]);
export const Fingerprint = strokeIcon('Fingerprint', [
  'M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4',
  'M14 13.12c0 2.38 0 6.38-1 8.88',
  'M17.29 21.02c.12-.6.43-2.3.5-3.02',
  'M2 12a10 10 0 0 1 18-6',
  'M2 16h.01',
  'M21.8 16c.2-2 .131-5.354 0-6',
  'M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2',
  'M8.65 22c.21-.66.45-1.32.57-2',
  'M9 6.8a6 6 0 0 1 9 5.2v2',
]);
export const Camera = strokeIcon('Camera', [
  'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z',
  'M15 13a3 3 0 1 1-6 0a3 3 0 0 1 6 0z',
]);
