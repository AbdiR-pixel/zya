import React, { useCallback, useState } from 'react';
import { t, tp } from '@/i18n';
import { ActivityIndicator, Linking, Pressable, StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { BottomSheet, HardShadow, Screen, Segmented, Txt, confirmDestructive, useToast } from '@/components/kit';
import { Switch } from '@/components/ui/switch';
import { Bloub } from '@/components/brand/Bloub';
import {
  Book,
  CaretRight,
  CloudUpload,
  Fire,
  FileText,
  Globe,
  Lightning,
  Music,
  Sparkles,
  Target,
  type Icon as AppIcon,
} from '@/components/icons';
import { LEGAL_LINKS } from '@/constants/links';
import type { MoodColor } from '@/constants/colors';
import { fontFamilies } from '@/constants/typography';
import { wipeDatabase } from '@/db/database';
import { authClient } from '@/features/account/auth-client';
import { forgetMe } from '@/features/account/api';
import { lastBackupAt, uploadBackup } from '@/features/account/backup.service';
import { useAccount } from '@/features/account/useAccount';
import { exportBackup } from '@/features/progress/export.service';
import { disableDailyReminder, enableDailyReminder } from '@/features/settings/notifications.service';
import { useSettings } from '@/features/settings/settings.store';
import { SESSION_SIZES } from '@/features/study/session-size';
import { useTheme } from '@/theme';

/** « il y a 2 min » : l'âge de la dernière sauvegarde, en mots. */
function ago(at: number, now: number): string {
  const minutes = Math.max(0, Math.round((now - at) / 60000));
  if (minutes < 1) return t('à l’instant');
  if (minutes < 60) return t('il y a {0} min', minutes);
  return tp(Math.round(minutes / 60), 'il y a {0} heure', 'il y a {0} heures');
}

/** Réglages (maquette ASH « Settings ») : profil, puis des groupes courts de lignes. */
export default function SettingsScreen() {
  const { colors } = useTheme();
  const { settings, update } = useSettings();
  const toast = useToast();
  const router = useRouter();
  const account = useAccount();
  const [exporting, setExporting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  // L'âge de la sauvegarde se relit à chaque retour sur l'onglet.
  useFocusEffect(useCallback(() => setNow(Date.now()), []));
  const lastSync = lastBackupAt();

  const name = account.me?.user.name?.trim() || account.email?.split('@')[0] || '';

  const handleExport = async () => {
    setExporting(true);
    const result = await exportBackup();
    setExporting(false);
    toast.show(result.ok ? 'Sauvegarde créée : revision-backup.json' : result.message, result.ok ? 'success' : 'error');
  };

  const handleSync = async () => {
    setSyncing(true);
    const result = await uploadBackup();
    setSyncing(false);
    setNow(Date.now());
    toast.show(result.message, result.ok ? 'success' : 'error');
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

  const handleSignOut = async () => {
    await authClient.signOut().catch(() => undefined);
    forgetMe();
    account.refresh();
    toast.show('Tu es déconnectée. Tes cours restent sur ce téléphone.', 'neutral');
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

  return (
    <Screen tabBar contentStyle={styles.content}>
      <Txt raw accessibilityRole="header" style={[styles.title, { color: colors.ink }]}>
        {t('Réglages')}
      </Txt>

      {account.enabled ? (
        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={account.signedIn ? t('Mon compte, {0}', name) : t('Se connecter')}
          onPress={() => router.push('/account')}
          offset={5}
          radius={22}
          color={colors.mood.lilac.fill}
          style={styles.profile}
        >
          {account.signedIn ? (
            <View style={[styles.avatar, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
              <Txt raw style={[styles.initial, { color: colors.ink }]}>
                {(name[0] ?? '?').toLocaleUpperCase()}
              </Txt>
            </View>
          ) : (
            <Bloub size={56} blinking={false} ink />
          )}
          <View style={styles.flex}>
            <Txt raw numberOfLines={1} style={[styles.name, { color: colors.ink }]}>
              {account.signedIn ? name : t('Se connecter')}
            </Txt>
            <Txt raw numberOfLines={1} style={[styles.email, { color: colors.ink }]}>
              {account.signedIn ? (account.email ?? '') : t('Sauvegarde tes cartes avec Google')}
            </Txt>
          </View>
          <CaretRight size={20} color={colors.ink} weight="bold" />
        </HardShadow>
      ) : null}

      {account.signedIn ? (
        <Group label="Compte">
          <Row
            icon={CloudUpload}
            mood="sky"
            label="Sauvegarde"
            value={syncing ? undefined : lastSync ? t('Synchronisé {0}', ago(lastSync, now)) : t('Sauvegarder maintenant')}
            busy={syncing}
            onPress={handleSync}
          />
        </Group>
      ) : null}

      <Group label="Révision">
        <Row icon={Target} mood="sun" label="Objectif du jour" value={t('{0} cartes', settings.sessionSize)} onPress={() => setGoalOpen(true)} />
        <Row icon={Fire} mood="coral" label="Rappel du soir" toggle={settings.notifications} onToggle={(v) => void handleReminder(v)} />
        <Row icon={Globe} mood="sky" label="Révision bilingue" toggle={settings.bilingual} onToggle={(v) => update('bilingual', v)} />
      </Group>

      <Group label="App">
        <Row icon={Sparkles} mood="lilac" label="Animations" toggle={settings.animations} onToggle={(v) => update('animations', v)} />
        <Row icon={Lightning} mood="moss" label="Vibrations" toggle={settings.haptics} onToggle={(v) => update('haptics', v)} />
        <Row icon={Music} mood="berry" label="Sons" toggle={settings.sounds} onToggle={(v) => update('sounds', v)} />
      </Group>

      <Group label="Données">
        <Row icon={FileText} mood="sky" label="Exporter mes données" busy={exporting} onPress={() => void handleExport()} />
      </Group>

      <Group label="À propos">
        <Row icon={Book} mood="moss" label="Confidentialité, conditions, cookies" onPress={() => setLegalOpen(true)} />
      </Group>

      <Txt raw style={[styles.about, { color: colors.inkMuted }]}>
        {t('Zya, version 1.0. Polices Bricolage Grotesque et Figtree (licence OFL). Icônes : UIcons de Flaticon.')}
      </Txt>

      <View style={styles.bottom}>
        {account.signedIn ? (
          <Pressable accessibilityRole="button" onPress={() => void handleSignOut()} hitSlop={10} style={styles.link}>
            <Txt raw style={[styles.signOut, { color: colors.ink }]}>
              {t('Se déconnecter')}
            </Txt>
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" onPress={handleWipe} hitSlop={10} style={styles.link}>
          <Txt raw style={[styles.wipe, { color: colors.dangerStrong }]}>
            {t('Supprimer toutes mes données')}
          </Txt>
        </Pressable>
      </View>

      <BottomSheet visible={legalOpen} title={t('Confidentialité, conditions, cookies')} onClose={() => setLegalOpen(false)}>
        <View style={styles.sheet}>
          {LEGAL_LINKS.map((link) => (
            <Row
              key={link.url}
              icon={FileText}
              mood="lilac"
              label={link.label}
              hint="Ouvre la page dans le navigateur"
              onPress={() => void Linking.openURL(link.url)}
            />
          ))}
        </View>
      </BottomSheet>

      <BottomSheet visible={goalOpen} title={t('Objectif du jour')} onClose={() => setGoalOpen(false)}>
        <View style={styles.sheet}>
          <Segmented
            options={SESSION_SIZES.map((size) => ({ value: String(size), label: t('{0} cartes', size) }))}
            value={String(settings.sessionSize)}
            onChange={(value) => update('sessionSize', Number(value) as (typeof SESSION_SIZES)[number])}
          />
          <Txt variant="meta" tone="muted">
            {t('C’est aussi la longueur de chaque session.')}
          </Txt>
        </View>
      </BottomSheet>
    </Screen>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  const rows = React.Children.toArray(children);
  return (
    <View style={styles.group}>
      <Txt raw style={[styles.groupLabel, { color: colors.inkMuted }]}>
        {t(label).toLocaleUpperCase()}
      </Txt>
      <HardShadow offset={4} radius={20} haptic={false} style={styles.card}>
        {rows.map((row, index) => (
          <View key={index} style={index > 0 ? [styles.separated, { borderTopColor: colors.hairline }] : undefined}>
            {row}
          </View>
        ))}
      </HardShadow>
    </View>
  );
}

type RowProps = {
  icon: AppIcon;
  mood: MoodColor;
  label: string;
  value?: string;
  hint?: string;
  busy?: boolean;
  onPress?: () => void;
  toggle?: boolean;
  onToggle?: (next: boolean) => void;
};

/** Ligne de réglage : tuile d'icône, libellé, puis valeur + flèche ou interrupteur. */
function Row({ icon: Glyph, mood, label, value, hint, busy, onPress, toggle, onToggle }: RowProps) {
  const { colors } = useTheme();
  const isToggle = toggle !== undefined && onToggle;
  const content = (
    <>
      <View style={[styles.iconTile, { backgroundColor: colors.mood[mood].soft, borderColor: colors.ink }]}>
        <Glyph size={16} color={colors.ink} />
      </View>
      <Txt raw style={[styles.label, { color: colors.ink }]}>
        {t(label)}
      </Txt>
      {isToggle ? (
        <Switch checked={toggle} onCheckedChange={onToggle} accessibilityLabel={t(label)} />
      ) : (
        <>
          {busy ? <ActivityIndicator color={colors.ink} /> : value ? <Txt raw style={[styles.value, { color: colors.inkMuted }]}>{value}</Txt> : null}
          <CaretRight size={18} color={colors.ink} />
        </>
      )}
    </>
  );
  if (isToggle) return <View style={styles.row}>{content}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `${t(label)}, ${value}` : t(label)}
      accessibilityHint={hint ? t(hint) : undefined}
      accessibilityState={{ busy: Boolean(busy) }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.surfaceMuted }]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12 },
  flex: { flex: 1 },
  title: { fontFamily: fontFamilies.display, fontSize: 32, lineHeight: 36, letterSpacing: -0.6, marginBottom: 4 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  initial: { fontFamily: fontFamilies.display, fontSize: 24, lineHeight: 28 },
  name: { fontFamily: fontFamilies.bodyBlack, fontSize: 20, lineHeight: 25 },
  email: { fontFamily: fontFamilies.bodyStrong, fontSize: 13, lineHeight: 18 },
  group: { gap: 6, marginTop: 4 },
  groupLabel: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9, paddingLeft: 4 },
  card: { overflow: 'hidden' },
  separated: { borderTopWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, minHeight: 56 },
  iconTile: { width: 32, height: 32, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  label: { flex: 1, fontFamily: fontFamilies.bodyStrong, fontSize: 14, lineHeight: 19 },
  value: { fontFamily: fontFamilies.bodyBold, fontSize: 13, lineHeight: 17 },
  about: { fontFamily: fontFamilies.body, fontSize: 12, lineHeight: 17, textAlign: 'center', marginTop: 8 },
  bottom: { alignItems: 'center', gap: 14, marginTop: 4 },
  link: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  signOut: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20, textDecorationLine: 'underline' },
  wipe: { fontFamily: fontFamilies.bodyBold, fontSize: 13, lineHeight: 18 },
  sheet: { gap: 10 },
});
