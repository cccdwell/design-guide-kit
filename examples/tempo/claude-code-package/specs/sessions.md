# Sessions — history log

> ID: `sessions` · Group: Core · Component: `SessionsPage` · Wireframe L559
> Tab: `sessions` (glyph `☰`) in the shared `TabBar`.

## 1. Purpose

A reverse-chronological log of completed focus blocks, grouped by day. It exists for
calm review, never gamification: no streaks, badges, ranking, or confetti live here
(see design rule 2 — "Stats reflect, they don't rank"). Sessions are **auto-logged on
completion** — there is no manual "add" action on this screen.

## 2. Layout

Top → bottom: Header · Day-grouped session list (or Empty state) · shared `TabBar`.
Root is a `PhoneFrame` column; the list region is the only scroll area.

### 2.1 Header — `padding: 8px 24px 12px`

| Element | Copy (VERBATIM) | Font | Size / weight | Color |
|---|---|---|---|---|
| Title `<h1>` | `Sessions` | `F.heading` | 28 / 600 | `C.textPrimary` |
| Subtitle `<p>` (populated) | `Your finished focus blocks, newest first` | `F.body` | 14 | `C.textSecondary`, `marginTop: 4` |
| Subtitle `<p>` (empty) | `Nothing logged yet` | `F.body` | 14 | `C.textSecondary`, `marginTop: 4` |

Subtitle copy is conditional on the empty flag (§3); both strings ship.

### 2.2 Session list — scroll region `flex: 1`, `overflowY: auto`, `padding: 4px 24px 16px`

Day groups stack in a column with `gap: 18`. `dayOrder` (unique `day` values in array
order) drives the sequence; rows within a day keep array order.

**Day header** — `display: flex`, `justify-content: space-between`, `align-items: baseline`, `marginBottom: 8`:

| Element | Content | Font | Size | Color | Extras |
|---|---|---|---|---|---|
| Day label | the `day` string (e.g. `Today`, `Yesterday`, `Mon, Jun 16`) | `F.mono` | 12 | `C.textSecondary` | `letterSpacing: .06em`, `textTransform: uppercase` |
| Day total | `{h}h {m}m` from summed `minutes` (e.g. `1h 15m`) | `F.mono` | 12 | `C.textMuted` | computed: `Math.floor(total/60)`h `total%60`m |

**Session row** — `<button>` `className="card btn"`, rows stacked with `gap: 8`:

| Property | Value |
|---|---|
| Background | `C.surface` |
| Border | `1px solid C.border` |
| Radius | `16px` (from `.card`) |
| Padding | `14px 16px` |
| Layout | `display: flex`, `align-items: center`, `gap: 12`, `textAlign: left` |
| Hover | `.card` lift: `translateY(-2px)` + diffuse shadow; `.btn:active` `scale(.98)` |

Row contents, left → right:

| Slot | Element | Content | Font | Size / weight | Color | Extras |
|---|---|---|---|---|---|---|
| Minutes badge | `<div>` `width:46`, `flexShrink:0`, centered | `s.minutes` (number) | `F.mono` | 18 / 500 | `C.primary` | — |
| | `<div>` under it | `min` | `F.mono` | 10 | `C.textMuted` | — |
| Task + time | `<div>` `flex:1`, `minWidth:0` | `s.label` | `F.body` | 15 / 500 | `C.textPrimary` | truncates: `overflow:hidden` + `textOverflow:ellipsis` + `whiteSpace:nowrap` |
| | `<div>` under it | `s.when` (e.g. `9:10am`) | `F.mono` | 12 | `C.textMuted` | `marginTop: 2` |
| Tag | shared `Tag` component | `s.tag` (e.g. `Writing`) | `F.mono` | 11 | `C.accent` | `1px solid C.border`, radius 6, `padding 2px 8px`, `whiteSpace:nowrap` |

### 2.3 Empty state — fills scroll region (`height: 100%`), centered column, `gap: 16`, `padding: 40px 8px`

| Element | Copy (VERBATIM) | Font | Size / weight | Color | Extras |
|---|---|---|---|---|---|
| Icon tile | `◷` | — | 32 | `C.textMuted` | `72×72`, radius 20, bg `C.surface`, `1px solid C.border`, centered |
| Heading `<h2>` | `No sessions yet` | `F.heading` | 20 / 500 | `C.textPrimary` | — |
| Body `<p>` | `Finish your first focus block and it will quietly appear here.` | `F.body` | 14 | `C.textSecondary` | `maxWidth: 220`, `lineHeight: 1.5` |
| CTA | shared `Button variant="secondary"` → `Start a block` | `F.body` | 16 | `C.textPrimary` on `C.surface` | wrapped in `width: 180` box, `marginTop: 4`; navigates to `timer` |

## 3. State

| State | Local state | Source |
|---|---|---|
| Populated | `empty === false` | `SESSIONS` length > 0 (default) |
| Empty (new user) | `empty === true` | no logged sessions |

In the wireframe the boolean is driven by a `Chip` pair review aid (`Populated` /
`Empty (new user)`). **Strip that switcher in production** (§8) — derive `empty` from
the real data: `sessions.length === 0`.

**Filter / arriving from Stats:** Stats has a `Button variant="ghost"` → `View today's
sessions →` that calls `onNavigate('sessions')`. In the wireframe this is plain
navigation with no day param. In production, route it with a day filter (e.g.
`/sessions?day=today`) so the list opens scrolled/filtered to that day group. No filter
UI is rendered on this screen itself.

## 4. Data

`SESSIONS` from `data.ts` (replace with an API call in production):

```ts
{ id: number, day: string, label: string, minutes: number, when: string, tag: string }
```

| Field | Meaning | Example |
|---|---|---|
| `id` | stable key | `1` |
| `day` | group label, also the section header | `"Today"`, `"Yesterday"`, `"Mon, Jun 16"` |
| `label` | task name (the focused work) | `"Draft the Q3 narrative"` |
| `minutes` | block length, drives badge + day total | `50` |
| `when` | start/finish time of day | `"9:10am"` |
| `tag` | kind of work, shown in `Tag` | `"Writing"` |

**Grouping** — reduce over `SESSIONS` keyed by `day` (preserves array order = reverse
chron); `dayOrder = [...new Set(SESSIONS.map(s => s.day))]`. Day total = sum of
`minutes` in the group, rendered `{Math.floor(total/60)}h {total%60}m`. Array is
authored newest-first; production must sort descending by real timestamp before
grouping.

## 5. Interactions

| Trigger | Behavior | Motion |
|---|---|---|
| Tap a session row | Opens that block's detail (production route, e.g. `/sessions/:id`). Wireframe row is a `<button>` with no handler — wire `onPress`. | `.card` hover lift; `.btn:active` `scale(.98)` |
| Tap `Start a block` (empty CTA) | `onNavigate('timer')` | `.btn:active` |
| Tap a `TabBar` item | navigates to that tab; `active="sessions"` here | tab color → `C.primary` |
| Arrive from Stats `View today's sessions →` | enter Sessions filtered/scrolled to that day (pass a `day` param) | screen transition |
| Pull-to-refresh | Not present in wireframe. Optional in production: re-fetch the log; honor reduced-motion for the spinner. | — |

**Reduced motion:** under `prefers-reduced-motion: reduce` disable `.card` lift and all
transitions (use instant cross-fades). Nothing on this screen conveys meaning by motion
alone — time is always the mono numerals (design rule 7).

## 6. States & edge cases

| Case | Handling |
|---|---|
| Empty (new user) | render §2.3 empty state; subtitle → `Nothing logged yet` |
| Single day | one day group; same layout, no special-casing |
| Long list | scroll region (`flex:1`, `overflowY:auto`) handles overflow; header + `TabBar` stay fixed |
| Very long task name | single-line truncate with ellipsis (`minWidth:0` on the flex child enables it); never wraps or pushes the `Tag` |
| Day total > 60 min | formats as `Xh Ym` (e.g. `2h 30m`); under 60 min still shows `0h Ym` |
| Zero-minute / edge | not in data; if `minutes:0`, badge shows `0` — guard before shipping |

## 7. Accessibility

| Concern | Requirement |
|---|---|
| List semantics | Render day groups + rows as a list (RN: `SectionList`, one section per `day`). Each row is a button. |
| Headings per group | Day label is the section heading; expose as an accessibility heading. Day total is supplementary text, not a score. |
| Row label | Combine task + minutes + time + tag into the button's accessible name (e.g. "Draft the Q3 narrative, 50 minutes, 9:10am, Writing") so the truncated visual label still reads fully. |
| Contrast | `C.textPrimary` 13.9:1, `C.textSecondary` 6.4:1 (both ≥ WCAG AA). `C.textMuted` is for large/decorative metadata only (badge `min`, `when`, day total). |
| Color independence | Tag meaning is its text (`C.accent`), never color alone. |
| Touch targets | Every tappable element ≥ 44×44px; rows already exceed it (≈14px pad + content). Shared `Button` runs 48px min-height. |

## 8. Build notes

- **Strip** the `<Annotation>` block (L582) and the **`Populated` / `Empty (new user)` `Chip` switcher** (review aids only). Derive `empty` from real data: `sessions.length === 0`.
- Strip `{/* ─── … ─── */}` section comments; do not carry annotation copy into product.
- **Reuse shared components** — do not re-describe: `TabBar` (real bottom nav, `active="sessions"`), `Tag`, `Button`, `PhoneFrame`. Replace `PhoneFrame` with the app's screen shell in production.
- Replace the wireframe page switcher with real navigation (Expo Router) — this screen IS the navigation, not the harness.
- Tokens: import `C` and `F` from `tokens.ts`; data from `data.ts`. Never hardcode a hex; only the names above exist — do not invent tokens.
- Assumed stack: Expo / React Native. Map web idioms — `overflowY:auto` → `ScrollView` / `SectionList`; ellipsis truncation → `numberOfLines={1}` + `ellipsizeMode="tail"`; `.card`/`.btn` hover/active → `Pressable` press state honoring reduced-motion.
