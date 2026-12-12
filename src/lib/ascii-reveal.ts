export const ASCII_CHARSET = '.:/#01';

/** Au-delà, l'effet n'a plus d'intérêt et coûte trop : le texte s'affiche directement. */
export const ASCII_MAX_CELLS = 120;

/**
 * Fait apparaître `text` de gauche à droite depuis un jeu de symboles.
 * Pure et déterministe pour une graine donnée. Worklet : elle tourne aussi sur le fil UI.
 * Espaces et retours à la ligne ne sont jamais brouillés, pour garder la forme du texte.
 */
export function scramble(text: string, progress: number, seed: number, charset: string = ASCII_CHARSET): string {
  'worklet';
  if (progress >= 1 || text.length > ASCII_MAX_CELLS || charset.length === 0) return text;
  const resolved = Math.floor(Math.max(0, progress) * text.length);
  let output = '';
  for (let i = 0; i < text.length; i += 1) {
    const char = text.charAt(i);
    if (i < resolved || char === ' ' || char === '\n') {
      output += char;
    } else {
      // Hachage entier simple : pas de Math.random, pour rester reproductible.
      const hash = Math.abs(((i + 1) * 31 + seed * 17) ^ (seed >> 2));
      output += charset.charAt(hash % charset.length);
    }
  }
  return output;
}
