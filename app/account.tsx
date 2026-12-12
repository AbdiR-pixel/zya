import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bloub } from '@/components/brand/Bloub';
import { Button, Input, ProgressBar, Screen, SectionHeader, Segmented, Surface, Txt, confirmDestructive, useToast } from '@/components/kit';
import { spacing } from '@/constants/spacing';
import { forgetMe } from '@/features/account/api';
import { authClient } from '@/features/account/auth-client';
import { downloadAndRestore, uploadBackup } from '@/features/account/backup.service';
import { useAccount } from '@/features/account/useAccount';
import { t } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

type Mode = 'signIn' | 'signUp';

const GOOGLE_ENABLED = process.env.EXPO_PUBLIC_GOOGLE_SIGN_IN === '1';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Messages de Better Auth → phrases claires, sans détail technique. */
function authMessage(code: string | undefined, status: number | undefined): string {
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

/** Formulaire de connexion / inscription. Chaque champ garde sa saisie localement. */
function SignInForm() {
  const toast = useToast();
  const [mode, setMode] = useState<Mode>('signIn');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL.test(cleanEmail)) return setError(t('Entre une adresse e-mail valide.'));
    if (password.length < 8) return setError(t('Le mot de passe doit faire au moins 8 caractères.'));
    if (mode === 'signUp' && !name.trim()) return setError(t('Écris ton prénom.'));
    setError(undefined);
    setBusy(true);
    const result =
      mode === 'signUp'
        ? await authClient.signUp.email({ email: cleanEmail, password, name: name.trim() })
        : await authClient.signIn.email({ email: cleanEmail, password });
    setBusy(false);
    if (result.error) {
      setError(authMessage(result.error.code, result.error.status));
      haptics.warning();
      return;
    }
    haptics.success();
    setPassword('');
    toast.show(mode === 'signUp' ? 'Compte créé. Bienvenue !' : 'Te revoilà !', 'success');
  };

  const google = async () => {
    setError(undefined);
    const result = await authClient.signIn.social({ provider: 'google', callbackURL: '/account' });
    if (result.error) setError(authMessage(result.error.code, result.error.status));
  };

  return (
    <View style={styles.block}>
      <Segmented
        options={[
          { value: 'signIn', label: 'Se connecter' },
          { value: 'signUp', label: 'Créer un compte' },
        ]}
        value={mode}
        onChange={(next) => {
          setMode(next);
          setError(undefined);
        }}
      />
      <Surface style={styles.block}>
        {mode === 'signUp' ? (
          <Input label="Prénom" value={name} onChangeText={setName} autoComplete="given-name" textContentType="givenName" maxLength={40} />
        ) : null}
        <Input
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <Input
          label="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete={mode === 'signUp' ? 'new-password' : 'current-password'}
          textContentType={mode === 'signUp' ? 'newPassword' : 'password'}
          hint={mode === 'signUp' ? '8 caractères au moins' : undefined}
          error={error}
          onSubmitEditing={() => void submit()}
        />
        <Button label={mode === 'signUp' ? 'Créer mon compte' : 'Me connecter'} onPress={() => void submit()} loading={busy} />
        {GOOGLE_ENABLED ? <Button label="Continuer avec Google" variant="secondary" onPress={() => void google()} /> : null}
      </Surface>
      <Txt variant="caption" tone="muted">
        Sans compte, l’app marche entièrement hors ligne. Le compte ajoute l’IA (cartes et explications) et la sauvegarde de tes cours.
      </Txt>
    </View>
  );
}

/** Compte connecté : IA du jour, sauvegarde, déconnexion et suppression du compte. */
function AccountPanel() {
  const { colors } = useTheme();
  const toast = useToast();
  const router = useRouter();
  const account = useAccount();
  const [busy, setBusy] = useState<'upload' | 'restore' | null>(null);
  const ai = account.me?.ai;

  const upload = async () => {
    setBusy('upload');
    const result = await uploadBackup();
    setBusy(null);
    toast.show(result.message, result.ok ? 'success' : 'error');
  };

  const restore = () =>
    confirmDestructive({
      title: 'Remplacer les données de ce téléphone ?',
      message: 'Les matières, cartes et la progression de ce téléphone seront remplacées par ta dernière sauvegarde.',
      confirmLabel: 'Restaurer',
      onConfirm: async () => {
        setBusy('restore');
        const result = await downloadAndRestore();
        setBusy(null);
        toast.show(result.message, result.ok ? 'success' : 'error');
        if (result.ok) router.replace('/');
      },
    });

  const signOut = async () => {
    await authClient.signOut();
    forgetMe();
    toast.show('Tu es déconnectée. Tes cours restent sur ce téléphone.', 'neutral');
  };

  const remove = () =>
    confirmDestructive({
      title: 'Supprimer ton compte ?',
      message: 'Ton compte, ta sauvegarde en ligne et ton historique IA seront effacés du serveur. Les cours de ce téléphone restent. Cette action est définitive.',
      confirmLabel: 'Supprimer mon compte',
      onConfirm: async () => {
        const result = await authClient.deleteUser();
        if (result.error) {
          toast.show(
            result.error.status === 401 || result.error.status === 403
              ? 'Reconnecte-toi, puis recommence la suppression.'
              : 'La suppression a échoué. Réessaie.',
            'error',
          );
          return;
        }
        forgetMe();
        await authClient.signOut().catch(() => undefined);
        toast.show('Ton compte a été supprimé.', 'success');
      },
    });

  return (
    <View style={styles.block}>
      <Surface style={styles.hello}>
        <Bloub size={72} mood="success" pokable />
        <View style={styles.helloText}>
          <Txt variant="cardTitle">{t('Bonjour {0}', account.me?.user.name ?? '')}</Txt>
          <Txt variant="caption" tone="muted" raw>
            {account.email ?? ''}
          </Txt>
        </View>
      </Surface>

      <SectionHeader title="IA" />
      <Surface style={styles.block}>
        {ai?.enabled ? (
          <>
            <Txt variant="body">{t('{0} / {1} générations aujourd’hui', ai.used, ai.limit)}</Txt>
            <ProgressBar value={ai.limit ? ai.used / ai.limit : 0} color={colors.primary} />
            <Txt variant="caption" tone="muted">
              Le compteur repart à zéro chaque jour. Un cours déjà envoyé ne compte pas deux fois.
            </Txt>
          </>
        ) : (
          <Txt variant="bodySm" tone="muted">
            {ai ? 'L’IA n’est pas activée sur ce serveur.' : 'Chargement…'}
          </Txt>
        )}
      </Surface>

      <SectionHeader title="Sauvegarde" />
      <Surface style={styles.block}>
        <Txt variant="caption" tone="muted">
          Une copie de tes cours et de ta progression, liée à ton compte, pour changer de téléphone sans rien perdre.
        </Txt>
        <Button label="Sauvegarder maintenant" onPress={() => void upload()} loading={busy === 'upload'} />
        <Button label="Restaurer sur ce téléphone" variant="secondary" onPress={restore} loading={busy === 'restore'} />
      </Surface>

      <Button label="Me déconnecter" variant="secondary" onPress={() => void signOut()} />
      <Button label="Supprimer mon compte" variant="danger" onPress={remove} />
    </View>
  );
}

export default function AccountScreen() {
  const router = useRouter();
  const account = useAccount();
  return (
    <Screen title="Compte" onBack={() => router.back()}>
      {!account.enabled ? (
        <Surface style={styles.block}>
          <Txt variant="body">Les comptes ne sont pas activés dans cette version de l’app.</Txt>
          <Txt variant="caption" tone="muted">
            Tout fonctionne hors ligne. Pour activer l’IA et la sauvegarde, l’app doit connaître l’adresse du serveur (EXPO_PUBLIC_API_URL).
          </Txt>
        </Surface>
      ) : account.pending ? (
        <Surface style={styles.hello}>
          <Bloub size={56} />
          <Txt variant="bodySm" tone="muted">
            Chargement…
          </Txt>
        </Surface>
      ) : account.signedIn ? (
        <AccountPanel />
      ) : (
        <SignInForm />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.sm },
  hello: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  helloText: { flex: 1, gap: 2 },
});
