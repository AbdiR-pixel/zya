# ASCII reveal (signature loading effect)

Inspiration: https://quanhoangindex.github.io/ascii-reveal/ — described as a React loading effect that decodes text, images and cards into place through a character grid. The page states no licence and no code was available to me, and it targets the web DOM. **Do not copy or install it.** Re-implement the idea from scratch in React Native (own code, no licence issue). If the author later publishes a licensed package, re-evaluate.

## Where to use it (and only there)
- Loading / file-processing states (PDF import, exam generation) — in place of a plain spinner or alongside the thinking-orb loader.
- Onboarding titles and the first screen of a session.
- Never on lists, buttons, form fields, body text or anything the user must read quickly.

## Behavior
- Characters resolve left→right (or by random order) from a small symbol set (`. : / # 0 1`) to the final text, monospace-looking via fixed-width cells.
- Duration: 400–600 ms max for a title; loaders loop with a calm cadence. This is an explicit exception to the 200 ms interaction rule because it is a decorative reveal, not an interaction response; the user must never wait on it (content is already readable/tappable underneath or the effect is skippable).
- 60 fps: update at ~30 ticks/s from a Reanimated shared value; no per-frame React state; cap at ~120 cells.
- Black & white only, same tokens as the rest of the theme.

## Accessibility
- The real text is always the accessibility label (`accessibilityLabel={finalText}`); the scrambled glyphs are never read aloud (`importantForAccessibility` on the decoy layer = no).
- Reduce Motion on → show final text immediately, no animation.
- Contrast of the final text follows the normal rules.

## Implementation sketch (TypeScript, no extra library)
- `src/components/motion/AsciiReveal.tsx`: props `text`, `duration=500`, `charset`, `onDone`.
- Pure helper `scramble(text, progress, seed)` in `src/lib/ascii-reveal.ts` (unit-tested: progress 0 → all symbols except spaces; 1 → exact text; deterministic with seed).
- Rendered with one `<Text>` per line, font with tabular/mono feel (Inter tabular-nums or system mono).
