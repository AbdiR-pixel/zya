import { darkPalette, lightPalette, type ThemePalette } from '@/constants/colors';

function luminance(hex: string): number {
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

describe.each<[string, ThemePalette]>([
  ['clair', lightPalette],
  ['sombre', darkPalette],
])('contrastes du thème %s', (_, colors) => {
  it('texte des boutons de couleur : au moins 4,5:1', () => {
    expect(contrast(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.onSuccess, colors.successStrong)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.onDanger, colors.danger)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.warningStrong, colors.warningSoft)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.onHeroButton, colors.heroButton)).toBeGreaterThanOrEqual(4.5);
  });

  it('texte d’état sur carte et sur fond : au moins 4,5:1', () => {
    for (const background of [colors.surface, colors.canvas]) {
      expect(contrast(colors.successStrong, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colors.warningStrong, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colors.dangerStrong, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colors.primaryStrong, background)).toBeGreaterThanOrEqual(4.5);
      // Grand texte en retrait des titres en deux tons : 3:1 suffit.
      expect(contrast(colors.inkDim, background)).toBeGreaterThanOrEqual(3);
    }
  });

  it('texte discret sur fond et sur carte : au moins 4,5:1', () => {
    expect(contrast(colors.inkMuted, colors.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.inkMuted, colors.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('icônes de matière sur leur tuile : au moins 3:1', () => {
    for (const tint of Object.values(colors.tints)) {
      expect(contrast(tint.strong, tint.soft)).toBeGreaterThanOrEqual(3);
    }
  });
});
