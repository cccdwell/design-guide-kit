# Stats — weekly insights
> ID: `stats` · Group: Core
> Function: `StatsPage` · Line: 667
> Stack: Expo / React Native

## 1. Purpose
A calm, reflective weekly view — **not** a gamified one. It surfaces total focus time, a
quiet by-day bar chart, a gentle streak, and a where-the-time-went breakdown. It reports;
it never pushes. There is no goal line, no "you're behind," no badges, no confetti, no
leaderboard. Per the design guide: *"Stats reflect, they don't rank. Focus is not a
performance."* Days missed dim, they don't break anything — there is nothing to lose, only
to notice.

## 2. Layout
Order top to bottom inside a `PhoneFrame`: fixed **Header**, then a scrolling column
(`flex: 1`, `overflowY: 'auto'`, `padding: '12px 24px 16px'`, `gap: 16`), then the shared
`TabBar`. All cards use `className="card"`, `background: C.surface`, `border: 1px solid
C.border`. Section eyebrows are `F.mono`, `12px`, `C.textMuted`, `letterSpacing: '.06em'`.

### Header (`padding: '8px 24px 4px'`)
| Element | Copy (VERBATIM) | Token / size |
|---|---|---|
| `h1` | `This week` | `F.heading`, `28px`, weight `600`, `C.textPrimary` |
| `p` | `Jun 16 – Jun 22` | `F.body`, `14px`, `C.textSecondary`, `marginTop: 4` |

### Total focus time (card, `padding: 20`)
| Element | Copy (VERBATIM) | Token / size |
|---|---|---|
| Eyebrow | `TOTAL FOCUS` | `F.mono`, `12px`, `C.textMuted`, `letterSpacing: '.06em'` |
| Hours number | `{totalHours}` | `F.heading`, `44px`, weight `600`, `C.textPrimary`, `lineHeight: 1` |
| Hours unit | `h` | `F.body`, `18px`, `C.textSecondary` |
| Minutes number | `{totalRemMin}` | `F.heading`, `44px`, weight `600`, `C.textPrimary`, `marginLeft: 6` |
| Minutes unit | `m` | `F.body`, `18px`, `C.textSecondary` |
| Sub-line | `across {activeDays} days · {SESSIONS.length} blocks` | `F.body`, `13px`, `C.textMuted`, `marginTop: 6` |

Number row: `display: flex`, `alignItems: 'baseline'`, `gap: 4`, `marginTop: 6`.

### Weekly bar chart (card, `padding: '20px 18px 16px'`)
- Eyebrow `BY DAY` (`marginBottom: 16`).
- Bars row: `display: flex`, `alignItems: 'flex-end'`, `justifyContent: 'space-between'`,
  `gap: 8`, `height: 140`. One column per `WEEK_STATS` entry (`flex: 1`, `gap: 8`,
  `justifyContent: 'flex-end'`).
- **The bar:** `width: '100%'`, `maxWidth: 26`, `borderRadius: 8`, `height:
  Math.max(h, 4)`. Fill: `d.minutes === 0 ? C.border : (isToday ? C.primary : C.accent)`.
- **Bar height (computed):** `const h = Math.round((d.minutes / maxMinutes) * 110)` where
  `maxMinutes = Math.max(...WEEK_STATS.map(d => d.minutes), 1)`. Zero-minute days still show
  a `4px` stub via `Math.max(h, 4)`.
- **Day label:** `d.label` ("M","T","W"…), `F.mono`, `12px`; `isToday ? C.primary :
  C.textMuted`.
- `isToday` = `d.day === "Thu"` (current day highlight). See §3 for production note.

### Focus by kind of work (card, `padding: '20px 18px'`)
- Eyebrow `WHERE IT WENT` (`marginBottom: 14`). Rows column `gap: 14`.
- Per `TAG_TOTALS` entry: a label row (`justifyContent: 'space-between'`, `alignItems:
  'baseline'`, `marginBottom: 6`) above a proportion bar.

| Element | Copy (VERBATIM) | Token / size |
|---|---|---|
| Tag name | `{t.tag}` | `F.body`, `14px`, weight `500`, `C.textPrimary` |
| Tag detail | `` {Math.floor(t.minutes/60)}h {t.minutes%60}m · {t.blocks} {t.blocks === 1 ? 'block' : 'blocks'} `` | `F.mono`, `12px`, `C.textMuted` |

- **Proportion track:** `height: 6`, `borderRadius: 999`, `background: C.bg`,
  `overflow: 'hidden'`.
- **Proportion fill:** `width: ${pct}%`, `height: '100%'`, `borderRadius: 999`,
  `background: C.accent`, `transition: 'width .4s ease'`, where
  `const pct = Math.round((t.minutes / totalMinutes) * 100)`.

### Current streak (card, `padding: 20`, `display: flex`, `alignItems: 'center'`, `gap: 16`)
| Element | Copy (VERBATIM) | Token / size |
|---|---|---|
| Glyph tile | `✦` | `52×52`, `borderRadius: 16`, `background: C.bg`, `border: 1px solid C.border`, `fontSize: 24`, `C.warning` |
| Title | `4-day streak` | `F.heading`, `20px`, weight `500`, `C.textPrimary` |
| Sub-line | `Days with at least one block. Gentle, not a chain to protect.` | `F.body`, `13px`, `C.textSecondary`, `marginTop: 2` |

### Jump to the day's sessions (CTA)
- Shared `Button variant="ghost"`, override `border: 1px solid C.border`.
- Copy (VERBATIM): `View today's sessions →`
- `onClick` → `onNavigate('sessions')`.

### Bottom tab bar
- Shared `TabBar active="stats" onNavigate={onNavigate}` — see shared-components spec; do
  not re-describe.

## 3. State
- **Current week** is the only thing shown (header reads `This week` / `Jun 16 – Jun 22`).
  No week navigation exists in the wireframe; the displayed range is the active week.
- **Selected / current day:** the wireframe hardcodes `isToday = d.day === "Thu"`. In
  production, derive "today" from the device date (the weekday of `new Date()`), not a
  literal. There is no persisted *tapped*-day selection in the wireframe; adding tap-to-
  filter (§5) introduces a transient `selectedDay` that routes to Sessions rather than
  re-rendering this screen.
- All headline numbers are **derived**, never stored — see §4.

## 4. Data
From `data.ts`:

| Array | Shape | Used for |
|---|---|---|
| `WEEK_STATS` | `{ day: string, minutes: number, label: string }` (7 entries, Mon–Sun) | bar chart, total, active days |
| `TAG_TOTALS` | `{ tag: string, minutes: number, blocks: number }` | where-it-went breakdown |
| `SESSIONS` | `{ id, day, label, minutes, when, tag }` | `SESSIONS.length` in the sub-line |

Derivations (compute at render):
```
totalMinutes = WEEK_STATS.reduce((s, d) => s + d.minutes, 0)   // 520
totalHours   = Math.floor(totalMinutes / 60)                   // 8
totalRemMin  = totalMinutes % 60                               // 40
maxMinutes   = Math.max(...WEEK_STATS.map(d => d.minutes), 1)  // 165 (chart scale)
activeDays   = WEEK_STATS.filter(d => d.minutes > 0).length    // 5
```
- **Bar height:** `Math.round((d.minutes / maxMinutes) * 110)`, floored to `4px` min.
- **Tag share:** `Math.round((t.minutes / totalMinutes) * 100)` → fill width %.
- Replace these arrays with real persisted session aggregates; keep the exact shapes and
  formulas so the math and copy interpolation hold.

## 5. Interactions
| Trigger | Behavior |
|---|---|
| Tap a day bar | Navigate to Sessions filtered to that day (`onNavigate('sessions', { day })`). Not wired in the wireframe — add per the data flow above; honor 44px target (§7). |
| Tap "View today's sessions →" | `onNavigate('sessions')`. |
| Tap a tab in `TabBar` | `onNavigate(tabId)` (shared component). |
| Card hover (web) | `.card` lifts `translateY(-2px)` + soft shadow (`.2s ease`). |

- **Bar-grow animation:** each bar transitions `height .4s ease`; each tag fill transitions
  `width .4s ease`. Bars grow up from the baseline (column is `justifyContent: 'flex-end'`).
  No bounce, spring, flash, or celebratory motion — completion is a quiet fill, never
  confetti.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, drop the height/width
  transitions so bars and fills appear at final size instantly. Numbers and labels carry
  the meaning; motion is never required to read the chart.

## 6. States & edge cases
| Case | Behavior |
|---|---|
| Empty week (new user) | `WEEK_STATS` all `0` → all bars render the `4px` `C.border` stub; `totalMinutes = 0`. **Guard the tag-share divide:** `totalMinutes === 0` ⇒ `pct = 0` (avoid `NaN`). `maxMinutes` already floors to `1`. Total reads `0h 0m`, `across 0 days · 0 blocks`. Streak shows `0-day streak`. Keep the calm framing; no "get started" nag. |
| Single day of data | That day's bar is full height (it equals `maxMinutes`); others are stubs. Totals/percent compute normally. |
| Streak at 0 | Show `0-day streak`; same sub-line copy. Never present 0 as failure or use `C.error`. |
| No tags this week | `TAG_TOTALS` empty → render the card with no rows (or omit). Do not show a placeholder ranking. |

## 7. Accessibility
- **Chart for screen readers:** the bar row is decorative as drawn; expose a text
  equivalent — e.g. label the chart region and give each bar an accessible label like
  `"{d.day}: {minutes} minutes"`. State (today vs. other vs. empty) must not rely on color
  alone — pair the today bar with its `C.primary` label text and/or an accessible name.
- **Contrast:** primary text `13.9:1`, secondary `6.4:1` (WCAG AA). `C.textMuted` is for
  large/decorative text only — keep it on eyebrows and the chart's day letters, never on
  body-size essential copy.
- **Touch targets:** every tappable element ≥ 44×44px. The ghost CTA inherits `Button`'s
  `14px 18px` padding (48px min-height). If day bars become tappable, expand the hit area to
  44px even though the visual bar is `maxWidth: 26`.
- **Reduced motion:** honor `prefers-reduced-motion` (§5); meaning never depends on motion.
- **Color semantics:** sage (`C.accent`) = neutral/done bars, amber (`C.primary`) = today,
  muted (`C.border`) = empty. Never red — nothing here is a failure.

## 8. Build notes
- **Strip `<Annotation>`** — delete the bar-chart annotation block entirely; it is a review
  note, not user copy. Do not carry its text into the spec or JSX.
- **Strip the review switcher / page tabs** — production uses real routing (Expo Router).
  The product's real navigation is the shared `TabBar` inside this page.
- **Reuse shared components:** `PhoneFrame`, `Button` (ghost variant), `TabBar`. Do not
  reinvent them.
- **Tokens only:** reference `C.*` / `F.*` by name; never hardcode a hex.
- **Deliberately non-competitive — this is a product principle.** No confetti, badges,
  leaderboards, goal lines, or "you beat yesterday" framing. The streak is a gentle rhythm,
  not a chain to protect. Keep it that way; do not add gamification.
- **Stack:** Expo / React Native — map web CSS to RN equivalents (e.g. `overflowY: 'auto'`
  → a `ScrollView`; `transition` → `Animated`/Reanimated with reduced-motion gating; `.card`
  hover lift is web-only and can be dropped on native).
