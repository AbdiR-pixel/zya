import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { ICON_PATHS, type IconName } from './icons.data';

/**
 * Icônes de l'app : celles d'ASH dessinées dans Framer (« ASH — Brand Guidelines », Icons et
 * Icons — Round 2) : grille de 24, trait de 2 arrondi, coins en squircle, sans remplissage.
 * `regular` donne le trait, `bold` un trait appuyé, `fill` le glyphe plein quand ASH en a dessiné un
 * (onglets actifs, flamme, cœur, lecture), sinon le trait appuyé.
 * Les quelques icônes qu'ASH n'a pas encore dessinées restent en UIcons (`icon()` plus bas).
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

/** Icônes que les dessins ASH ne couvrent pas encore : elles restent en UIcons. */
export const Clipboard = icon('Clipboard');
export const DiceFive = icon('DiceFive');
export const Exam = icon('Exam');
export const ExclamationMark = icon('ExclamationMark');
export const FilePdf = icon('FilePdf');
export const Leaf = icon('Leaf');
export const Lightbulb = icon('Lightbulb');
export const Menu = icon('Menu');
export const Music = icon('Music');
export const SmileyMeh = icon('SmileyMeh');
export const Star = icon('Star');
export const Envelope = icon('Envelope');


type Filled = { d: string; evenOdd?: boolean }[];

function ashIcon(name: string, paths: string[], filled?: Filled): Icon {
  function AshIcon({ size = 24, color = '#000000', weight = 'regular', style }: IconProps) {
    if (weight === 'fill' && filled) {
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" style={style} accessible={false}>
          {filled.map((p) => (
            <Path key={p.d} d={p.d} fill={color} fillRule={p.evenOdd ? 'evenodd' : 'nonzero'} />
          ))}
        </Svg>
      );
    }
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} accessible={false}>
        {paths.map((d) => (
          <Path key={d} d={d} stroke={color} strokeWidth={weight === 'regular' ? 2 : 2.4} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
    );
  }
  AshIcon.displayName = `Icon(${name})`;
  return React.memo(AshIcon);
}

const CIRCLE = 'M20.5 12A8.5 8.5 0 1 1 3.5 12 8.5 8.5 0 0 1 20.5 12Z';
const BOOK = [
  'M4 6C4 4.6 4.6 4 6 4H10C11.1 4 12 4.9 12 6V20C12 18.9 11.1 18 10 18H6C4.6 18 4 17.4 4 16Z',
  'M20 6C20 4.6 19.4 4 18 4H14C12.9 4 12 4.9 12 6V20C12 18.9 12.9 18 14 18H18C19.4 18 20 17.4 20 16Z',
];
const FLAME = 'M12 21C8.1 21 5.5 18.4 5.5 14.8 5.5 11.5 7.7 9.4 9.2 7.2 9.6 8.7 10.4 9.8 11.5 10.3 11.3 7 12.6 4.6 14.5 3 14.9 6 18.5 8.4 18.5 13.4 18.5 18.1 15.9 21 12 21Z';
const HEART = 'M12 20C5.8 16 3 12.9 3 9.3 3 6.4 5.1 4.5 7.6 4.5 9.4 4.5 11 5.5 12 7 13 5.5 14.6 4.5 16.4 4.5 18.9 4.5 21 6.4 21 9.3 21 12.9 18.2 16 12 20Z';
const PLAY = 'M8 5.6V18.4C8 19.4 9 19.9 9.8 19.4L19.2 13C19.9 12.5 19.9 11.5 19.2 11L9.8 4.6C9 4.1 8 4.6 8 5.6Z';

// Onglets : trait au repos, glyphe plein quand l'onglet est actif.
export const House = ashIcon(
  'House',
  [
    'M4 11.2 10.4 5.1C11.3 4.3 12.7 4.3 13.6 5.1L20 11.2V17C20 19.6 19.6 20 17 20H7C4.4 20 4 19.6 4 17Z',
    'M10 20V16.2C10 15 10.6 14.5 12 14.5S14 15 14 16.2V20',
  ],
  [{ d: 'M10.4 5.1C11.3 4.3 12.7 4.3 13.6 5.1L20 11.2V17C20 19.6 19.6 20 17 20H14V16.2C14 15 13.4 14.5 12 14.5S10 15 10 16.2V20H7C4.4 20 4 19.6 4 17V11.2Z', evenOdd: true }],
);
/** Matières (cahier). */
export const Notebook = ashIcon(
  'Notebook',
  ['M10 3H14C18.1 3 19 3.9 19 8V16C19 20.1 18.1 21 14 21H10C5.9 21 5 20.1 5 16V8C5 3.9 5.9 3 10 3Z', 'M9.5 3V21', 'M13 8H15.5'],
  [{ d: 'M10 3H14C18.1 3 19 3.9 19 8V16C19 20.1 18.1 21 14 21H10C5.9 21 5 20.1 5 16V8C5 3.9 5.9 3 10 3ZM8.6 3.5H10.4V20.5H8.6ZM13 7.2H15.5A.8.8 0 0 1 15.5 8.8H13A.8.8 0 0 1 13 7.2Z', evenOdd: true }],
);
export const Stats = ashIcon(
  'Stats',
  ['M6 20V14', 'M12 20V5', 'M18 20V10'],
  [
    { d: 'M6 13C7.05 13 7.5 13.45 7.5 14.5V19.5C7.5 20.55 7.05 21 6 21S4.5 20.55 4.5 19.5V14.5C4.5 13.45 4.95 13 6 13Z' },
    { d: 'M12 4C13.05 4 13.5 4.45 13.5 5.5V19.5C13.5 20.55 13.05 21 12 21S10.5 20.55 10.5 19.5V5.5C10.5 4.45 10.95 4 12 4Z' },
    { d: 'M18 9C19.05 9 19.5 9.45 19.5 10.5V19.5C19.5 20.55 19.05 21 18 21S16.5 20.55 16.5 19.5V10.5C16.5 9.45 16.95 9 18 9Z' },
  ],
);
export const ChartLineUp = Stats;
export const Profile = ashIcon(
  'Profile',
  ['M15.5 8A3.5 3.5 0 1 1 8.5 8 3.5 3.5 0 0 1 15.5 8Z', 'M4.5 20.5C4.5 16.4 7.4 14.2 12 14.2S19.5 16.4 19.5 20.5'],
  [{ d: 'M15.8 8A3.8 3.8 0 1 1 8.2 8 3.8 3.8 0 0 1 15.8 8Z' }, { d: 'M4 20C4 16.1 7.2 13.5 12 13.5S20 16.1 20 20C20 20.6 19.6 21 19 21H5C4.4 21 4 20.6 4 20Z' }],
);
/** Réglages (curseurs). */
export const GearSix = ashIcon('GearSix', [
  'M4 7H11', 'M17 7H20', 'M4 17H7', 'M13 17H20',
  'M16 7A2 2 0 1 1 12 7 2 2 0 0 1 16 7Z', 'M12 17A2 2 0 1 1 8 17 2 2 0 0 1 12 17Z',
]);

// Interface.
export const Cards = ashIcon('Cards', [
  'M8 6.5V6C8 3.8 8.8 3 11 3H18C20.2 3 21 3.8 21 6V13C21 15.2 20.2 16 18 16H17.5',
  'M8 8H11C15.1 8 16 8.9 16 13V16C16 20.1 15.1 21 11 21H8C3.9 21 3 20.1 3 16V13C3 8.9 3.9 8 8 8Z',
]);
export const Plus = ashIcon('Plus', ['M12 5.5V18.5', 'M5.5 12H18.5']);
export const Minus = ashIcon('Minus', ['M5.5 12H18.5']);
export const X = ashIcon('X', ['M7 7 17 17', 'M17 7 7 17']);
export const Check = ashIcon('Check', ['M5.5 12.5 10 17 18.5 7.5']);
export const CheckCircle = ashIcon('CheckCircle', [CIRCLE, 'M8.2 12.3 10.8 14.9 15.8 9.4']);
export const XCircle = ashIcon('XCircle', [CIRCLE, 'M9.3 9.3 14.7 14.7', 'M14.7 9.3 9.3 14.7']);
export const Fire = ashIcon('Fire', [FLAME], [{ d: FLAME }]);
export const Sparkles = ashIcon('Sparkles', [
  'M11 4C11.7 8.4 13.6 10.3 18 11 13.6 11.7 11.7 13.6 11 18 10.3 13.6 8.4 11.7 4 11 8.4 10.3 10.3 8.4 11 4Z',
  'M19 2.5V6.5', 'M17 4.5H21',
]);
export const FileText = ashIcon('FileText', [
  'M10 3H14C18.1 3 19 3.9 19 8V16C19 20.1 18.1 21 14 21H10C5.9 21 5 20.1 5 16V8C5 3.9 5.9 3 10 3Z',
  'M9 9H15', 'M9 13H15', 'M9 17H12',
]);
export const CloudUpload = ashIcon('CloudUpload', ['M12 15V4', 'M7.5 8.5 12 4 16.5 8.5', 'M4 14V16C4 19.4 4.6 20 8 20H16C19.4 20 20 19.4 20 16V14']);
export const Bell = ashIcon('Bell', ['M6 16.5V11A6 6 0 0 1 18 11V16.5L19.5 18.5H4.5Z', 'M10 21H14']);
export const Search = ashIcon('Search', ['M17.5 11A6.5 6.5 0 1 1 4.5 11 6.5 6.5 0 0 1 17.5 11Z', 'M16 16 20 20']);
export const Calendar = ashIcon('Calendar', [
  'M9 5H15C19.51 5 20.5 5.99 20.5 10.5V15C20.5 19.51 19.51 20.5 15 20.5H9C4.49 20.5 3.5 19.51 3.5 15V10.5C3.5 5.99 4.49 5 9 5Z',
  'M3.5 10H20.5', 'M8 3V6.5', 'M16 3V6.5',
]);
export const Timer = ashIcon('Timer', ['M20 13A8 8 0 1 1 4 13 8 8 0 0 1 20 13Z', 'M12 9V13L14.5 15', 'M10 2.5H14']);
export const CaretRight = ashIcon('CaretRight', ['M5 12H19', 'M13 6 19 12 13 18']);
export const CaretLeft = ashIcon('CaretLeft', ['M19 12H5', 'M11 6 5 12 11 18']);
export const Play = ashIcon('Play', [PLAY], [{ d: PLAY }]);
export const Heart = ashIcon('Heart', [HEART], [{ d: HEART }]);
export const Chat = ashIcon('Chat', ['M4 12C4 7.4 7 5 12 5S20 7.4 20 12 17 19 12 19C10.9 19 9.9 18.9 9 18.6L5 20 5.9 16.6C4.7 15.4 4 13.8 4 12Z']);
export const Lock = ashIcon('Lock', [
  'M9 10H15C18.69 10 19.5 10.81 19.5 14.5V16.5C19.5 20.19 18.69 21 15 21H9C5.31 21 4.5 20.19 4.5 16.5V14.5C4.5 10.81 5.31 10 9 10Z',
  'M8 10V8A4 4 0 0 1 16 8V10',
]);
export const Camera = ashIcon('Camera', [
  'M8 6H16C20.1 6 21 6.9 21 11V15C21 19.1 20.1 20 16 20H8C3.9 20 3 19.1 3 15V11C3 6.9 3.9 6 8 6Z',
  'M15.2 13A3.2 3.2 0 1 1 8.8 13 3.2 3.2 0 0 1 15.2 13Z',
  'M9 6 10 4H14L15 6',
]);
export const Trash = ashIcon('Trash', [
  'M4.5 6.5H19.5',
  'M9.5 6.5V4.8C9.5 4 9.9 3.6 10.7 3.6H13.3C14.1 3.6 14.5 4 14.5 4.8V6.5',
  'M6.5 6.5 7.2 17.4C7.4 20 8 20.5 10.4 20.5H13.6C16 20.5 16.6 20 16.8 17.4L17.5 6.5',
  'M10.2 10.5V16.5', 'M13.8 10.5V16.5',
]);
export const PencilSimple = ashIcon('PencilSimple', [
  'M14.5 5.5 18.5 9.5',
  'M4.5 19.5 5.3 15.6 15.6 5.3C16.5 4.4 17.6 4.4 18.5 5.3L18.7 5.5C19.6 6.4 19.6 7.5 18.7 8.4L8.4 18.7 4.5 19.5Z',
]);
export const Trophy = ashIcon('Trophy', [
  'M7.5 4H16.5V9.5C16.5 12.3 14.5 14.2 12 14.2S7.5 12.3 7.5 9.5Z',
  'M7.5 6H5.6C4.6 6 4 6.6 4 7.6 4 9.6 5.5 11 7.6 11.2',
  'M16.5 6H18.4C19.4 6 20 6.6 20 7.6 20 9.6 18.5 11 16.4 11.2',
  'M12 14.2V17.5',
  'M8.5 20.5H15.5C15.5 18.6 14.6 17.5 12 17.5S8.5 18.6 8.5 20.5Z',
]);
export const Target = ashIcon('Target', [
  'M20 12A8 8 0 1 1 4 12 8 8 0 0 1 20 12Z',
  'M15.5 12A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 15.5 12Z',
  'M12.6 12A0.6 0.6 0 1 1 11.4 12 0.6 0.6 0 0 1 12.6 12Z',
]);

// Matières (pictogrammes du formulaire de nouveau cours).
export const Book = ashIcon('Book', BOOK);
export const BookOpen = Book;
export const Calculator = ashIcon('Calculator', [
  'M10 3H14C18.1 3 19 3.9 19 8V16C19 20.1 18.1 21 14 21H10C5.9 21 5 20.1 5 16V8C5 3.9 5.9 3 10 3Z',
  'M8.5 7.5H15.5', 'M9 12H9.01', 'M12 12H12.01', 'M15 12H15.01', 'M9 16H9.01', 'M12 16H12.01', 'M15 16H15.01',
]);
/** Éclair (physique, électricité) : dessiné pour Zya sur la grille ASH, trait de 2 arrondi. */
const BOLT = 'M13.5 3 5.5 13.5H11.5L10.5 21 18.5 10.5H12.5Z';
export const Lightning = ashIcon('Lightning', [BOLT], [{ d: BOLT }]);
export const Atom = ashIcon('Atom', [
  'M13.2 12A1.2 1.2 0 1 1 10.8 12 1.2 1.2 0 0 1 13.2 12Z',
  'M12 3.5C14.5 3.5 16 7.3 16 12S14.5 20.5 12 20.5 8 16.7 8 12 9.5 3.5 12 3.5Z',
  'M3.5 12C3.5 9.5 7.3 8 12 8S20.5 9.5 20.5 12 16.7 16 12 16 3.5 14.5 3.5 12Z',
]);
export const Laptop = ashIcon('Laptop', ['M8 5H16C18.6 5 19 5.4 19 8V14H5V8C5 5.4 5.4 5 8 5Z', 'M3 14H21V15.5C21 17.6 20.4 18.5 18 18.5H6C3.6 18.5 3 17.6 3 15.5Z']);
export const Flask = ashIcon('Flask', ['M9.5 3.5H14.5', 'M10.5 3.5V9L5.6 17C4.6 18.7 5.4 20.5 7.6 20.5H16.4C18.6 20.5 19.4 18.7 18.4 17L13.5 9V3.5', 'M7.4 15H16.6']);
export const Globe = ashIcon('Globe', [
  'M20.5 12A8.5 8.5 0 1 1 3.5 12 8.5 8.5 0 0 1 20.5 12Z',
  'M12 3.5C14.3 5.8 15.2 8.8 15.2 12S14.3 18.2 12 20.5C9.7 18.2 8.8 15.2 8.8 12S9.7 5.8 12 3.5Z',
  'M3.5 12H20.5',
]);
export const Brain = ashIcon('Brain', [
  'M11.5 4.5C9.8 3.7 7.6 4.6 7.3 6.6 5.4 6.9 4.3 8.9 5.2 10.6 3.8 11.7 3.9 14 5.4 14.9 5 17 6.7 19 8.9 18.7 9.6 20.2 11.5 20.4 11.5 18.8Z',
  'M12.5 4.5C14.2 3.7 16.4 4.6 16.7 6.6 18.6 6.9 19.7 8.9 18.8 10.6 20.2 11.7 20.1 14 18.6 14.9 19 17 17.3 19 15.1 18.7 14.4 20.2 12.5 20.4 12.5 18.8Z',
]);
export const Palette = ashIcon('Palette', [
  'M12 3.5C7.3 3.5 3.5 7.1 3.5 11.8 3.5 16.5 7.2 20.5 11.6 20.5 13 20.5 13.6 19.6 13.2 18.5 12.7 17.2 13.6 16 15 16H16.8C19 16 20.5 14.5 20.5 12.2 20.5 7.2 16.7 3.5 12 3.5Z',
  'M8 11.5H8.01', 'M10.5 7.5H10.51', 'M15 8H15.01',
]);
/** Médecine (croix). */
export const Stethoscope = ashIcon('Stethoscope', ['M10 4H14V10H20V14H14V20H10V14H4V10H10Z']);
/** Droit (balance). */
export const Gavel = ashIcon('Gavel', [
  'M12 4V20', 'M8 20H16', 'M5 7H19',
  'M5 7 2.8 13C3.6 14.7 6.4 14.7 7.2 13L5 7',
  'M19 7 16.8 13C17.6 14.7 20.4 14.7 21.2 13L19 7',
]);
/** Langues (bulle avec un A). */
export const Language = ashIcon('Language', [
  'M8 3.5H16C19.6 3.5 20.5 4.4 20.5 8V12C20.5 15.6 19.6 16.5 16 16.5H11L7 20V16.5C4.4 16.3 3.5 15.4 3.5 12V8C3.5 4.4 4.4 3.5 8 3.5Z',
  'M9.5 13 12 7 14.5 13', 'M10.4 11H13.6',
]);
export const Dna = ashIcon('Dna', ['M8 3.5C8 9 16 9 16 12S8 15 8 20.5', 'M16 3.5C16 9 8 9 8 12S16 15 16 20.5', 'M9.5 6.5H14.5', 'M9.5 17.5H14.5']);

/** Empreinte : pas encore dessinée par ASH, tracée au même trait. */
export const Fingerprint = ashIcon('Fingerprint', [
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

/** Noms repris par les composants suiss/ui copiés dans le projet. */
export const CaretLeftIcon = CaretLeft;
export const CheckIcon = Check;
export const ExclamationMarkIcon = ExclamationMark;
export const MinusIcon = Minus;
export const XIcon = X;
