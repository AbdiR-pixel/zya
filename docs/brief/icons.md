# Icons

## Rules
- One family (or one pack) per app. Never mix stroke weights or corner styles.
- Format: SVG, rendered with `react-native-svg` through one `<Icon name=… />` component (`src/components/ui/icon.tsx`). Colors come from theme tokens (`currentColor`-style prop), never hard-coded.
- Sizes: 20 / 24 / 28 only. Tap target ≥ 44×44 even if the glyph is 24.
- Every icon-only button has `accessibilityLabel` + `accessibilityRole="button"`. Decorative icons: `accessible={false}`.
- Tab bar: icon + short text label; active state differs by more than color (filled vs outline, or weight).

## Sources, in order
1. The user's preferred set. Currently: **Iconly** (name given by the user). Check its exact licence for the pack/plan in use before shipping; do not assume it is free for commercial apps.
2. **Flaticon** (https://www.flaticon.com): large catalog, licence depends on plan.
3. **Phosphor** (MIT, bundled by suiss/ui): safe default and fallback.

## Flaticon licence (summary of its published terms, checked Nov 2026 — re-check before shipping, not legal advice)
- Free plan: commercial use allowed **only with attribution**. For apps, credit in the app's credits screen or the store description. Wording given by the licence page: "Designed by Magnific" (link www.magnific.com), plus the author credit shown on each icon's download page.
- Premium / Premium+ / Pro: no attribution required.
- All plans: no resale or redistribution of the files, no public repo containing the raw icon files for others to download, no use inside a logo or trademark, no sublicensing.
- A single-icon licence covers that icon; a pack licence covers that pack. Licence PDFs are available only while subscribed → download and keep them.
- Practical consequence: if the project repo is public, keep raw Flaticon files out of it (or use a paid plan and a private repo).

## Workflow
1. Pick one pack, download SVGs, strip hard-coded fills, normalize viewBox.
2. Convert to TS components or a single path map.
3. Record each icon in `THIRD_PARTY.md`: name, author, source URL, plan (free/premium), date, attribution text.
4. Add the attribution line to a "Crédits" screen (reachable from Settings) if any free-plan asset is used.
5. Alt text/labels in French by default.
