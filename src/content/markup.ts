/**
 * Helpers d'écriture des cours. Même sortie que la page Zya d'origine,
 * lue ensuite par `src/features/content/rich.ts`.
 */

/** Fraction : fr("V", "R") → V sur R. */
export const fr = (a: string, b: string): string => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;

/** Racine carrée : sq("n") → √n. */
export const sq = (a: string): string => `√<span class="sq">${a}</span>`;
