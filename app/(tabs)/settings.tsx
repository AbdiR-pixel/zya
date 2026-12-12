import React, { useState } from 'react';
import { t } from '@/i18n';
import { Linking, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, PressableScale, Screen, SectionHeader, Surface, Txt, confirmDestructive, useToast, Segmented } from '@/components/kit';
import { Switch } from '@/components/ui/switch';
import { LEGAL_LINKS } from '@/constants/links';
import { radius, spacing } from '@/constants/spacing';
import { wipeDatabase } from '@/db/database';
import { exportBackup } from '@/features/progress/export.service';
import { disableDailyReminder, enableDailyReminder } from '@/features/settings/notifications.service';
import { useSettings, type LanguageSetting, type ThemeMode } from '@/features/settings/settings.store';
import { Bloub } from '@/components/brand/Bloub';
import { CaretRight } from '@/components/icons';
import { useAccount } from '@/features/account/useAccount';
import { useTheme } from '@/theme';

const LANGUAGES: { value: LanguageSetting; label: string }[] = [
  { value: 'system', label: 'Système' },
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'English' },
];

const MODES: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: 'Système' },
  { value: 'light', label: 'Clair' },
  { value: 'dark', label: 'Sombre' },
];

/** Réglages (§58) : peu d'options, toutes compréhensibles sans explication. */
export default function SettingsScreen() {
  const { colors } = useTheme();
  const { settings, update } = useSettings();
  const toast = useToast();
  const router = useRouter();
  const [exporting, setExporting] = useState(false);
  const account = useAccount();

  const handleExport = async () => {
    setExporting(true);
    const result = await exportBackup();
    setExporting(false);
    toast.show(
      result.ok ? 'Sauvegarde créée : revision-backup.json' : result.message,
      result.ok ? 'success' : 'error',
    );
  };

  const handleReminder = async (next: boolean) => {
    if (!next) {
      update('notifications', false);
      await disableDailyReminder();
      return;
    }
    const granted = await enableDailyReminder();
    update('notifications', granted);
    if (!granted) toast.show('Autorise les notifications dans les réglages du téléphone pour recevoir le rappel.', 'error');
  };

  const handleWipe = () => {
    confirmDestructive({
      title: 'Supprimer toutes tes données ?',
      message: 'Matières, cartes, historique et progression seront supprimés de cet appareil. Cette action est définitive.',
      confirmLabel: 'Supprimer',
      onConfirm: async () => {
        await wipeDatabase();
        toast.show('Toutes tes données ont été supprimées.', 'success');
        router.replace('/');
      },
    });
  };

  const row = (label: string, description: string, value: boolean, onChange: (next: boolean) => void) => (
    <View style={styles.row}>
      <View style={styles.rowText}>
        <Txt variant="body">{label}</Txt>
        <Txt variant="caption" tone="muted">
          {description}
        </Txt>
      </View>
      <Switch checked={value} onCheckedChange={onChange} accessibilityLabel={label} />
    </View>
  );

  return (
    <Screen title="Réglages" onBack={() => router.navigate('/')}>
      {account.enabled ? (
        <View style={styles.block}>
          <SectionHeader title="Compte" />
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel={t('Ouvrir le compte')}
            onPress={() => router.push('/account')}
            scaleTo={0.98}
          >
            <Surface style={styles.accountRow}>
              <Bloub size={48} blinking={false} />
              <View style={styles.rowText}>
                <Txt variant="body">{account.signedIn ? 'Mon compte' : 'Se connecter'}</Txt>
                <Txt variant="caption" tone="muted" raw={account.signedIn}>
                  {account.signedIn ? (account.email ?? '') : t('IA pour tes cartes et sauvegarde de tes cours')}
                </Txt>
              </View>
              <CaretRight size={20} color={colors.inkMuted} />
            </Surface>
          </PressableScale>
        </View>
      ) : null}

      <View style={styles.block}>
        <SectionHeader title="Apparence" />
        <Segmented options={MODES} value={settings.themeMode} onChange={(value) => update('themeMode', value)} />
      </View>

      <View style={styles.block}>
        <SectionHeader title="Langue" />
        <Segmented options={LANGUAGES} value={settings.language} onChange={(value) => update('language', value)} />
      </View>

      <View style={styles.block}>
        <SectionHeader title="Sensations" />
        <Surface style={styles.rows}>
          {row('Animations', 'Transitions et retournements de cartes', settings.animations, (v) => update('animations', v))}
          {row('Haptique', 'Vibration légère à l’appui', settings.haptics, (v) => update('haptics', v))}
          {row('Sons', 'Désactivés par défaut', settings.sounds, (v) => update('sounds', v))}
          {row('Rappel quotidien', 'Une notification locale à 18 h', settings.notifications, (v) => void handleReminder(v))}
        </Surface>
      </View>

      <View style={styles.block}>
        <SectionHeader title="Données" />
        <Surface style={styles.rows}>
          <Txt variant="caption" tone="muted">
            {account.signedIn
              ? 'Tes cours vivent sur ce téléphone. Seuls les textes que tu donnes à l’IA et tes sauvegardes passent par le serveur.'
              : 'Tes cours restent sur ce téléphone. Rien n’est envoyé sur Internet.'}
          </Txt>
          <Button label="Exporter mes données" variant="secondary" loading={exporting} onPress={handleExport} />
          <Button label="Supprimer toutes mes données" variant="danger" onPress={handleWipe} />
        </Surface>
      </View>

      <View style={styles.block}>
        <SectionHeader title="Informations légales" />
        <Surface style={styles.rows}>
          {LEGAL_LINKS.map((link) => (
            <Button
              key={link.url}
              label={link.label}
              variant="secondary"
              accessibilityHint="Ouvre la page dans le navigateur"
              onPress={() => void Linking.openURL(link.url)}
            />
          ))}
        </Surface>
      </View>

      <View style={styles.block}>
        <SectionHeader title="À propos" />
        <Surface style={styles.rows}>
          <Txt variant="bodySm" tone="muted">
            ASH — version 1.0
          </Txt>
          <Txt variant="caption" tone="faint">
            Fonctionne hors ligne. Le compte est facultatif et ne sert qu’à l’IA et à la sauvegarde.
          </Txt>
          <Txt variant="caption" tone="faint">
            Composants suiss/ui (licence MIT), polices Outfit, Inter et Caveat (licence OFL). Icônes : UIcons de Flaticon (www.flaticon.com).
          </Txt>
        </Surface>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.sm },
  segment: { flexDirection: 'row', gap: spacing.xxs, padding: spacing.xxs },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    borderRadius: radius.md,
  },
  rows: { gap: spacing.sm },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 44 },
  rowText: { flex: 1, gap: 2 },
});
