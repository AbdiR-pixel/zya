import type { Icon as AppIcon } from '@/components/icons'
import * as React from "react"
import {
  type LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native"
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useHaptics } from "@/components/primitives/haptics"
import * as TabsPrimitive from "@/components/primitives/tabs"
import { resolveStyle } from "@/components/primitives/use-render"
import { Icon } from "@/components/ui/icon"
import { ScreenContext } from "@/components/ui/screen"
import { Text, TextStyleContext } from "@/components/ui/text"
import { fontSize, radius, shadow, useTheme } from "@/components/ui/theme"

type TabBarBadgeValue = number | string | boolean

/** Espace visible sous la barre, en plus de la zone système propre à chaque téléphone. */
const BOTTOM_GAP = 14
/** Sans zone système (ancien téléphone, boutons physiques), la barre reste décollée du bord. */
const MIN_BOTTOM_GAP = 20
const LIST_PADDING = 4
const LIST_BORDER = 1
/** Glissement de la pastille : rapide, avec un léger dépassement. Maquette dans Figma. */
const SLIDE = {
  stiffness: 420,
  damping: 30,
  mass: 1,
  reduceMotion: ReduceMotion.System,
}
const POP = {
  stiffness: 520,
  damping: 18,
  mass: 1,
  reduceMotion: ReduceMotion.System,
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: 16, paddingTop: 8 },
  indicator: {
    position: "absolute",
    top: LIST_PADDING,
    bottom: LIST_PADDING,
    left: LIST_PADDING,
    borderRadius: radius.full,
  },
  list: {
    flexDirection: "row",
    borderRadius: radius.full,
    borderWidth: LIST_BORDER,
    padding: LIST_PADDING,
    alignItems: "stretch",
    ...shadow.sm,
  },
  item: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: radius.full,
    minHeight: 48,
  },
  label: { ...fontSize.sm, fontWeight: "600" },
  iconWrap: { position: "relative" },
  dot: {
    position: "absolute",
    top: -2,
    end: -4,
    width: 10,
    height: 10,
    borderRadius: radius.full,
    borderWidth: 2,
  },
  badge: {
    position: "absolute",
    top: -6,
    end: -12,
    height: 18,
    minWidth: 18,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    borderWidth: 2,
    paddingHorizontal: 4,
  },
  badgeText: { ...fontSize.xs, fontWeight: "600" },
})

function withAlpha(hex: string, alpha: number) {
  const value = Number.parseInt(hex.slice(1), 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

function badgeText(badge: TabBarBadgeValue | undefined) {
  if (badge === undefined || badge === false || badge === true) return undefined
  if (typeof badge === "number") {
    if (badge <= 0) return undefined
    return badge > 99 ? "99+" : String(badge)
  }
  return badge.length > 0 ? badge : undefined
}

function TabBar({
  onValueChange,
  style,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const haptics = useHaptics()
  const insets = useSafeAreaInsets()
  const screen = React.useContext(ScreenContext)
  const consumed = screen?.edges.includes("bottom") ? insets.bottom : 0
  const paddingBottom = Math.max(
    MIN_BOTTOM_GAP,
    insets.bottom - consumed + BOTTOM_GAP
  )
  return (
    <TabsPrimitive.Root
      style={(state) => [
        styles.root,
        { paddingBottom },
        resolveStyle(style, state) as ViewStyle,
      ]}
      onValueChange={(value, details) => {
        onValueChange?.(value, details)
        if (!details.isCanceled) haptics.selection()
      }}
      {...props}
    />
  )
}

/** Pastille sous l'onglet actif : elle glisse d'un onglet à l'autre et s'étire un instant en chemin. */
function TabBarIndicator({
  index,
  itemWidth,
}: {
  index: number
  itemWidth: number
}) {
  const { colors } = useTheme()
  const x = useSharedValue(index * itemWidth)
  const stretch = useSharedValue(1)
  const placed = React.useRef(false)

  React.useEffect(() => {
    if (itemWidth <= 0) return
    const target = index * itemWidth
    if (!placed.current) {
      placed.current = true
      x.value = target
      return
    }
    x.value = withSpring(target, SLIDE)
    stretch.value = withSequence(
      withTiming(1.16, { duration: 90, reduceMotion: ReduceMotion.System }),
      withSpring(1, SLIDE)
    )
  }, [index, itemWidth, stretch, x])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { scaleX: stretch.value }],
  }))

  if (itemWidth <= 0) return null
  return (
    <Animated.View
      accessible={false}
      pointerEvents="none"
      style={[
        styles.indicator,
        { width: itemWidth, backgroundColor: colors.accent },
        animatedStyle,
      ]}
    />
  )
}

function TabBarList({
  style,
  activeIndex = 0,
  count = 0,
  children,
  onLayout,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  activeIndex?: number
  count?: number
}) {
  const { colors, isDark } = useTheme()
  const [width, setWidth] = React.useState(0)
  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width)
    onLayout?.(event)
  }
  const inner = width - 2 * (LIST_PADDING + LIST_BORDER)
  return (
    <TabsPrimitive.List
      onLayout={handleLayout}
      style={(state) => [
        styles.list,
        {
          borderColor: withAlpha(colors.foreground, isDark ? 0.1 : 0.05),
          backgroundColor: colors.card,
        },
        resolveStyle(style, state) as ViewStyle,
      ]}
      {...props}
    >
      {count > 0 ? (
        <TabBarIndicator
          index={activeIndex}
          itemWidth={inner > 0 ? inner / count : 0}
        />
      ) : null}
      {children}
    </TabsPrimitive.List>
  )
}

/** Icône d'onglet : pleine et petit rebond quand l'onglet devient actif, contour sinon. */
function TabBarIcon({ icon, color, active }: { icon: AppIcon; color: string; active: boolean }) {
  const scale = useSharedValue(1)
  const wasActive = React.useRef(active)

  React.useEffect(() => {
    if (active && !wasActive.current) {
      scale.value = withSequence(
        withTiming(0.82, { duration: 70, reduceMotion: ReduceMotion.System }),
        withSpring(1, POP)
      )
    }
    wasActive.current = active
  }, [active, scale])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  return (
    <Animated.View style={animatedStyle}>
      <Icon
        as={icon}
        size={24}
        color={color}
        weight={active ? "fill" : "regular"}
      />
    </Animated.View>
  )
}

function TabBarBadge({ badge }: { badge: TabBarBadgeValue }) {
  const { colors } = useTheme()
  const text = badgeText(badge)
  if (badge === true) {
    return (
      <View
        style={[
          styles.dot,
          { backgroundColor: colors.destructive, borderColor: colors.card },
        ]}
      />
    )
  }
  if (text === undefined) return null
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: colors.destructive, borderColor: colors.card },
      ]}
    >
      <Text
        style={[styles.badgeText, { color: colors.primaryForeground }]}
        numberOfLines={1}
      >
        {text}
      </Text>
    </View>
  )
}

function TabBarItem({
  icon,
  badge,
  style,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Tab> & {
  icon?: AppIcon
  badge?: TabBarBadgeValue
}) {
  const { colors } = useTheme()
  const text = badgeText(badge)
  return (
    <TabsPrimitive.Tab
      style={(state) => [
        styles.item,
        state.disabled && { opacity: 0.5 },
        resolveStyle(style, state) as ViewStyle,
      ]}
      accessibilityValue={text === undefined ? undefined : { text }}
      render={(renderProps, state) => {
        let color = colors.mutedForeground
        if (state.active) color = colors.primaryStrong
        const { style: baseStyle, ...rest } = renderProps
        return (
          <TextStyleContext.Provider value={{ ...styles.label, color }}>
            <Pressable
              {...rest}
              style={({ pressed }) => [baseStyle, pressed && { opacity: 0.8 }]}
            >
              {icon || badge !== undefined ? (
                <View style={styles.iconWrap}>
                  {icon ? (
                    <TabBarIcon icon={icon} color={color} active={state.active} />
                  ) : null}
                  {badge !== undefined ? <TabBarBadge badge={badge} /> : null}
                </View>
              ) : null}
              {typeof children === "string" || typeof children === "number" ? (
                <Text numberOfLines={1}>{children}</Text>
              ) : (
                children
              )}
            </Pressable>
          </TextStyleContext.Provider>
        )
      }}
      {...props}
    />
  )
}

export type { TabBarBadgeValue }
export { TabBar, TabBarItem, TabBarList }
