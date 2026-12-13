import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HardShadow, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { backupIfDue } from '@/features/account/backup.service';
import { useAccount } from '@/features/account/useAccount';
import { t, tp } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

export type QuizScoreProps = {
  right: number;
  total: number;
  firstName?: string;
  courseName: string;
  /** Rejoue seulement les questions ratées. */
  onRetry: () => void;
  /** Sans erreur : le récapitulatif (série, XP, badges). */
  onRecap: () => void;
  onCourse: () => void;
};

/**
 * Score d'un quiz (maquette ASH, fond mousse) : le grand « 8/10 », un mot, puis revoir ses
 * erreurs ou revenir au cours. Sans erreur, le bouton blanc mène au récapitulatif.
 */
export function QuizScore({ right, total, firstName, courseName, onRetry, onRecap, onCourse }: QuizScoreProps) {
  const { colors, reduceMotion } = useTheme();
  const insets = useSafeAreaInsets();
  const { signedIn } = useAccount();
  const missed = Math.max(0, total - right);

  useEffect(() => {
    haptics.success();
  }, []);
  // Compte connecté : sauvegarde après la session, comme le récapitulatif.
  useEffect(() => {
    if (signedIn) void backupIfDue().catch(() => undefined);
  }, [signedIn]);

  const ratio = total === 0 ? 0 : right / total;
  const cheer = ratio >= 0.5 ? (firstName ? t('Bien joué, {0} !', firstName) : t('Bien joué !')) : firstName ? t('Continue, {0} !', firstName) : t('Continue !');

  return (
    <Animated.View entering={reduceMotion ? undefined : FadeInDown.duration(220)} style={[styles.root, { paddingBottom: insets.bottom + 28 }]}>
      <View style={styles.hero} accessible accessibilityLabel={`${t('{0} sur {1}', right, total)}. ${cheer}`}>
        <Txt raw style={[styles.score, { color: colors.ink }]}>{`${right}/${total}`}</Txt>
        <Txt raw style={[styles.cheer, { color: colors.ink }]}>
          {cheer}
        </Txt>
        <Txt raw style={[styles.line, { color: colors.ink }]}>
          {missed > 0
            ? tp(missed, '{0} erreur devient une carte à revoir.', '{0} erreurs deviennent des cartes à revoir.')
            : t('Aucune erreur : tout est juste.')}
        </Txt>
      </View>
      <View style={styles.actions}>
        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={missed > 0 ? t('Revoir mes erreurs') : t('Voir mon récap')}
          onPress={missed > 0 ? onRetry : onRecap}
          offset={4}
          radius={20}
          style={styles.button}
        >
          <Txt raw style={[styles.label, { color: colors.ink }]}>
            {missed > 0 ? t('Revoir mes erreurs') : t('Voir mon récap')}
          </Txt>
        </HardShadow>
        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={t('Retour à {0}', courseName)}
          onPress={onCourse}
          offset={0}
          radius={20}
          color={colors.mood.moss.fill}
          style={styles.button}
        >
          <Txt raw style={[styles.label, { color: colors.ink }]}>
            {t('Retour à {0}', courseName)}
          </Txt>
        </HardShadow>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 20, justifyContent: 'space-between' },
  hero: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 },
  score: { fontFamily: fontFamilies.display, fontSize: 88, lineHeight: 92, letterSpacing: -2 },
  cheer: { fontFamily: fontFamilies.display, fontSize: 28, lineHeight: 32, letterSpacing: -0.5, textAlign: 'center' },
  line: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  actions: { gap: 12 },
  button: { height: 54, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
});
