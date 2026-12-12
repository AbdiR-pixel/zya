# ASH — Salt & Basalt

ASH is a revision app for students: courses become cards, cards come back at the right time, and Bloub, a small companion, makes the routine feel alive. This brand system is the single reference for how ASH looks, moves and speaks. Every value here comes from the app’s code (`ash-app/src/components/ui/tokens.ts`, `src/constants/`), so what you read is what ships.

**Tagline:** *Tes cours, en cartes qui restent.* (Your courses, as cards that stick.)

## The idea

Lake Assal, in Djibouti, is the lowest point of Africa: a crust of white **salt**, black volcanic **basalt**, turquoise water, a sun that never switches off. Revising is the same slow process: knowledge settles layer after layer until it crystallises.

- **Salt and basalt** are the canvas: calm, warm, quiet. They are also the two tones of the logo.
- **The lagoon** turquoise is the action: one colour for “move forward”.
- **Moods** bring colour at the right moment: sun when you succeed, lilac when you focus, berry when you celebrate.

## Five principles

1. **Calm surface, vivid moments.** A resting screen is salt and basalt. Colour arrives with a meaning and leaves. Never two action colours on one screen.
2. **Everything comes from the logo.** Corners are one sixth of a block, always continuous; cards can show the *interlock* (a mood-coloured block peeking out at the bottom left, like the logo’s second block); round icons and avatars are the logo’s *window*.
3. **Physical and interruptible.** Feedback on touch-down, critically damped springs by default, bounce only after a gesture or a celebration. Nothing blocks a tap while it moves.
4. **Bloub is the emotion of the interface.** He speaks only to help: one sentence, one action.
5. **Legible first.** AA contrast in both themes, text that grows to 160 %, reduce-motion means fades, reduce-transparency means solid surfaces.

## Logo

The mark is two interlocking rounded squares and a round window, on a 512 grid: blocks 200 × 200 with radius 50, concave joins of radius 50, a window of radius 50 at the centre. See the **Logos** asset group.

- **Versions:** mark alone (app icon, avatar), horizontal lockup (headers, documents), stacked lockup (splash, posters), wordmark alone (when the mark is already present).
- **Colours:** ink `#16140F` on salt or light grounds; paper `#E6E2D8` on basalt or dark grounds. Nothing else: no gradient, no outline, no mood colour on the mark itself (Bloub is the one who changes colour).
- **Clear space:** half a block (one third of the mark’s width) on every side.
- **Minimum size:** mark 24 px; horizontal lockup 80 px wide.
- **Never:** stretch, rotate, recolour the window, add a shadow, put it on a busy photo, or redraw it. Use the files.

## Colour

Tokens are listed in **Tokens → Color** with a usage note each. The rules that matter:

- **canvas → card → raised** build depth; the dark theme separates them with `hairline` instead of shadows.
- **`lagoon` is the only action fill**, always with `on-lagoon` text (8.9:1). Use `lagoon-strong` when lagoon must be text.
- **Moods carry meaning, never alone.** `moss` = correct, `coral` = gentle attention, `brick` = error or delete, `sun` = joy and streak, `lilac` = focus, `sky` = information, `berry` = love and party. A mood is always paired with a word or an icon.
- **Fill / soft / strong:** fills are for shapes and Bloub; text uses the `-strong` value on `-soft`, `card` or `canvas` (all pairs pass 4.5:1, checked by `__tests__/colors-contrast.test.ts`).
- One or two mood colours per screen at most; the rest is salt and basalt.

## Typography

- **Bricolage Grotesque** (display, 600–800): a characterful grotesque with a slightly hand-made feel, warm and youthful. Tight at large sizes (−2.5 % at 40 px).
- **Figtree** (text, 400–700): geometric, soft, very legible small. Slightly open at small sizes (+0.6 % at 13 px, +6 % for eyebrows in capitals).
- **Caveat** (hand notes only): annotations in the onboarding.

The pairing was chosen in the spirit of the friendly, original grotesks of Fontshare (Satoshi, General Sans, Chillax), but from open-licensed families (SIL OFL) that can be embedded in the app and redistributed. Hierarchy comes from weight + size + leading together; never use more than three sizes on one screen. Text never scales beyond 160 %.

| Style | Use |
|---|---|
| `display` 40/42 | Home greeting, launch |
| `large-title` 32/36 | Screen titles |
| `stat` 28/32 | Numbers that matter (score, streak) |
| `study` 24/31 | The question on a study card |
| `section-title` 22/28 | Section headers |
| `card-title` 18/24 | Card titles |
| `body` 16/24 | Reading text (minimum for paragraphs) |
| `body-sm` 15/22 | Secondary paragraphs |
| `button` 16/20 bold | Button labels |
| `caption` 13/18 | Help, metadata |
| `eyebrow` 12/16 caps | Small labels above titles (DATE, ANSWER) |

## Shape, space and depth

- **Grid of 4:** `space-1` … `space-12`. Screen gutter `space-4`, between sections `space-6`.
- **Radii** follow the logo’s ratio (corner = side / 6): cards `radius-lg`, study cards `radius-xxl`, buttons and icon buttons `radius-full`. Always `borderCurve: 'continuous'` on iOS.
- **Interlock:** one or two cards per screen may show a mood block behind them (7 px offset, bottom left): the day card (sun when a streak is alive, moss when the goal is met), the study card (lilac), empty states (sun).
- **Depth:** `shadow-soft` for cards, `shadow-raised` for lifted cards, `shadow-floating` for the tab bar. Large surfaces read as thicker.
- **Glass:** the tab bar and bottom action bar are frosted glass (`glass` over a blur, bright top edge). With “reduce transparency” or on Android they are solid `raised`.

## Motion

Springs are specified like Apple’s fluid interfaces: a damping ratio (1 = no overshoot) and a response in seconds (`src/constants/motion.ts`).

| Name | Damping | Response | Use |
|---|---|---|---|
| press | 1.0 | 0.15 s | Button down and up (scale 0.96–0.97) |
| snap | 1.0 | 0.30 s | Tabs, sliding selectors, switches |
| move | 1.0 | 0.40 s | Movements, progress bars |
| sheet | 0.8 | 0.30 s | Cards and sheets thrown by a gesture |
| bounce | 0.7 | 0.35 s | Celebrations |
| alive | 0.55 | 0.40 s | Bloub only |

Rules: react on touch-down; start every animation from the value on screen; hand the finger’s velocity to the spring when a gesture ends; choose the landing side from the projected momentum, not the release position; enter and leave along the same path; animate only transform and opacity. Reduce motion: everything becomes a 100–200 ms fade, nothing is removed.

## Bloub

Bloub is the logo brought to life. His body is the two blocks (they stretch apart, squash, lean), his face lives in the window: eyes, eyebrows, mouth, cheeks. He has sixteen moods (see the **Bloub** asset group):

| Mood | When | Colour |
|---|---|---|
| idle | resting, loading | ink |
| happy · hello | good moments, mornings | ink |
| success · proud | correct answer, goal reached | moss · sun |
| party · love | streak grows, badge, three right in a row | berry |
| curious · thinking · reading · focused | empty state, AI working, studying | sky · lilac · ink · lilac |
| surprised | something new | sun |
| sleepy | late at night | lilac |
| worried · sad · failed | streak at risk, weak score, wrong answer | coral · sky · coral |

**Do:** let him say one useful sentence with one action; let him react when tapped; keep him gentle when things go wrong (sad, never angry). **Don’t:** use him as decoration on every screen, make him speak in long paragraphs, change his shape, or show him smaller than 40 px (his face becomes unreadable).

## Iconography

One family: **UIcons Rounded** by Flaticon, regular for inactive, fill for active or earned. 24 px in buttons, 20–22 px in bars, always with an accessible label that names the action (“Close”, not “cross”). Attribution to Flaticon is shown in Settings › About.

## Voice and tone

ASH speaks French first (English second), uses *tu*, short sentences and concrete verbs. It encourages, never blames, and never invents.

| Instead of | Write |
|---|---|
| Erreur : opération échouée. | La sauvegarde a échoué. Réessaie. |
| Vous n’avez aucune matière. | Tu n’as encore aucune matière. Ajoute ton premier cours. |
| Mauvaise réponse ! | Pas cette fois. Cette carte reviendra demain. |
| Génération IA en cours… | Bloub lit ton cours. |

Numbers are concrete (“3 cartes t’attendent”), errors say what to do next, and AI content is always labelled (“Cartes écrites par l’IA · relis-les avant de les garder”).

## Accessibility

Text contrast ≥ 4.5:1 in both themes (3:1 for 24 px+ and non-text UI); touch targets ≥ 48 px; results never shown by colour alone; text up to 160 %; reduce motion and reduce transparency honoured; every icon button labelled; Bloub hidden from screen readers unless he is tappable.

## Assets

- **Logos:** marks, wordmark, lockups (ink and paper), clear-space guide.
- **Bloub:** sixteen moods as SVG, plus a presentation sheet.
- **AppIcons:** iOS icon, Android adaptive and monochrome icons, native splash images.
- **Store:** Google Play feature graphic, social card.

## Consuming

In the app, never hard-code a value: import roles from `@/constants/colors` (palette and moods), `@/constants/typography`, `@/constants/spacing` and `@/constants/motion`, and build screens from `@/components/kit` (Button, Surface with `interlock`, Glass, Segmented, FloatingTabBar, ProgressBar, Enter) and `@/components/brand` (Logo, Bloub, BuddyCard). Icons regenerate with `node scripts/brand-assets.cjs`.
