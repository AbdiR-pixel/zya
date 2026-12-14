import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  interpolateColor,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import type { MoodColor } from '@/constants/colors';
import { moodSpec, type BloubMood, type Eyes, type Brows, type MoodSpec, type Mouth, type Prop } from './bloub-moods';
import { motion } from '@/constants/motion';
import { fontFamilies } from '@/constants/typography';
import { haptics } from '@/lib/haptics';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export { MOODS, moodSpec, type BloubMood } from './bloub-moods';

/* ------------------------------------------------------------------ Géométrie */

/**
 * Zya : le chaton assis (maquette Framer « Un chaton à la place de Bloub », version B).
 * Grille 320 : la queue enroulée, le corps en poire, le ventre clair, les pattes,
 * puis la tête et ses oreilles. `s` (étirement) lève la tête : le cou s'allonge.
 */
const VIEWBOX = '0 0 320 320';
/** Centre du visage, sur la tête. */
const FACE_X = 160;
const FACE_Y = 102;

const TAIL = 'M196 292C262 296 292 248 280 214C272 192 252 188 244 198';
const BODY = 'M160 147C93 147 77 224 83 275Q85 296 107 296H213Q235 296 237 275C243 224 227 147 160 147Z';
const BELLY = 'M128 232A32 40 0 1 0 192 232A32 40 0 1 0 128 232Z';
const PAWS = 'M112 291A21 13 0 1 0 154 291A21 13 0 1 0 112 291ZM166 291A21 13 0 1 0 208 291A21 13 0 1 0 166 291Z';

function earsPath(s: number): string {
  'worklet';
  const dy = -s * 0.5;
  return `M96 ${93 + dy}L107 ${16 + dy}L157 ${61 + dy}ZM224 ${93 + dy}L213 ${16 + dy}L163 ${61 + dy}Z`;
}

function innerEarsPath(s: number): string {
  'worklet';
  const dy = -s * 0.5;
  return `M112 ${75 + dy}L116 ${43 + dy}L139 ${64 + dy}ZM208 ${75 + dy}L204 ${43 + dy}L181 ${64 + dy}Z`;
}

function headPath(s: number): string {
  'worklet';
  const cy = 101 - s * 0.5;
  return `M83 ${cy}A77 64 0 1 0 237 ${cy}A77 64 0 1 0 83 ${cy}Z`;
}

/** Nez et moustaches : ce qui fait le chat, quelle que soit l'humeur. */
function nosePath(cx: number, cy: number): string {
  'worklet';
  return `M${cx - 7} ${cy + 9}H${cx + 7}L${cx} ${cy + 16}Z`;
}

function whiskersPath(cx: number, cy: number): string {
  'worklet';
  return (
    `M${cx - 44} ${cy + 12}L${cx - 80} ${cy + 4}M${cx - 44} ${cy + 22}L${cx - 80} ${cy + 26}` +
    `M${cx + 44} ${cy + 12}L${cx + 80} ${cy + 4}M${cx + 44} ${cy + 22}L${cx + 80} ${cy + 26}`
  );
}

function pill(x: number, y: number, w: number, h: number): string {
  'worklet';
  const r = Math.min(w, h) / 2;
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}

function ellipse(cx: number, cy: number, rx: number, ry: number): string {
  'worklet';
  return `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
}

const EYE_DX = 28;

function eyesPath(kind: Eyes, cx: number, cy: number, lx: number, ly: number, blink: number): string {
  'worklet';
  const xs = [cx - EYE_DX + lx * 7, cx + EYE_DX + lx * 7];
  const ey = cy - 6 + ly * 5;
  let d = '';
  for (let i = 0; i < 2; i += 1) {
    const x = xs[i] as number;
    const side = i === 0 ? -1 : 1;
    if (kind === 'open') {
      const h = Math.max(4, 34 * (1 - blink));
      d += pill(x - 8, ey - h / 2, 16, h);
    } else if (kind === 'half') {
      const h = Math.max(4, 18 * (1 - blink));
      d += pill(x - 8, ey + 2 - h / 2, 16, h);
    } else if (kind === 'big') {
      d += ellipse(x, ey, 12, Math.max(2, 14 * (1 - blink)));
    } else if (kind === 'heart') {
      const k = 12;
      const y = ey;
      d += `M${x} ${y + k * 0.9}C${x - k * 1.5} ${y - k * 0.1} ${x - k * 0.9} ${y - k * 1.1} ${x} ${y - k * 0.35}C${x + k * 0.9} ${y - k * 1.1} ${x + k * 1.5} ${y - k * 0.1} ${x} ${y + k * 0.9}Z`;
    } else if (kind === 'happy') {
      d += `M${x - 12} ${ey + 5}Q${x} ${ey - 13} ${x + 12} ${ey + 5}`;
    } else if (kind === 'closed') {
      d += `M${x - 11} ${ey}Q${x} ${ey + 9} ${x + 11} ${ey}`;
    } else {
      // « > < » : yeux plissés.
      d += `M${x - side * 8} ${ey - 9}L${x + side * 7} ${ey}L${x - side * 8} ${ey + 9}`;
    }
  }
  return d;
}

function browsPath(kind: Brows, cx: number, cy: number, lx: number): string {
  'worklet';
  if (kind === 'none') return '';
  const l = cx - EYE_DX + lx * 7;
  const r = cx + EYE_DX + lx * 7;
  const y = cy - 30;
  switch (kind) {
    case 'up':
      return `M${l - 10} ${y - 1}Q${l} ${y - 9} ${l + 10} ${y - 1}M${r - 10} ${y - 1}Q${r} ${y - 9} ${r + 10} ${y - 1}`;
    case 'worried':
      return `M${l - 10} ${y + 1}L${l + 9} ${y - 5}M${r - 9} ${y - 5}L${r + 10} ${y + 1}`;
    case 'focused':
      return `M${l - 10} ${y - 4}L${l + 9} ${y + 2}M${r - 9} ${y + 2}L${r + 10} ${y - 4}`;
    default:
      return `M${l - 10} ${y}L${l + 10} ${y}M${r - 10} ${y - 4}Q${r} ${y - 12} ${r + 10} ${y - 4}`;
  }
}

function mouthPath(kind: Mouth, cx: number, cy: number): string {
  'worklet';
  const y = cy + 21;
  switch (kind) {
    case 'smile':
      return `M${cx - 11} ${y}Q${cx} ${y + 11} ${cx + 11} ${y}`;
    case 'grin':
      return `M${cx - 13} ${y - 1}L${cx + 13} ${y - 1}Q${cx + 12} ${y + 14} ${cx} ${y + 14}Q${cx - 12} ${y + 14} ${cx - 13} ${y - 1}Z`;
    case 'o':
      return ellipse(cx, y + 4, 5.5, 7);
    case 'flat':
      return `M${cx - 8} ${y + 3}L${cx + 8} ${y + 3}`;
    case 'frown':
      return `M${cx - 10} ${y + 8}Q${cx} ${y - 1} ${cx + 10} ${y + 8}`;
    case 'wavy':
      return `M${cx - 12} ${y + 4}q4 -5 8 0q4 5 8 0q4 -5 8 0`;
    default:
      return '';
  }
}

/* ------------------------------------------------------------- Accessoires */

function useLoop(active: boolean, duration: number, reduceMotion: boolean): SharedValue<number> {
  const t = useSharedValue(reduceMotion ? 0.5 : 0);
  useEffect(() => {
    if (!active || reduceMotion) return;
    t.value = 0;
    t.value = withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1);
    return () => cancelAnimation(t);
  }, [active, duration, reduceMotion, t]);
  return t;
}

type PropProps = { size: number; color: string; reduceMotion: boolean };

/** Petite étoile à quatre branches. */
function Star({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill={color} />
    </Svg>
  );
}

function Heart({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 21C5 16 1 12 1 7.5 1 4 3.7 1.5 7 1.5c2 0 3.8 1 5 2.7 1.2-1.7 3-2.7 5-2.7 3.3 0 6 2.5 6 6 0 4.5-4 8.5-11 13.5Z" fill={color} />
    </Svg>
  );
}

function Drop({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size * 1.3} viewBox="0 0 20 26">
      <Path d="M10 0C10 0 0 11 0 17a10 10 0 0 0 20 0C20 11 10 0 10 0Z" fill={color} />
    </Svg>
  );
}

function Twinkle({ t, phase, x, y, size, color }: { t: SharedValue<number>; phase: number; x: number; y: number; size: number; color: string }) {
  const style = useAnimatedStyle(() => {
    const p = (t.value + phase) % 1;
    const v = Math.sin(p * Math.PI);
    return { opacity: 0.25 + 0.75 * v, transform: [{ scale: 0.5 + 0.6 * v }, { rotate: `${p * 90}deg` }] };
  });
  return (
    <Animated.View style={[styles.abs, { left: x, top: y }, style]}>
      <Star size={size} color={color} />
    </Animated.View>
  );
}

function Floater({ t, phase, x, y, rise, drift, children }: { t: SharedValue<number>; phase: number; x: number; y: number; rise: number; drift: number; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => {
    const p = (t.value + phase) % 1;
    return {
      opacity: p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85,
      transform: [{ translateY: -rise * p }, { translateX: drift * Math.sin(p * Math.PI * 2) }, { scale: 0.7 + 0.4 * p }],
    };
  });
  return <Animated.View style={[styles.abs, { left: x, top: y }, style]}>{children}</Animated.View>;
}

function Faller({ t, x, y, fall, children }: { t: SharedValue<number>; x: number; y: number; fall: number; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => {
    const p = t.value;
    return { opacity: p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8, transform: [{ translateY: fall * p * p }] };
  });
  return <Animated.View style={[styles.abs, { left: x, top: y }, style]}>{children}</Animated.View>;
}

const CONFETTI: { angle: number; distance: number; tint: MoodColor }[] = [
  { angle: -150, distance: 62, tint: 'sun' },
  { angle: -120, distance: 70, tint: 'berry' },
  { angle: -90, distance: 74, tint: 'lagoon' },
  { angle: -60, distance: 70, tint: 'moss' },
  { angle: -30, distance: 62, tint: 'lilac' },
  { angle: -165, distance: 48, tint: 'sky' },
  { angle: -15, distance: 48, tint: 'sun' },
  { angle: -105, distance: 52, tint: 'lilac' },
  { angle: -75, distance: 52, tint: 'coral' },
];

function Confetto({ index, t, size }: { index: number; t: SharedValue<number>; size: number }) {
  const { colors } = useTheme();
  const piece = CONFETTI[index] ?? CONFETTI[0]!;
  const radians = (piece.angle * Math.PI) / 180;
  const k = size / 100;
  const style = useAnimatedStyle(() => {
    const p = t.value;
    return {
      opacity: p <= 0.02 ? 0 : p < 0.7 ? 1 : (1 - p) / 0.3,
      transform: [
        { translateX: Math.cos(radians) * piece.distance * k * p },
        { translateY: Math.sin(radians) * piece.distance * k * p + p * p * 22 * k },
        { rotate: `${p * 360 * (index % 2 ? 1 : -1)}deg` },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        styles.abs,
        {
          left: size / 2,
          top: size / 2,
          width: 6 * k + 3,
          height: (index % 3 === 0 ? 6 : 11) * k + 3,
          borderRadius: index % 3 === 0 ? 99 : 2,
          backgroundColor: colors.mood[piece.tint].fill,
        },
        style,
      ]}
    />
  );
}

function Accessory({ prop, size, color, reduceMotion }: PropProps & { prop: Prop }) {
  const loop = useLoop(prop !== 'none', prop === 'confetti' ? 1600 : prop === 'zzz' ? 2600 : prop === 'dots' ? 1500 : 2000, reduceMotion);
  const u = size / 100;
  switch (prop) {
    case 'sparkles':
      return (
        <>
          <Twinkle t={loop} phase={0} x={-4 * u} y={6 * u} size={16 * u} color={color} />
          <Twinkle t={loop} phase={0.35} x={86 * u} y={-2 * u} size={20 * u} color={color} />
          <Twinkle t={loop} phase={0.7} x={92 * u} y={52 * u} size={12 * u} color={color} />
        </>
      );
    case 'confetti':
      return (
        <>
          {CONFETTI.map((_, index) => (
            <Confetto key={index} index={index} t={loop} size={size} />
          ))}
        </>
      );
    case 'hearts':
      return (
        <>
          {[0, 0.33, 0.66].map((phase, index) => (
            <Floater key={phase} t={loop} phase={phase} x={(70 + index * 9) * u} y={18 * u} rise={34 * u} drift={5 * u}>
              <Heart size={(13 - index * 2) * u} color={color} />
            </Floater>
          ))}
        </>
      );
    case 'zzz':
      return (
        <>
          {[0, 0.33, 0.66].map((phase, index) => (
            <Floater key={phase} t={loop} phase={phase} x={(80 + index * 4) * u} y={14 * u} rise={30 * u} drift={6 * u}>
              <Text style={{ fontFamily: fontFamilies.display, fontSize: (13 + index * 3) * u, color }}>z</Text>
            </Floater>
          ))}
        </>
      );
    case 'question':
    case 'exclaim':
      return (
        <Floater t={loop} phase={0.3} x={84 * u} y={0} rise={0} drift={3 * u}>
          <Text style={{ fontFamily: fontFamilies.display, fontSize: 30 * u, color }}>{prop === 'question' ? '?' : '!'}</Text>
        </Floater>
      );
    case 'dots':
      return (
        <View style={[styles.abs, styles.dots, { left: 78 * u, top: 0, gap: 3 * u }]}>
          {[0, 1, 2].map((index) => (
            <Dot key={index} t={loop} index={index} size={(5 + index) * u} color={color} />
          ))}
        </View>
      );
    case 'sweat':
      return (
        <Faller t={loop} x={86 * u} y={20 * u} fall={18 * u}>
          <Drop size={9 * u} color={color} />
        </Faller>
      );
    case 'tear':
      return (
        <Faller t={loop} x={62 * u} y={60 * u} fall={26 * u}>
          <Drop size={7 * u} color={color} />
        </Faller>
      );
    default:
      return null;
  }
}

function Dot({ t, index, size, color }: { t: SharedValue<number>; index: number; size: number; color: string }) {
  const style = useAnimatedStyle(() => {
    const p = (t.value * 3 - index + 3) % 3;
    return { opacity: p < 1 ? 1 : 0.3 };
  });
  return <Animated.View style={[{ width: size, height: size, borderRadius: size, backgroundColor: color }, style]} />;
}

/* -------------------------------------------------------------- Réactions */

/**
 * Ce que Zya ressent quand on le touche, par-dessus son humeur du moment.
 * Trop de tapes d'affilée : il s'énerve. Une caresse : il ronronne.
 */
type Reaction = 'angry' | 'purr';
const REACTIONS: Record<Reaction, MoodSpec> = {
  angry: { body: 'coral', eyes: 'open', brows: 'focused', mouth: 'frown', cheeks: false, move: 'shiver', prop: 'exclaim', look: [0, 0], blink: false },
  purr: { body: 'ink', eyes: 'closed', brows: 'none', mouth: 'smile', cheeks: true, move: 'pulse', prop: 'hearts', blink: false },
};
/** Tapes tolérées dans la fenêtre avant qu'il s'énerve. */
const TAPS_BEFORE_ANGRY = 5;
const TAP_WINDOW_MS = 2000;
/** Distance du doigt (px) qui compte comme une caresse. */
const STROKE_PX = 40;
const REACTION_MS = 2400;

/* -------------------------------------------------------------------- Bloub */

export type BloubProps = {
  size?: number;
  mood?: BloubMood;
  /** Cligne des yeux et regarde autour de lui de temps en temps. */
  blinking?: boolean;
  /** Réagit au toucher : une tape le fait sursauter, trop de tapes l'énervent, une caresse le fait ronronner. */
  pokable?: boolean;
  /** Zya : corps toujours à l'encre, quelle que soit l'humeur (visage et accessoire changent). */
  ink?: boolean;
};

/**
 * Zya, le chaton compagnon de révision (Bloub reste la mascotte d'ASH ;
 * le composant garde son nom pour ne rien casser ailleurs).
 * La tête se lève, le corps se tasse ; les yeux, la bouche et l'accessoire suivent l'humeur.
 * Chaque humeur change sa couleur, son visage, son mouvement et son accessoire.
 * Mouvement réduit : la pose et l'accessoire restent, sans mouvement.
 */
export function Bloub({ size = 96, mood = 'idle', blinking = true, pokable = false, ink = false }: BloubProps) {
  const { colors, reduceMotion } = useTheme();
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const spec = reaction ? REACTIONS[reaction] : moodSpec(mood);
  // Zya garde son pelage soleil, sauf quand il s'énerve : il rougit.
  const inkBody = spec.body === 'ink' || (ink && reaction !== 'angry');
  // Le chaton de Zya est soleil au repos ; une humeur colorée garde sa couleur.
  const bodyColor = inkBody ? colors.mood.sun.fill : colors.mood[spec.body as Exclude<typeof spec.body, 'ink'>].fill;
  const accent = inkBody ? colors.ink : colors.mood[spec.body as Exclude<typeof spec.body, 'ink'>].strong;
  const featureColor = colors.bloub.body;

  const stretch = useSharedValue(0);
  const lift = useSharedValue(0);
  const tilt = useSharedValue(0);
  const squash = useSharedValue(1);
  const shake = useSharedValue(0);
  const pulse = useSharedValue(1);
  const lookX = useSharedValue(0);
  const lookY = useSharedValue(0);
  const blink = useSharedValue(0);
  const tint = useSharedValue(1);
  const fromColor = useSharedValue(bodyColor);
  const toColor = useSharedValue(bodyColor);
  const previous = useRef(bodyColor);

  // Couleur du corps : fondu de l'ancienne humeur vers la nouvelle.
  useEffect(() => {
    fromColor.value = previous.current;
    toColor.value = bodyColor;
    previous.current = bodyColor;
    tint.value = 0;
    tint.value = reduceMotion ? 1 : withTiming(1, { duration: 260 });
  }, [bodyColor, fromColor, reduceMotion, tint, toColor]);

  // Regard et clignements.
  useEffect(() => {
    const [fx, fy] = spec.look ?? [0, 0];
    lookX.value = withSpring(fx, motion.snap);
    lookY.value = withSpring(fy, motion.snap);
    if (reduceMotion) return;
    if (spec.blink && blinking) {
      const close = withTiming(1, { duration: 70, easing: Easing.in(Easing.quad) });
      const open = withTiming(0, { duration: 110, easing: Easing.out(Easing.quad) });
      blink.value = withRepeat(withSequence(withDelay(2600, close), open, withDelay(140, close), open), -1);
    } else {
      cancelAnimation(blink);
      blink.value = 0;
    }
    if (!spec.look && blinking) {
      const glance = (to: number) => withTiming(to, { duration: 240, easing: Easing.out(Easing.cubic) });
      lookX.value = withRepeat(withSequence(withDelay(1800, glance(-1)), withDelay(900, glance(0)), withDelay(2400, glance(1)), withDelay(700, glance(0))), -1);
    }
    if (spec.move === 'scan') {
      lookX.value = withRepeat(withSequence(withTiming(-1, { duration: 700 }), withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.sin) })), -1);
      lookY.value = withRepeat(withSequence(withTiming(0.2, { duration: 1800 }), withTiming(0.6, { duration: 0 })), -1);
    }
    return () => {
      cancelAnimation(blink);
      cancelAnimation(lookX);
      cancelAnimation(lookY);
    };
  }, [blink, blinking, lookX, lookY, reduceMotion, spec.blink, spec.look, spec.move]);

  // Mouvement du corps, propre à chaque humeur.
  useEffect(() => {
    const all = [stretch, lift, tilt, squash, shake, pulse];
    all.forEach((value) => cancelAnimation(value));
    stretch.value = 0;
    lift.value = 0;
    tilt.value = 0;
    shake.value = 0;
    pulse.value = 1;
    if (reduceMotion) {
      squash.value = spec.move === 'droop' ? 0.94 : 1;
      stretch.value = spec.move === 'proud' ? 18 : 0;
      tilt.value = spec.move === 'tilt' ? -8 : spec.move === 'doze' ? 5 : 0;
      return;
    }
    // Changement d'humeur : un petit tassement, comme une respiration avant de réagir.
    squash.value = withSequence(withTiming(0.94, { duration: 90 }), withSpring(1, motion.alive));
    const ease = Easing.inOut(Easing.sin);
    switch (spec.move) {
      case 'breathe':
      case 'steady':
        stretch.value = withRepeat(withTiming(4, { duration: 1800, easing: ease }), -1, true);
        break;
      case 'doze':
        stretch.value = withRepeat(withTiming(3, { duration: 2600, easing: ease }), -1, true);
        tilt.value = withSpring(6, motion.move);
        break;
      case 'hop':
        squash.value = withSequence(withTiming(0.9, { duration: 110 }), withSpring(1, motion.alive));
        lift.value = withSequence(withDelay(100, withSpring(-16, motion.bounce)), withSpring(0, motion.alive), withSpring(-6, motion.bounce), withSpring(0, motion.alive));
        stretch.value = withSequence(withDelay(100, withSpring(14, motion.bounce)), withSpring(0, motion.alive), withRepeat(withTiming(4, { duration: 1800, easing: ease }), -1, true));
        break;
      case 'party':
        lift.value = withRepeat(withSequence(withSpring(-18, motion.bounce), withSpring(0, motion.alive)), -1);
        stretch.value = withRepeat(withSequence(withSpring(12, motion.bounce), withSpring(0, motion.alive)), -1);
        tilt.value = withRepeat(withSequence(withTiming(-7, { duration: 260 }), withTiming(7, { duration: 260 })), -1, true);
        break;
      case 'pulse':
        pulse.value = withRepeat(withSequence(withTiming(1.07, { duration: 140 }), withTiming(1, { duration: 160 }), withTiming(1.05, { duration: 140 }), withDelay(500, withTiming(1, { duration: 200 }))), -1);
        break;
      case 'proud':
        stretch.value = withSequence(withSpring(22, motion.bounce), withRepeat(withTiming(18, { duration: 1600, easing: ease }), -1, true));
        lift.value = withSpring(-4, motion.move);
        break;
      case 'jump':
        stretch.value = withSequence(withSpring(20, motion.bounce), withSpring(6, motion.alive));
        lift.value = withSequence(withSpring(-12, motion.bounce), withSpring(0, motion.alive));
        break;
      case 'droop':
        squash.value = withSpring(0.92, motion.move);
        lift.value = withSpring(4, motion.move);
        tilt.value = withRepeat(withTiming(-3, { duration: 1400, easing: ease }), -1, true);
        break;
      case 'shiver':
        shake.value = withRepeat(withSequence(withTiming(-2, { duration: 50 }), withTiming(2, { duration: 50 }), withTiming(-2, { duration: 50 }), withTiming(0, { duration: 50 }), withDelay(900, withTiming(0, { duration: 0 }))), -1);
        break;
      case 'oops':
        shake.value = withSequence(withTiming(-7, { duration: 60 }), withTiming(6, { duration: 70 }), withTiming(-4, { duration: 70 }), withTiming(2, { duration: 70 }), withSpring(0, motion.snap));
        squash.value = withDelay(320, withSpring(0.94, motion.move));
        break;
      case 'tilt':
        tilt.value = withRepeat(withSequence(withTiming(-10, { duration: 700, easing: ease }), withTiming(-5, { duration: 700, easing: ease })), -1, true);
        break;
      case 'scan':
        lift.value = withRepeat(withSequence(withTiming(1.5, { duration: 900, easing: ease }), withTiming(0, { duration: 900, easing: ease })), -1);
        break;
      case 'wave':
        tilt.value = withSequence(withTiming(-9, { duration: 160 }), withTiming(9, { duration: 200 }), withTiming(-7, { duration: 200 }), withTiming(6, { duration: 200 }), withSpring(0, motion.alive));
        lift.value = withSequence(withSpring(-8, motion.bounce), withSpring(0, motion.alive));
        stretch.value = withDelay(900, withRepeat(withTiming(4, { duration: 1800, easing: ease }), -1, true));
        break;
      default:
        break;
    }
    return () => all.forEach((value) => cancelAnimation(value));
  }, [lift, pulse, reduceMotion, shake, spec.move, squash, stretch, tilt]);

  const taps = useRef<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const react = (next: Reaction) => {
    setReaction(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setReaction(null), REACTION_MS);
  };

  const poke = () => {
    haptics.tap();
    if (reduceMotion) return;
    squash.value = withSequence(withTiming(0.84, { duration: 90 }), withSpring(1, motion.alive));
    stretch.value = withSequence(withTiming(0, { duration: 90 }), withSpring(16, motion.bounce), withSpring(spec.move === 'proud' ? 18 : 0, motion.alive));
    blink.value = withSequence(withTiming(1, { duration: 60 }), withTiming(0, { duration: 160 }));
  };

  const tap = () => {
    const now = Date.now();
    taps.current = taps.current.filter((time) => now - time < TAP_WINDOW_MS).concat(now);
    if (reaction === 'angry' || taps.current.length >= TAPS_BEFORE_ANGRY) {
      taps.current = [];
      haptics.warning();
      react('angry');
      return;
    }
    poke();
  };

  const stroke = () => {
    taps.current = [];
    haptics.select();
    react('purr');
  };

  // Le responder est créé une fois : il appelle toujours la dernière version de tap/stroke.
  const handlers = useRef({ tap, stroke });
  handlers.current = { tap, stroke };
  const responder = useMemo(() => {
    let travel = 0;
    let moved = 0;
    let prev = { dx: 0, dy: 0 };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      // Une caresse ne doit pas être volée par le défilement de la page.
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        travel = 0;
        moved = 0;
        prev = { dx: 0, dy: 0 };
      },
      onPanResponderMove: (_event, g) => {
        const step = Math.hypot(g.dx - prev.dx, g.dy - prev.dy);
        prev = { dx: g.dx, dy: g.dy };
        travel += step;
        moved += step;
        if (travel >= STROKE_PX) {
          travel = 0;
          handlers.current.stroke();
        }
      },
      onPanResponderRelease: () => {
        if (moved < 12) handlers.current.tap();
      },
    });
  }, []);

  const wrapperStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: shake.value },
      { translateY: lift.value },
      { rotate: `${tilt.value}deg` },
      { scale: pulse.value },
      { scaleY: squash.value },
      { scaleX: 2 - squash.value },
    ],
  }));
  const fur = () => {
    'worklet';
    return interpolateColor(tint.value, [0, 1], [fromColor.value, toColor.value]);
  };
  const tailProps = useAnimatedProps(() => ({ stroke: fur() }));
  const bodyProps = useAnimatedProps(() => ({ fill: fur() }));
  const pawsProps = useAnimatedProps(() => ({ fill: fur() }));
  const earsProps = useAnimatedProps(() => ({ d: earsPath(stretch.value), fill: fur() }));
  const innerEarsProps = useAnimatedProps(() => ({ d: innerEarsPath(stretch.value) }));
  const headProps = useAnimatedProps(() => ({ d: headPath(stretch.value), fill: fur() }));
  const faceY = () => {
    'worklet';
    return FACE_Y - stretch.value * 0.5;
  };
  const noseProps = useAnimatedProps(() => ({ d: nosePath(FACE_X, faceY()) }));
  const whiskersProps = useAnimatedProps(() => ({ d: whiskersPath(FACE_X, faceY()) }));
  const eyesKind = spec.eyes;
  const strokeEyes = eyesKind === 'happy' || eyesKind === 'closed' || eyesKind === 'squint';
  const eyesProps = useAnimatedProps(() => ({
    d: eyesPath(eyesKind, FACE_X, faceY(), lookX.value, lookY.value, blink.value),
  }));
  const browsKind = spec.brows;
  const browsProps = useAnimatedProps(() => ({ d: browsPath(browsKind, FACE_X, faceY(), lookX.value) }));
  const mouthKind = spec.mouth;
  const strokeMouth = mouthKind === 'smile' || mouthKind === 'flat' || mouthKind === 'frown' || mouthKind === 'wavy';
  // La bouche descend un peu sous le nez.
  const mouthProps = useAnimatedProps(() => ({ d: mouthPath(mouthKind, FACE_X, faceY() + 4) }));
  const cheeksProps = useAnimatedProps(() => {
    const cy = faceY();
    return { d: ellipse(FACE_X - 40, cy + 12, 9, 6) + ellipse(FACE_X + 40, cy + 12, 9, 6) };
  });

  const outline = { stroke: colors.ink, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const body = (
    <View style={{ width: size, height: size }}>
      <Animated.View style={wrapperStyle}>
        <Svg width={size} height={size} viewBox={VIEWBOX}>
          <Path d={TAIL} fill="none" stroke={colors.ink} strokeWidth={36} strokeLinecap="round" />
          <AnimatedPath d={TAIL} fill="none" strokeWidth={18} strokeLinecap="round" animatedProps={tailProps} />
          <AnimatedPath d={BODY} {...outline} animatedProps={bodyProps} />
          <Path d={BELLY} fill={colors.bloub.face} />
          <AnimatedPath d={PAWS} {...outline} strokeWidth={8} animatedProps={pawsProps} />
          <AnimatedPath {...outline} animatedProps={earsProps} />
          <AnimatedPath fill={colors.mood.coral.fill} fillOpacity={0.55} animatedProps={innerEarsProps} />
          <AnimatedPath {...outline} animatedProps={headProps} />
          {spec.cheeks ? <AnimatedPath animatedProps={cheeksProps} fill={colors.mood.berry.fill} fillOpacity={0.55} /> : null}
          <AnimatedPath animatedProps={whiskersProps} fill="none" stroke={featureColor} strokeWidth={5} strokeLinecap="round" />
          <AnimatedPath
            animatedProps={eyesProps}
            fill={strokeEyes ? 'none' : featureColor}
            stroke={strokeEyes ? featureColor : 'none'}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {spec.brows !== 'none' ? (
            <AnimatedPath animatedProps={browsProps} fill="none" stroke={featureColor} strokeWidth={6} strokeLinecap="round" />
          ) : null}
          <AnimatedPath animatedProps={noseProps} fill={featureColor} stroke={featureColor} strokeWidth={4} strokeLinejoin="round" />
          {spec.mouth !== 'none' ? (
            <AnimatedPath
              animatedProps={mouthProps}
              fill={strokeMouth ? 'none' : featureColor}
              stroke={strokeMouth ? featureColor : 'none'}
              strokeWidth={6}
              strokeLinecap="round"
            />
          ) : null}
        </Svg>
      </Animated.View>
      <Accessory prop={spec.prop} size={size} color={accent} reduceMotion={reduceMotion} />
    </View>
  );

  if (!pokable) {
    return (
      <View accessible={false} importantForAccessibility="no-hide-descendants" pointerEvents="none">
        {body}
      </View>
    );
  }
  return (
    <View
      {...responder.panHandlers}
      hitSlop={8}
      accessible
      accessibilityRole="button"
      accessibilityLabel={t('Zya, le chaton')}
      accessibilityHint={t('Tape pour le faire réagir, caresse-le pour qu’il ronronne')}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={() => handlers.current.tap()}
    >
      {body}
    </View>
  );
}

const styles = StyleSheet.create({
  abs: { position: 'absolute' },
  dots: { flexDirection: 'row', alignItems: 'flex-end' },
});
