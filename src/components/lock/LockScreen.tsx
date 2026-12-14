import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fingerprint } from '@/components/icons';
import { HardShadow, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { askUnlock, canLock } from '@/features/settings/app-lock';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { LockArt } from './LockArt';

/**
 * Écran verrouillé, posé au-dessus de l'app à l'ouverture. La fenêtre du téléphone s'ouvre seule ;
 * si le téléphone n'a plus aucun code ni empreinte, Zya s'ouvre directement (sinon elle resterait bloquée).
 */
export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);

  const unlock = async (prompt: string) => {
    if (busy) return;
    setBusy(true);
    if (!(await canLock())) {
      onUnlock();
      return;
    }
    const ok = await askUnlock(t(prompt));
    setBusy(false);
    if (ok) onUnlock();
  };

  useEffect(() => {
    void unlock('Déverrouiller Zya');
    // Une seule demande automatique, à l'apparition de l'écran.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={[StyleSheet.absoluteFill, styles.root, { backgroundColor: colors.canvas, paddingTop: insets.top + 56, paddingBottom: insets.bottom + 28 }]}>
      <View style={styles.text}>
        <Txt raw accessibilityRole="header" style={[styles.title, { color: colors.ink }]}>
          {t('Zya est verrouillée.')}
        </Txt>
        <Txt raw style={[styles.body, { color: colors.ink }]}>
          {t('Déverrouille avec ton empreinte ou ton visage pour reprendre tes révisions.')}
        </Txt>
      </View>
      <LockArt mood="sleepy" />
      <View style={styles.flex} />
      <HardShadow
        offset={5}
        radius={22}
        color={colors.primary}
        accessibilityRole="button"
        accessibilityLabel={t('Déverrouiller')}
        accessibilityState={{ busy }}
        onPress={() => void unlock('Déverrouiller Zya')}
        style={styles.cta}
      >
        <Fingerprint size={20} color={colors.ink} weight="bold" />
        <Txt raw style={[styles.ctaLabel, { color: colors.ink }]}>
          {t('Déverrouiller')}
        </Txt>
      </HardShadow>
      <Pressable accessibilityRole="button" hitSlop={8} onPress={() => void unlock('Entre le code du téléphone')} style={styles.link}>
        <Txt raw style={[styles.linkLabel, { color: colors.primaryStrong }]}>
          {t('Utiliser le code du téléphone')}
        </Txt>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: 24, gap: 16, zIndex: 20 },
  flex: { flex: 1 },
  text: { gap: 12 },
  title: { fontFamily: fontFamilies.display, fontSize: 34, lineHeight: 37, letterSpacing: -0.5 },
  body: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 21 },
  cta: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ctaLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 16, lineHeight: 22 },
  link: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  linkLabel: { fontFamily: fontFamilies.bodyBold, fontSize: 15, lineHeight: 20 },
});
