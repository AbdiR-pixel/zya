import { t } from '@/i18n';

/** Messages de Better Auth → phrases claires, sans détail technique. */
export function authMessage(code: string | undefined, status: number | undefined): string {
  if (status === 429) return t('Trop d’essais. Attends une minute avant de réessayer.');
  switch (code) {
    case 'INVALID_EMAIL_OR_PASSWORD':
      return t('E-mail ou mot de passe incorrect.');
    case 'USER_ALREADY_EXISTS':
    case 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL':
      return t('Un compte existe déjà avec cet e-mail. Connecte-toi.');
    case 'PASSWORD_TOO_SHORT':
      return t('Le mot de passe doit faire au moins 8 caractères.');
    default:
      return t('La connexion a échoué. Vérifie ta connexion Internet puis réessaie.');
  }
}
