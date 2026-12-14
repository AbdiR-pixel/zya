/**
 * Fiche détaillée d'une notion du fil : la page qui s'ouvre depuis une carte.
 *
 * Prose suivie, sans listes, style IEEE : définition, usage, applications réelles, exemple chiffré.
 * Même petit balisage que les cartes (<b>, <sub>, <sup>, <br>, fr(), sq(), entités).
 * Quand la carte a une formule, la page l'affiche sous la définition avec le numéro (1) :
 * le texte peut y renvoyer par « (1) ». La référence [1] est le chapitre du cours.
 */
export type DetailText = {
  /** Une phrase sous le titre, dans la couverture. */
  lead: string;
  definition: string;
  use: string;
  fields: string;
  example: string;
};

export type CardDetail = {
  fr: DetailText;
  /** Le titre anglais : le titre français est celui de la carte. */
  en: DetailText & { title: string };
};

/** Fiches d'un cours : id du chapitre → titre exact de la carte (`t`) → fiche. */
export type CourseDetails = Record<string, Record<string, CardDetail>>;
