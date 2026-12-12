export type ValidationResult = { ok: true; value: string } | { ok: false; message: string };

export const SUBJECT_NAME_MAX = 40;
export const CARD_TEXT_MAX = 500;

/** §8.2 : non vide, espaces normalisés, raisonnablement court. */
export function validateSubjectName(raw: string): ValidationResult {
  const value = raw.trim().replace(/\s+/g, ' ');
  if (value.length === 0) return { ok: false, message: 'Donne un nom à ta matière.' };
  if (value.length > SUBJECT_NAME_MAX) {
    return { ok: false, message: t('Le nom doit tenir en {0} caractères.', SUBJECT_NAME_MAX) };
  }
  return { ok: true, value };
}

export function validateQuestion(raw: string): ValidationResult {
  const value = raw.trim();
  if (value.length === 0) return { ok: false, message: 'Écris la question.' };
  if (value.length > CARD_TEXT_MAX) return { ok: false, message: 'La question est trop longue.' };
  return { ok: true, value };
}

export function validateAnswer(raw: string): ValidationResult {
  const value = raw.trim();
  if (value.length === 0) return { ok: false, message: 'Écris la réponse.' };
  if (value.length > CARD_TEXT_MAX) return { ok: false, message: 'La réponse est trop longue.' };
  return { ok: true, value };
}

export const MCQ_CHOICES = 4;

/** QCM : exactement 4 propositions non vides et distinctes, une seule bonne réponse (§53). */
export function validateChoices(choices: string[], correctIndex: number): ValidationResult {
  if (choices.length !== MCQ_CHOICES) {
    return { ok: false, message: 'Un QCM a exactement quatre propositions.' };
  }
  const cleaned = choices.map((c) => c.trim());
  if (cleaned.some((c) => c.length === 0)) {
    return { ok: false, message: 'Complète les quatre propositions.' };
  }
  const unique = new Set(cleaned.map((c) => c.toLowerCase()));
  if (unique.size !== cleaned.length) {
    return { ok: false, message: 'Deux propositions sont identiques.' };
  }
  const answer = Number.isInteger(correctIndex) ? cleaned[correctIndex] : undefined;
  if (!answer) return { ok: false, message: 'Indique la bonne réponse.' };
  return { ok: true, value: answer };
}import { t } from '@/i18n';

