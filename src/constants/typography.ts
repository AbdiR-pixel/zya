import { TextStyle } from 'react-native';

/**
 * Bricolage Grotesque pour les titres, Figtree pour le texte, Caveat pour les notes manuscrites
 * (licence SIL OFL). Approche Apple : l'interlettrage dépend de la taille (serré en grand,
 * légèrement ouvert en petit) et l'interlignage diminue quand la taille augmente.
 */
export const fontFamilies = {
  display: 'BricolageGrotesque_800ExtraBold',
  heading: 'BricolageGrotesque_700Bold',
  headingMedium: 'BricolageGrotesque_600SemiBold',
  hand: 'Caveat_500Medium',
  body: 'Figtree_400Regular',
  bodyMedium: 'Figtree_500Medium',
  bodyStrong: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_700Bold',
} as const;

const track = (size: number, em: number) => size * em;

export const typography = {
  /** Grands titres d'écran d'accueil et de lancement. */
  display: { fontFamily: fontFamilies.display, fontSize: 40, lineHeight: 42, letterSpacing: track(40, -0.025) },
  largeTitle: { fontFamily: fontFamilies.display, fontSize: 32, lineHeight: 36, letterSpacing: track(32, -0.02) },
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
  button: { fontFamily: fontFamilies.bodyBold, fontSize: 16, lineHeight: 20, letterSpacing: track(16, 0.005) },
  caption: { fontFamily: fontFamilies.bodyMedium, fontSize: 13, lineHeight: 18, letterSpacing: track(13, 0.01) },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16, letterSpacing: track(12, 0.06) },
  /** Chiffres mis en avant (XP, série, score). */
  stat: { fontFamily: fontFamilies.display, fontSize: 28, lineHeight: 32, letterSpacing: track(28, -0.02) },
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;

/** Grossissement maximal du texte système : au-delà, la mise en page ne tient plus. */
export const MAX_FONT_SCALE = 1.6;
