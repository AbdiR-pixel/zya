import React, { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { BookOpen, Calculator, Check, Flask, Lightning, Play, type Icon } from '@/components/icons';
import { HandNote } from '@/components/kit/HandNote';
import { Txt } from '@/components/kit/Txt';
import type { TintName } from '@/constants/colors';
import { radius, springs } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useTheme } from '@/theme';

const DURATION = 200;

/** Avance de 0 à 1 à l'arrivée de la scène. Avec mouvement réduit, seule l'image finale est montrée. */
function useEntrance(delay = 0, bounce = false): SharedValue<number> {
  const { reduceMotion } = useTheme();
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    if (reduceMotion) return;
    const target = bounce ? withSpring(1, springs.playful) : withTiming(1, { duration: DURATION });
    progress.value = withDelay(delay, target);
  }, [bounce, delay, progress, reduceMotion]);
  return progress;
}

function Lines({ color, widths }: { color: string; widths: number[] }) {
  return (
    <View style={styles.lines}>
      {widths.map((width) => (
        <View key={width} style={[styles.line, { width: `${width}%`, backgroundColor: color }]} />
      ))}
    </View>
  );
}

/* ------------------------------------------------------------ Accueil de l'onboarding */

type FloatingCardProps = {
  icon: Icon;
  tint: TintName;
  title?: string;
  caption?: string;
  /** Position en parts de l'écran. Une valeur négative déborde volontairement. */
  x: number;
  y: number;
  rotate: number;
  delay: number;
};

/** Carte de l'app posée de biais : elle arrive avec un rebond puis flotte doucement. */
function FloatingCard({ icon: Glyph, tint: tintName, title, caption, x, y, rotate, delay }: FloatingCardProps) {
  const { colors, reduceMotion } = useTheme();
  const { width, height } = useWindowDimensions();
  const tint = colors.tints[tintName];
  const enter = useEntrance(delay, true);
  const bob = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    bob.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 2200 + delay, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 2200 + delay, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
      ),
    );
  }, [bob, delay, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, enter.value * 1.5),
    transform: [
      { translateY: bob.value * 8 },
      { scale: 0.8 + 0.2 * enter.value },
      { rotate: `${rotate}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.floating,
        { left: x * width, top: y * height, backgroundColor: colors.surface, borderColor: colors.hairline },
        style,
      ]}
    >
      <View style={[styles.floatingIcon, { backgroundColor: tint.soft }]}>
        <Glyph size={28} color={tint.strong} weight="fill" />
      </View>
      {title ? (
        <View>
          <Text numberOfLines={1} style={[typography.cardTitle, { color: tint.strong }]}>
            {title}
          </Text>
          <Text numberOfLines={1} style={[typography.caption, { color: colors.inkMuted }]}>
            {caption}
          </Text>
        </View>
      ) : null}
    </Animated.View>
  );
}

/** Décor du premier écran. Purement visuel : masqué aux lecteurs d'écran par le parent. */
export function FloatingCards() {
  return (
    <>
      <FloatingCard icon={Calculator} tint="violet" title="Maths" caption="12 cartes" x={0.56} y={0.09} rotate={-7} delay={60} />
      <FloatingCard icon={Play} tint="green" x={-0.05} y={0.17} rotate={8} delay={140} />
      <FloatingCard icon={Lightning} tint="amber" x={0.76} y={0.3} rotate={-5} delay={220} />
      <FloatingCard icon={Check} tint="blue" x={-0.04} y={0.64} rotate={-6} delay={300} />
      <FloatingCard icon={BookOpen} tint="rose" title="Biologie" caption="8 à revoir" x={0.55} y={0.66} rotate={7} delay={380} />
      <FloatingCard icon={Flask} tint="teal" x={0.34} y={0.8} rotate={5} delay={460} />
    </>
  );
}

/* ------------------------------------------------------------------- Import d'un cours */

function SplitCard({ index, tint }: { index: -1 | 0 | 1; tint: TintName }) {
  const { colors } = useTheme();
  const progress = useEntrance(260, true);
  const shade = colors.tints[tint];
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: index * 92 * progress.value },
      { translateY: Math.abs(index) * 14 * progress.value },
      { rotate: `${index * 8 * progress.value}deg` },
    ],
  }));
  return (
    <Animated.View style={[styles.smallCard, { backgroundColor: shade.soft }, style]}>
      <Lines color={shade.strong} widths={[80, 100, 60]} />
    </Animated.View>
  );
}

/** Une feuille se découpe en trois cartes. */
export function ImportScene() {
  return (
    <View style={styles.sceneBlock}>
      <HandNote text="ton cours devient des cartes" arrow="down" />
      <View style={styles.split}>
        <SplitCard index={-1} tint="violet" />
        <SplitCard index={1} tint="teal" />
        <SplitCard index={0} tint="blue" />
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ Carte de chaleur */

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const COLUMNS = 12;
const CELL_DELAY = 22;

function HeatCell({ column, row }: { column: number; row: number }) {
  const { colors } = useTheme();
  const progress = useEntrance((column + row) * CELL_DELAY + 120);
  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.7 + 0.3 * progress.value }],
  }));
  // Motif fixe qui se densifie vers la droite : une habitude qui s'installe.
  const level = Math.min(3, Math.floor(((column + 2) * ((row * 7 + column * 3) % 5)) / 9));
  return <Animated.View style={[styles.cell, { backgroundColor: colors.heat[level] }, style]} />;
}

/** Les cases de la carte de chaleur se remplissent. */
export function HeatScene() {
  const { colors } = useTheme();
  return (
    <View style={styles.sceneBlock}>
      <HandNote text="j’ai révisé ce jour-là" arrow="down" />
      <View style={[styles.heatCard, { backgroundColor: colors.surface, borderColor: colors.hairline }]}>
        <View style={styles.days}>
          {DAYS.map((day) => (
            <Txt key={day} variant="caption" tone="muted" style={styles.day}>
              {day}
            </Txt>
          ))}
        </View>
        <View style={styles.grid}>
          {Array.from({ length: COLUMNS }, (_, column) => (
            <View key={column} style={styles.column}>
              {DAYS.map((day, row) => (
                <HeatCell key={day} column={column} row={row} />
              ))}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------- Aperçu de l'app */

/** Accueil miniature dans un cadre de téléphone, sur le dernier écran. */
export function PhoneScene() {
  const { colors } = useTheme();
  const enter = useEntrance(80, true);
  const tint = colors.tints.teal;
  const style = useAnimatedStyle(() => ({
    opacity: enter.value,
    transform: [{ translateY: (1 - enter.value) * 24 }],
  }));
  return (
    <Animated.View style={[styles.phone, { backgroundColor: colors.canvas, borderColor: colors.surfaceMuted }, style]}>
      <Text style={[typography.bodyStrong, { color: colors.ink }]}>Bonjour</Text>
      <View style={[styles.miniLine, { backgroundColor: colors.surfaceMuted, width: '60%' }]} />
      <View style={[styles.miniCard, { backgroundColor: tint.soft }]}>
        <Calculator size={20} color={tint.strong} weight="fill" />
        <Text style={[typography.bodyStrong, { color: tint.strong, flex: 1 }]}>Maths</Text>
        <Play size={20} color={tint.strong} weight="fill" />
      </View>
      <View style={[styles.miniCard, { backgroundColor: colors.surface }]}>
        <View style={[styles.miniLine, { backgroundColor: colors.surfaceMuted, flex: 1 }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  lines: { width: '100%', gap: 8 },
  line: { height: 6, borderRadius: radius.full },
  floating: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  floatingIcon: { width: 52, height: 52, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  sceneBlock: { alignItems: 'center', gap: 4 },
  split: { width: 300, height: 170, alignItems: 'center', justifyContent: 'center' },
  smallCard: {
    position: 'absolute',
    width: 104,
    height: 140,
    borderRadius: radius.md + 4,
    padding: 14,
    justifyContent: 'center',
  },
  heatCard: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1,
    transform: [{ rotate: '-2deg' }],
  },
  days: { gap: 5, justifyContent: 'space-between' },
  day: { height: 18, lineHeight: 18 },
  grid: { flexDirection: 'row', gap: 5 },
  column: { gap: 5 },
  cell: { width: 18, height: 18, borderRadius: 5 },
  phone: {
    alignSelf: 'center',
    width: 220,
    gap: 10,
    padding: 16,
    borderRadius: radius.xxl,
    borderWidth: 6,
  },
  miniLine: { height: 8, borderRadius: radius.full },
  miniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: radius.md + 4,
  },
});
