import * as React from "react"
import { type GestureResponderEvent, StyleSheet } from "react-native"
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated"
import * as SwitchPrimitives from "@/components/primitives/switch"
import { type ThemeColors, useTheme } from "@/components/ui/theme"

type SwitchSize = "default" | "sm"

const HIT_SLOP = { top: 10, bottom: 10, left: 12, right: 12 }

/**
 * Interrupteur de la maquette ASH : 46 × 28, coins de 14, bordure d'encre de 2 px dans les deux
 * états, 3 px de marge ; allumé = encre, éteint = #E2DCCF ; pastille blanche de 18.
 * (`size` reste accepté pour les anciens appels, la taille est unique.)
 */
const KNOB = 18
const TRAVEL = 46 - 2 * 2 - 3 * 2 - KNOB

const TIMING = {
  duration: 200,
  easing: Easing.bezier(0.32, 0.72, 0, 1),
  reduceMotion: ReduceMotion.System,
}

const styles = StyleSheet.create({
  root: {
    flexShrink: 0,
    flexDirection: "row",
    alignItems: "center",
    width: 46,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    padding: 3,
  },
  thumb: { width: KNOB, height: KNOB, borderRadius: 9, backgroundColor: "#FFFFFF" },
})

function trackColors(checked: boolean, colors: ThemeColors) {
  return { borderColor: colors.foreground, backgroundColor: checked ? colors.foreground : colors.border }
}

function SwitchThumb() {
  const { state } = SwitchPrimitives.useRootContext()
  const travel = state.checked ? TRAVEL : 0
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withTiming(travel, TIMING) }],
  }))
  return <SwitchPrimitives.Thumb style={styles.thumb} render={<Animated.View style={animatedStyle} />} />
}

function Switch({
  style,
  size: _size = "default",
  invalid,
  onPressIn,
  onPressOut,
  ...props
}: React.ComponentProps<typeof SwitchPrimitives.Root> & {
  size?: SwitchSize
  invalid?: boolean
}) {
  const { colors } = useTheme()
  return (
    <SwitchPrimitives.Root
      style={(state) => [
        styles.root,
        trackColors(state.checked, colors),
        invalid && !state.disabled && { borderColor: colors.destructive },
        state.disabled && { opacity: 0.5 },
        typeof style === "function" ? style(state) : style,
      ]}
      hitSlop={HIT_SLOP}
      onPressIn={(event: GestureResponderEvent) => onPressIn?.(event)}
      onPressOut={(event: GestureResponderEvent) => onPressOut?.(event)}
      {...props}
    >
      <SwitchThumb />
    </SwitchPrimitives.Root>
  )
}

export type { SwitchSize }
export { Switch }
