# Settings

> ID: `settings` · Group: More · Component: `SettingsPage` · Wireframe L799
> Tab: `settings` (glyph `⚙`) in the shared `TabBar`.

## 1. Purpose

Adjust the app's defaults — focus length, break length, completion sound, haptics,
theme, and notifications. Settings is the only place those preferences are edited; they
feed back into the Timer and Onboarding defaults (§3). **There is no account, sign-in,
or profile here by design** — Tempo has no auth (subtitle states it; CLAUDE.md design
rule "Begin in one tap" / no projects). Edits persist immediately (§5); there is no
"Save" button.

## 2. Layout

Rendered inside `PhoneFrame` (375×760 phone bezel + status bar; in production this is the
real app shell, not the drawn bezel). Top → bottom: Header → scrollable grouped rows →
About / footer → shared `TabBar`. The grouped-rows region is the only scroll area
(`flex: 1`, `overflowY: auto`). Groups stack with `gap: 22`; screen gutter is `24px`.

### 2.1 Header — `padding: 8px 24px 12px`

| Element | Copy (VERBATIM) | Font | Size / weight | Color |
|---|---|---|---|---|
| Title `<h1>` | `Settings` | `F.heading` | 28 / 600 | `C.textPrimary` |
| Subtitle `<p>` | `Tempo keeps it short — no account to manage` | `F.body` | 14 | `C.textSecondary`, `marginTop: 4` |

### 2.2 Group block — one per `SETTINGS_GROUPS` entry, stacked `gap: 22`

**Group header** (`<div>`): `F.mono`, `fontSize: 12`, `color: C.textMuted`,
`letterSpacing: .06em`, `textTransform: uppercase`, `marginBottom: 8`, `paddingLeft: 4`.

**Group card** (`<div>`): `background: C.surface`, `border: 1px solid C.border`,
`borderRadius: 16`, `overflow: hidden`. Rows live inside; each row after the first gets a
`borderTop: 1px solid C.border` (`i === 0` → none) for inset hairline dividers.

**Row** (`<div>`): `display: flex`, `align-items: center`, `gap: 12`, `padding: 14px 16px`.
Left = label + note column (`flex: 1`, `minWidth: 0`); right = `<Control row={row} />` (§2.4).

| Slot | Element | Content | Font | Size / weight | Color | Extras |
|---|---|---|---|---|---|---|
| Label | `<div>` | `row.label` (VERBATIM, §2.3) | `F.body` | 15 / 500 | `C.textPrimary` | — |
| Note | `<div>` under label | `row.note` (VERBATIM, §2.3) | `F.body` | 12 | `C.textMuted` | `marginTop: 2`, `lineHeight: 1.4` |

### 2.3 Group headers + row labels/notes — VERBATIM copy (never paraphrase)

| Group header | Row label | `kind` | Note |
|---|---|---|---|
| `Focus` | `Default focus length` | `stepper` | `Pre-filled when you open the timer` |
| `Focus` | `Break length` | `stepper` | `Suggested after each block` |
| `Sound & feel` | `Completion sound` | `toggle` | `A soft chime when a block ends` |
| `Sound & feel` | `Haptics` | `toggle` | `A gentle buzz at start and finish` |
| `Appearance` | `Theme` | `select` | `Light mode is coming later` |
| `Appearance` | `Notifications` | `toggle` | `Only when a block completes — never reminders` |

### 2.4 Controls by `kind` — `Control({ row })` picks one

| `kind` | Component | Markup / dimensions | Tokens |
|---|---|---|---|
| `toggle` | shared `Toggle` (do not re-describe) | `on={state[row.id]}`; 46×28 pill, 22px knob, `padding: 3` | track `C.accent` (on) / `C.border` (off); knob `C.textPrimary` |
| `stepper` | inline row, `gap: 10` | `–` button · value `<span>` · `+` button. Buttons `className="btn"`, 28×28, `borderRadius: 8`, `fontSize: 16` | btn bg `C.bg`, `1px solid C.border`, text `C.textSecondary`; value `F.mono`, 14, `C.textPrimary`, `minWidth: 56`, centered |
| `select` | inline row, `gap: 6` | value `<span>` + chevron `›` | value `F.body`, 15, `C.textPrimary`; chevron 14, `C.textMuted`; container `C.textSecondary` |

### 2.5 About / footer — `textAlign: center`, `padding: 4px 0 8px`

| Element | Copy (VERBATIM) | Font | Size | Color |
|---|---|---|---|---|
| Wordmark `<div>` | `Tempo` | `F.heading` | 18 | `C.textSecondary` |
| Version `<div>` | `Version 1.0 · One block at a time` | `F.mono` | 12 | `C.textMuted`, `marginTop: 2` |

## 3. State

Wireframe tracks **only the boolean toggles** locally (`toggles = { sound: true,
haptics: true, notifications: false }`); steppers and the select are visual stubs. In
production every setting is a persisted preference.

| Setting (`row.id`) | Type | Default | Persist key | Feeds |
|---|---|---|---|---|
| `default-length` | minutes (int) | `50` | `tempo:defaultLength` | **Timer** start length + **Onboarding** length picker |
| `break-length` | minutes (int) | `10` | `tempo:breakLength` | Timer post-block break suggestion |
| `sound` | bool | `true` | `tempo:sound` | Timer completion chime |
| `haptics` | bool | `true` | `tempo:haptics` | Timer start/finish buzz |
| `theme` | string | `"Dusk"` | `tempo:theme` | app theme (only `Dusk` exists now) |
| `notifications` | bool | `false` | `tempo:notifications` | block-complete local notification |

**Single source of truth:** `tempo:defaultLength` is the SAME value Onboarding writes and
the Timer reads (Onboarding spec §4/§8). Editing `Default focus length` here updates that
one key — do not duplicate it. Store/read minutes; map to `LENGTH_OPTIONS` for chip UI.

## 4. Data

`SETTINGS_GROUPS` from `data.ts` (in production: seed defaults, then hydrate from
persisted prefs — see §8):

```ts
SETTINGS_GROUPS: {
  id: string;            // group key: "focus" | "feedback" | "appearance"
  title: string;         // group header (VERBATIM, §2.3)
  rows: {
    id: string;          // row key / persist suffix, e.g. "default-length"
    label: string;       // row label (VERBATIM)
    kind: "stepper" | "toggle" | "select";   // → Control variant (§2.4)
    value: string | boolean;                 // seed value; string for stepper/select, bool for toggle
    note: string;        // sub-label (VERBATIM)
  }[];
}[]
```

`kind` is the contract that maps a row to its control: `stepper`/`select` carry a string
`value` (`"50 min"`, `"10 min"`, `"Dusk"`), `toggle` carries a boolean. Three groups,
six rows total. **No `Account` group exists — do not add one.**

## 5. Interactions

| Trigger | Behavior | Persistence | Motion |
|---|---|---|---|
| Tap a `toggle` | `setToggles(t => ({ ...t, [row.id]: !t[row.id] }))` — flips on/off | write the bool to its key immediately | knob slides via `.btn` transition; track color crossfades |
| Tap stepper `+` | increment value by one step within max | write minutes immediately | `.btn:active` `scale(.98)` |
| Tap stepper `–` | decrement value by one step within min | write minutes immediately | `.btn:active` `scale(.98)` |
| Tap `select` row (`Theme`) | open theme chooser (sheet/menu); set choice | write string immediately | sheet per guide motion |
| Tap a `TabBar` item | navigate to that tab; `active="settings"` here | — | tab color → `C.primary` |

All edits **persist immediately** — there is no Save/confirm step. Optimistically update
local state, then write; on a write failure, revert and surface a quiet inline error
(`C.error`, never red elsewhere — design rule 6).

**Reduced motion:** under `prefers-reduced-motion: reduce` the toggle slide and `.btn`
transitions become instant; state is conveyed by knob position + track color + text, never
by motion alone (design rule 7).

## 6. States & edge cases

| Case | Handling |
|---|---|
| Stepper at min | clamp at floor (focus length min `25`, break min `5`); disable/no-op `–` at floor; never go ≤ 0 |
| Stepper at max | clamp at ceiling (focus length max `90`, break max `30`); disable/no-op `+` at ceiling |
| Step size | focus length steps in `5`-min increments (snaps onto `LENGTH_OPTIONS` 25/50/90 as it passes); break length steps in `5` min |
| Theme switch | only `Dusk` ships (note: `Light mode is coming later`); render as a single-option/disabled select until light exists — do not show a chooser with one item that does nothing |
| Notifications turned ON | request OS notification permission. On grant → persist `true`. |
| Notification permission **denied** | revert toggle to `false`, keep persisted `false`, and show inline guidance to enable it in OS Settings (deep-link if available). Never leave the toggle visually ON while the OS blocks delivery. |
| First launch / no persisted prefs | fall back to the `SETTINGS_GROUPS` seed defaults (§3) |

## 7. Accessibility

| Concern | Requirement |
|---|---|
| Labeled controls | Every control's accessible name is its `row.label`; expose `row.note` as the accessibility hint/description (e.g. "Haptics, A gentle buzz at start and finish"). |
| Switch role | `Toggle` is a switch: expose `role="switch"` + `aria-checked` (RN `accessibilityRole="switch"` + `accessibilityState={{ checked }}`). Wireframe already sets `aria-pressed`; upgrade to switch semantics. |
| Stepper | Group `–` / value / `+` with an accessible name + current value; announce on change (RN `accessibilityRole="adjustable"` + `accessibilityValue`). |
| Touch targets | Every tappable element ≥ 44×44px. The 28×28 stepper buttons and 46×28 toggle are **below** 44px visually — enlarge their hit area (padding / `hitSlop`) to ≥ 44×44. Shared `Button` runs 48px min-height. |
| Contrast | `C.textPrimary` 13.9:1, `C.textSecondary` 6.4:1 (both ≥ WCAG AA). `C.textMuted` (group headers, notes, version) is for large/decorative metadata only. |
| Color independence | Toggle state reads from knob position + checked state, not color alone; never communicate on/off by track color only. |
| Reduced motion | Honor `prefers-reduced-motion` per §5. |

## 8. Build notes

- **Strip** the `<Annotation>` block at L878 — never carry its copy into product. Strip
  `{/* ─── … ─── */}` section comments.
- **Strip the review switcher / page tabs** — this screen IS the navigation. Replace
  `onNavigate` with the app router (Expo Router); the in-product `TabBar` ships.
- **Reuse shared components — do not re-describe:** `Toggle`, `TabBar` (real bottom nav,
  `active="settings"`), `PhoneFrame` (→ real screen shell in production). Build the
  stepper and select inline per §2.4.
- **Persist via AsyncStorage** (assumed stack: Expo / React Native;
  `@react-native-async-storage/async-storage`) using the keys in §3. Write on every edit;
  hydrate on mount. Wireframe steppers/select are visual stubs — wire real handlers +
  writes.
- **Default focus length is shared** with Timer + Onboarding — read/write the **one** key
  `tempo:defaultLength` (do not fork it). Onboarding writes it on first run; Settings
  edits it; Timer reads it. Store minutes; resolve `LENGTH_OPTIONS` for any chip display.
- Tokens: import `C` and `F` from `tokens.ts`; data from `data.ts`. Never hardcode a hex;
  only the names above exist — do not invent tokens.
- Map web idioms to RN: `overflowY: auto` → `ScrollView`; `.btn:active` → `Pressable`
  press state honoring reduced-motion; inset `borderTop` dividers → row separators.
