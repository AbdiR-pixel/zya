import { dark, light, type ThemeColors } from '@/components/ui/tokens';

/**
 * Rôles de couleur utilisés par les écrans, dérivés de `components/ui/tokens.ts`.
 * Toile sel & basalte, lagon pour l'action, humeurs pour le sens (docs/design/direction.md).
 * Les versions `strong` sont celles qui passent en texte (4,5:1 au moins).
 */
export type MoodColor = 'sun' | 'moss' | 'coral' | 'brick' | 'lilac' | 'sky' | 'berry' | 'lagoon';
export type MoodSwatch = { fill: string; soft: string; strong: string };
export type ThemePalette = ReturnType<typeof paletteFrom>;
export type TintName = keyof ThemePalette['tints'];

function paletteFrom(tokens: ThemeColors) {
  const mood: Record<MoodColor, MoodSwatch> = {
    sun: { fill: tokens.sun, soft: tokens.sunSoft, strong: tokens.sunStrong },
    moss: { fill: tokens.moss, soft: tokens.mossSoft, strong: tokens.mossStrong },
    coral: { fill: tokens.coral, soft: tokens.coralSoft, strong: tokens.coralStrong },
    brick: { fill: tokens.brick, soft: tokens.brickSoft, strong: tokens.brickStrong },
    lilac: { fill: tokens.lilac, soft: tokens.lilacSoft, strong: tokens.lilacStrong },
    sky: { fill: tokens.sky, soft: tokens.skySoft, strong: tokens.skyStrong },
    berry: { fill: tokens.berry, soft: tokens.berrySoft, strong: tokens.berryStrong },
    lagoon: { fill: tokens.primary, soft: tokens.accent, strong: tokens.primaryStrong },
  };
  return {
    canvas: tokens.background,
    surface: tokens.card,
    raised: tokens.raised,
    surfaceMuted: tokens.secondary,
    ink: tokens.foreground,
    inkSecondary: tokens.foreground,
    inkMuted: tokens.mutedForeground,
    inkFaint: tokens.mutedForeground,
    inkDim: tokens.inkDim,
    hairline: tokens.border,
    hairlineStrong: tokens.borderStrong,
    primary: tokens.primary,
    primaryPressed: tokens.primaryPressed,
    primarySoft: tokens.accent,
    primaryStrong: tokens.primaryStrong,
    onPrimary: tokens.primaryForeground,
    focus: tokens.ring,
    success: tokens.success,
    warning: tokens.warning,
    danger: tokens.danger,
    successSoft: tokens.successSoft,
    warningSoft: tokens.warningSoft,
    dangerSoft: tokens.dangerSoft,
    successStrong: tokens.successStrong,
    warningStrong: tokens.warningStrong,
    dangerStrong: tokens.dangerStrong,
    onSuccess: tokens.onSuccess,
    onDanger: tokens.onDanger,
    mood,
    bloub: { body: tokens.bloubBody, face: tokens.bloubFace },
    glass: tokens.glass,
    glassEdge: tokens.glassEdge,
    scrim: tokens.scrim,
    shadow: tokens.shadow,
    overlay: tokens.scrim,
    launchTop: tokens.launchTop,
    heroButton: tokens.heroButton,
    onHeroButton: tokens.onHeroButton,
    aurora: [tokens.aurora1, tokens.aurora2, tokens.aurora3, tokens.aurora4] as const,
    auroraOpacity: tokens.auroraOpacity,
    /** Teintes des matières : chaque matière prend une humeur. */
    tints: {
      blue: { strong: tokens.tintBlue, soft: tokens.tintBlueSoft, fill: tokens.sky },
      violet: { strong: tokens.tintViolet, soft: tokens.tintVioletSoft, fill: tokens.lilac },
      amber: { strong: tokens.tintAmber, soft: tokens.tintAmberSoft, fill: tokens.sun },
      teal: { strong: tokens.tintTeal, soft: tokens.tintTealSoft, fill: tokens.primary },
      rose: { strong: tokens.tintRose, soft: tokens.tintRoseSoft, fill: tokens.berry },
      green: { strong: tokens.tintGreen, soft: tokens.tintGreenSoft, fill: tokens.moss },
    },
    /** Paliers de la carte de chaleur, du vide au plus actif. */
    heat: [tokens.secondary, tokens.heat1, tokens.heat2, tokens.primary],
  };
}

export const lightPalette = paletteFrom(light);
export const darkPalette = paletteFrom(dark);
