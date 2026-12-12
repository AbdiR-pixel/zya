import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CaretLeft, type Icon as AppIcon } from '@/components/icons';
import { KeyboardScrollView } from '@/components/ui/keyboard-scroll-view';
import { durations } from '@/constants/motion';
import { spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import { TAB_BAR_SPACE } from './FloatingTabBar';
import { Glass } from './Glass';
import { IconButton } from './IconButton';
import { Txt } from './Txt';

export type TopAction = { icon: AppIcon; label: string; onPress: () => void };

export type ScreenProps = {
  children: React.ReactNode;
  /** Titre d'écran : répond à « Où suis-je ? ». */
  title?: string;
  subtitle?: string;
  /** Le titre est un contenu de l'utilisatrice (nom de matière) : pas de traduction. */
  rawTitle?: boolean;
  /** Petite ligne au-dessus du titre, comme la date. */
  eyebrow?: string;
  /** Rangée d'icônes tout en haut : menu à gauche, progrès à droite. */
  topLeft?: TopAction;
  topRight?: TopAction;
  /** Élément devant le titre, comme l'icône d'une matière. */
  leading?: React.ReactNode;
  /** Élément devant le sous-titre, comme la flamme de la série. */
  subtitleLeading?: React.ReactNode;
  onBack?: () => void;
  scroll?: boolean;
  /** Barre d'actions collée en bas, dans la zone du pouce, en verre dépoli. */
  footer?: React.ReactNode;
  contentStyle?: ViewStyle;
  /** Écran à onglets : laisse la place de la barre flottante en bas. */
  tabBar?: boolean;
};

/**
 * Cadre de chaque écran. Le titre répond à « où suis-je », le retour est toujours en haut à
 * gauche, l'action principale toujours en bas, dans la zone du pouce. Le contenu défile sous
 * la barre d'actions, qui est en verre.
 */
export function Screen({ children, title, rawTitle, subtitle, eyebrow, topLeft, topRight, leading, subtitleLeading, onBack, scroll = true, footer, contentStyle, tabBar }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { colors, reduceMotion } = useTheme();
  const footerSpace = footer ? 96 : tabBar ? TAB_BAR_SPACE : 0;

  const header = title ? (
    <Animated.View entering={reduceMotion ? FadeIn.duration(durations.fade) : FadeInDown.duration(durations.slow)} style={styles.header}>
      {onBack ? <IconButton icon={CaretLeft} label="Revenir en arrière" onPress={onBack} /> : null}
      {leading}
      <View style={styles.headerText}>
        {eyebrow ? (
          <Txt variant="eyebrow" tone="muted">
            {eyebrow.toLocaleUpperCase()}
          </Txt>
        ) : null}
        <Txt variant="largeTitle" accessibilityRole="header" raw={rawTitle}>
          {title}
        </Txt>
        {subtitle ? (
          <View style={styles.subtitle}>
            {subtitleLeading}
            <Txt variant="bodySm" tone="muted" style={styles.flexShrink}>
              {subtitle}
            </Txt>
          </View>
        ) : null}
      </View>
    </Animated.View>
  ) : null;

  const topBar =
    topLeft || topRight ? (
      <View style={styles.topBar}>
        {topLeft ? <IconButton icon={topLeft.icon} label={topLeft.label} onPress={topLeft.onPress} /> : <View />}
        {topRight ? <IconButton icon={topRight.icon} label={topRight.label} onPress={topRight.onPress} /> : <View />}
      </View>
    ) : null;

  const padding = { paddingTop: insets.top + spacing.xs, paddingLeft: insets.left + spacing.md, paddingRight: insets.right + spacing.md };

  return (
    <View style={[styles.flex, { backgroundColor: colors.canvas }]}>
      {scroll ? (
        <KeyboardScrollView
          style={styles.flex}
          contentContainerStyle={[styles.content, padding, { paddingBottom: insets.bottom + spacing.xxxl + footerSpace }, contentStyle]}
          keyboardShouldPersistTaps="handled"
        >
          {topBar}
          {header}
          {children}
        </KeyboardScrollView>
      ) : (
        <View style={[styles.flex, styles.content, padding, { paddingBottom: insets.bottom + footerSpace }, contentStyle]}>
          {topBar}
          {header}
          {children}
        </View>
      )}
      {footer ? (
        <Glass style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md), paddingLeft: insets.left + spacing.md, paddingRight: insets.right + spacing.md }]}>
          {footer}
        </Glass>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: spacing.lg },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: -spacing.xs },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  headerText: { flex: 1, gap: spacing.xxs },
  subtitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  flexShrink: { flexShrink: 1 },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: spacing.sm, gap: spacing.sm },
});
