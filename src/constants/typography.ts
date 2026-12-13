import { TextStyle } from 'react-native';

/**
 * Bricolage Grotesque pour les titres, Figtree pour le texte (les notes « à la main » sont en Bricolage)
 * (licence SIL OFL). Approche Apple : l'interlettrage dépend de la taille (serré en grand,
 * légèrement ouvert en petit) et l'interlignage diminue quand la taille augmente.
 */
export const fontFamilies = {
  display: 'BricolageGrotesque_800ExtraBold',
  heading: 'BricolageGrotesque_700Bold',
  headingMedium: 'BricolageGrotesque_600SemiBold',
  // Notes « à la main » (repères de découverte) : Bricolage, la marque n'a que deux familles.
  hand: 'BricolageGrotesque_700Bold',
  body: 'Figtree_400Regular',
  bodyMedium: 'Figtree_500Medium',
  bodyStrong: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_700Bold',
  bodyBlack: 'Figtree_800ExtraBold',
} as const;

const track = (size: number, em: number) => size * em;

export const typography = {
  /** Grands titres d'écran d'accueil et de lancement. */
  display: { fontFamily: fontFamilies.display, fontSize: 40, lineHeight: 42, letterSpacing: track(40, -0.025) },
  /** Titre d'écran : Bricolage 800/32, interligne 1,06. */
  largeTitle: { fontFamily: fontFamilies.display, fontSize: 32, lineHeight: 34, letterSpacing: -0.6 },
  /** Nom de cours sur la pile de l'accueil. */
  deckTitle: { fontFamily: fontFamilies.display, fontSize: 24, lineHeight: 27, letterSpacing: -0.6 },
  /** Salutation de l'accueil. */
  greeting: { fontFamily: fontFamilies.display, fontSize: 20, lineHeight: 24, letterSpacing: -0.4 },
  /** Valeur d'une puce de statistique. */
  statValue: { fontFamily: fontFamilies.display, fontSize: 22, lineHeight: 26, letterSpacing: -0.6 },
  /** Titre de section : Figtree 800/17. */
  section: { fontFamily: fontFamilies.bodyBlack, fontSize: 17, lineHeight: 22 },
  /** Noms (matières, cours) et libellés forts. */
  name: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  /** Question du quiz éclair : Bricolage 700/22, interligne 1,15. */
  question: { fontFamily: fontFamilies.heading, fontSize: 22, lineHeight: 25, letterSpacing: -0.3 },
  /** Ligne de réponse et puce : Figtree 600/15. */
  option: { fontFamily: fontFamilies.bodyStrong, fontSize: 15, lineHeight: 20 },
  /** Libellé de puce de filtre : Figtree 700/14. */
  chip: { fontFamily: fontFamilies.bodyBold, fontSize: 14, lineHeight: 18 },
  /** Méta forte d'une tuile (« 6 à revoir ») : Figtree 700/12. */
  meta: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16 },
  /** Petit texte fort : badges, méta. */
  badge: { fontFamily: fontFamilies.bodyBlack, fontSize: 11, lineHeight: 14 },
  sectionTitle: { fontFamily: fontFamilies.heading, fontSize: 22, lineHeight: 28, letterSpacing: track(22, -0.012) },
  cardTitle: { fontFamily: fontFamilies.headingMedium, fontSize: 18, lineHeight: 24, letterSpacing: track(18, -0.006) },
  /** Question d'une carte en session. */
  study: { fontFamily: fontFamilies.heading, fontSize: 24, lineHeight: 31, letterSpacing: track(24, -0.012) },
  /** Notes manuscrites. */
  hand: { fontFamily: fontFamilies.hand, fontSize: 22, lineHeight: 26 },
  body: { fontFamily: fontFamilies.body, fontSize: 16, lineHeight: 24 },
  /** Corps d'une carte du fil : un peu plus grand, lu d'un coup d'œil. */
  bodyLarge: { fontFamily: fontFamilies.body, fontSize: 17, lineHeight: 26 },
  bodyStrong: { fontFamily: fontFamilies.bodyStrong, fontSize: 16, lineHeight: 24 },
  bodySm: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 22, letterSpacing: track(15, 0.003) },
  button: { fontFamily: fontFamilies.bodyBlack, fontSize: 16, lineHeight: 20 },
  caption: { fontFamily: fontFamilies.bodyMedium, fontSize: 13, lineHeight: 18, letterSpacing: track(13, 0.01) },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16, letterSpacing: track(12, 0.08), textTransform: 'uppercase' },
  /** Chiffres mis en avant (XP, série, score). */
  stat: { fontFamily: fontFamilies.display, fontSize: 28, lineHeight: 32, letterSpacing: track(28, -0.02) },
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;

/** Grossissement maximal du texte système : au-delà, la mise en page ne tient plus. */
export const MAX_FONT_SCALE = 1.6;
