import { EN } from './en';

/**
 * Traduction de l'interface, sans bibliothèque.
 *
 * La clé est le texte français lui-même : le code reste lisible, et une clé sans
 * traduction s'affiche simplement en français. `{0}`, `{1}`… sont remplacés par les valeurs.
 * Le contenu des cours (cartes, questions générées) n'est jamais traduit.
 */
export type Language = 'fr' | 'en';
export type LanguageSetting = 'system' | Language;

let current: Language = 'fr';

/** Langue du téléphone : français si elle commence par « fr », anglais sinon. */
export function deviceLanguage(): Language {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale ?? 'fr';
    return locale.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  } catch {
    return 'fr';
  }
}

export function resolveLanguage(setting: LanguageSetting): Language {
  return setting === 'system' ? deviceLanguage() : setting;
}

/** Appelé par la racine de l'app ; l'arbre est remonté à chaque changement de langue. */
export function setLanguage(language: Language): void {
  current = language;
}

export function getLanguage(): Language {
  return current;
}

/** Locale des dates et des nombres. */
export function locale(): string {
  return current === 'en' ? 'en-GB' : 'fr-FR';
}

/** Traduction anglaise ; les espaces autour du texte sont gardés (« Série de 2 jours · »). */
function english(french: string): string {
  const exact = EN[french];
  if (exact !== undefined) return exact;
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(french);
  const core = match?.[2] ? EN[match[2]] : undefined;
  return core !== undefined ? `${match?.[1] ?? ''}${core}${match?.[3] ?? ''}` : french;
}

export function t(french: string, ...values: (string | number | undefined)[]): string {
  const text = current === 'en' ? english(french) : french;
  if (values.length === 0) return text;
  return text.replace(/\{(\d+)\}/g, (match, index: string) => {
    const value = values[Number(index)];
    return value === undefined ? match : String(value);
  });
}

/** Singulier ou pluriel selon `count`, dans la langue courante. */
export function tp(count: number, singular: string, plural: string, ...values: (string | number)[]): string {
  return t(Math.abs(count) >= 2 ? plural : singular, count, ...values);
}

/** Traduit un texte en gardant ses espaces autour : « 5 / 5 cartes » arrive en morceaux. */
export function tChunk(text: string): string {
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  if (!match || !match[2]) return text;
  return `${match[1]}${t(match[2])}${match[3]}`;
}

/** Enfants d'un texte : chaque chaîne est traduite, le reste passe tel quel. */
export function tChildren<T>(children: T): T {
  if (typeof children === 'string') return tChunk(children) as T;
  if (Array.isArray(children)) return children.map((child) => (typeof child === 'string' ? tChunk(child) : child)) as T;
  return children;
}
