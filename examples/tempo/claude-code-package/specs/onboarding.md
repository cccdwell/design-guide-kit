# Onboarding — first run

> ID: `onboarding` · Group: Entry
> Function: `OnboardingPage` · Line: 342 (`wireframes.html`)
> Component: `OnboardingPage({ onNavigate })`

## 1. Purpose

The first-run intro. Shown once, only to brand-new users, before they ever reach the Timer. It does three things, in order:

- **Explains the single idea** — Tempo protects "one block at a time." Three cards state that one promise three ways (focus, naming, calm review). No feature tour, no projects/tags/feed.
- **Captures a default focus length** — the last card carries a length picker so onboarding ends on a concrete choice, not a wall of text.
- **Asks for nothing else** — no account, no sign-in, no email. Tempo has no auth (see CLAUDE.md design rules / Settings spec). The only durable output is "onboarding completed" + the chosen default length.

North Star alignment: "a deep breath, not a stopwatch." Onboarding should feel like one calm read, then Begin.

## 2. Layout

Rendered inside `PhoneFrame` (375×760 phone bezel + status bar; in production this is the real app shell, not the drawn bezel). Top-to-bottom: progress dots + Skip → card body (flex-grow, vertically centered) → (last card only) length picker → bottom nav. Screen gutters 20–28px (guide: 24px on phone, never < 16). `prefers-reduced-motion` disables the per-card fade.

Vertical structure (single column, full height):

| Order | Region | Vertical sizing | Gutter |
|---|---|---|---|
| 1 | Dots + Skip row | content height | `8px 20px 0` |
| 2 | Card body (glyph + title + body) | `flex: 1`, centered | `0 28px`, gap `20` |
| 3 | Length picker (last card only) | content height, `marginTop: 4` | inside card body padding |
| 4 | Nav row (Back / Next / Get started) | content height | `8px 20px 24px`, gap `10` |

One focal point per screen (the card title/glyph); the bottom third stays open for the thumb. Radius scale used here: `12` compact (chips=999 pill), `16` standard (`Button` uses 14), `20–24` featured (glyph tile = 24).

### Section A — Progress dots + Skip

| Element | Verbatim copy | Component / token | Spec |
|---|---|---|---|
| Row | — | `flexbox`, `space-between`, `align-center` | padding `8px 20px 0` |
| Dots (×3, one per card) | — | `<span>` pill | active dot `width: 22`, inactive `width: 7`; `height: 7`; `borderRadius: 999`; gap `6`; active `background: C.primary`, inactive `background: C.border`; `transition: all .3s ease` |
| Skip button | `Skip` | `.btn` text button | `fontSize: 14`, `color: C.textMuted`, `fontFamily: F.body`; routes to Timer |

Dots are the progress indicator and they double as the swipe-position readout. Active dot widens (does not just recolor) so position reads at a glance.

### Section B — Card content (the single idea, three ways)

Container: `.fade-in-up`, `key={step}` (re-fires the fade on each card), `flex: 1`, centered, padding `0 28px`, gap `20`.

| Element | Verbatim copy | Component / token | Spec |
|---|---|---|---|
| Glyph badge | card glyph: `◷` / `❡` / `✦` | rounded surface tile | `88×88`, `borderRadius: 24`, `background: C.surface`, `border: 1px solid C.border`, `fontSize: 40`, `color: C.primary` |
| Title (`<h1>`) | card 1 `One block at a time` · card 2 `Name it, then begin` · card 3 `Reviewed, never ranked` | `F.heading` | `fontSize: 32`, `fontWeight: 600`, `lineHeight: 1.15`, `color: C.textPrimary` |
| Body (`<p>`) | card 1 `Tempo protects a single stretch of deep work. No projects, no tags, no feed — just the thing in front of you.` · card 2 `Pick one task and set a tempo. The screen quiets down to a dial and a name, and gets out of your way.` · card 3 `Finished blocks are logged automatically so you can see your week — calmly, with nothing to compete against.` | `F.body` | `fontSize: 16`, `lineHeight: 1.6`, `color: C.textSecondary` |

Icon intent: the glyphs are decorative single-idea marks (clock / paragraph / sparkle), not interactive. Per design guide, real icons are 1.8px-stroke outline on a 24px grid — the production build may substitute outline icons but must keep `color: C.primary` on `C.surface`.

### Section C — Default-length picker (last card only, `step === 2`)

Wrapped in `{last && (…)}`, `marginTop: 4`.

| Element | Verbatim copy | Component / token | Spec |
|---|---|---|---|
| Eyebrow label | `YOUR DEFAULT BLOCK` | `F.mono` | `fontSize: 13`, `color: C.textMuted`, `marginBottom: 10`, `letterSpacing: '.04em'` |
| Chip row | — | `flex`, gap `8` | one `Chip` per `LENGTH_OPTIONS` entry, each `flex: 1`, `textAlign: center` |
| Chip (each) | `25 min` / `50 min` / `90 min` (`opt.label`) | `Chip` (`.chip .btn`) | padding `8px 16px`, `borderRadius: 999`, `fontSize: 14`, `F.body`; **active** → `background: C.primary`, `color: C.bg`, `border: 1px solid C.primary`, `fontWeight: 600`; **inactive** → `background: C.surface`, `color: C.textSecondary`, `border: 1px solid C.border`, `fontWeight: 500` |
| Note line | `<selected note> · change it anytime in Settings.` — note text is `LENGTH_OPTIONS.find(o => o.id === length).note` → `A quick block` / `A full focus block` / `Deep, uninterrupted work` | `F.body` | `fontSize: 13`, `color: C.textMuted`, `marginTop: 8` |

### Section D — Navigation (Back / Next or Get started)

Row: padding `8px 20px 24px`, `flex`, gap `10`.

| Element | Verbatim copy | Component / variant | Spec / visibility |
|---|---|---|---|
| Back | `Back` | `Button` `variant="ghost"` | `width: 96`; rendered only when `step > 0` |
| Next | `Next` | `Button` `variant="primary"` | full-width remaining; shown when **not** last card → `setStep(step + 1)` |
| Get started | `Get started` | `Button` `variant="primary"` | replaces Next on the last card → persist + route to Timer |

`Button` base: `width: 100%`, padding `14px 18px`, `borderRadius: 14`, `fontSize: 16`, `F.body`. Primary = `background: C.primary`, `color: C.bg`, `fontWeight: 600`. Ghost = transparent, `color: C.textSecondary`, `fontWeight: 500`.

## 3. State

| State | Type | Init | Notes |
|---|---|---|---|
| `step` | `number` (0–2) | `0` | current card index; clamped to `0…ONBOARDING_CARDS.length - 1` |
| `length` | `string` (length id) | `"medium"` | selected default-length chip; one of `LENGTH_OPTIONS[].id` |

Derived: `card = ONBOARDING_CARDS[step]`; `last = step === ONBOARDING_CARDS.length - 1`.

**"Get started" / "Skip" behavior (production):**
1. Persist completion flag (e.g. `tempo.onboarded = true`).
2. Persist the chosen default length. Skip persists the current `length` too (default `"medium"`), so a skipper still gets a sane default. Store the length `id` (resolve `minutes` from `LENGTH_OPTIONS` at read time; the Timer's default length is `50`/medium).
3. Navigate to **Timer** (replace, not push — onboarding must not be in the back stack).

In the wireframe both Skip and Get started call `onNavigate('timer')`; in production both also write the two persisted values first.

## 4. Data (`data.ts`)

```ts
ONBOARDING_CARDS: { id: number; glyph: string; title: string; body: string }[]   // length 3
LENGTH_OPTIONS:   { id: string; minutes: number; label: string; note: string }[] // length 3
```

`ONBOARDING_CARDS` ids `1–3`; glyphs `◷ ❡ ✦`. `LENGTH_OPTIONS` ids `short`/`medium`/`long` → minutes `25`/`50`/`90`. `LENGTH_OPTIONS` is shared with the Timer's length control — keep one source of truth.

## 5. Interactions

| Trigger | Behavior | Transition / motion |
|---|---|---|
| Tap **Next** | `step++` | new card mounts with `.fade-in-up` (fadeInUp `.4s ease-out`, `translateY(12px)→0`) via `key={step}` |
| Tap **Back** | `step--` | same fade; Back hidden at `step 0` |
| Swipe left / right (device) | advance / go back one card (mirror Next/Back); clamp at ends | same per-card fade; honor the swipe even though dots+buttons are the canonical control |
| Tap a **length chip** | `setLength(opt.id)` | chip recolors via `.chip` transition (`background/color/border .2s`); note line updates live |
| Tap **Skip** | persist + route to Timer | instant route (replace) |
| Tap **Get started** (last card) | persist completion + length, route to Timer | instant route (replace) |
| Button press (any) | — | `.btn:active { transform: scale(.98) }`, `transition .12s` |
| **`prefers-reduced-motion`** | disable the card fade, the dot width tween, and the chip color tween; switch card content as an instant swap | no motion; nothing is conveyed by motion alone |

Swipe and Next/Back are equivalent and kept in sync (dots reflect both). Cards swipe horizontally on device; the dots and Back/Next mirror that.

Motion timing reference (from the design guide — "motion is exhale, not energy"):

| Motion | Spec | Source |
|---|---|---|
| Card enter | fadeInUp `.4s ease-out`, `opacity 0→1`, `translateY(12px)→0` | `.fade-in-up` |
| Dot resize | `transition: all .3s ease` (width 7↔22) | dot `<span>` |
| Chip select | `background/color/border .2s ease` | `.chip` |
| Button press | `transform: scale(.98)`, `.12s` | `.btn:active` |
| Route to Timer | instant (or the guide's 400ms `cubic-bezier(.2,.7,.2,1)` cross-fade) | guide §Motion |

Never bounce, spring hard, or flash. Easing stays soft (260–400ms). All of the above collapse to instant under reduced motion.

## 6. States & edge cases

| Case | Handling |
|---|---|
| First card (`step 0`) | Back hidden; only Next (primary, full-width); first dot active |
| Middle card (`step 1`) | Back (96px) + Next; no length picker |
| Last card (`step 2`) | Back + **Get started**; length picker visible; last dot active |
| No length explicitly chosen | not possible to be empty — `length` defaults to `"medium"`; one chip is always active; Get started never disabled |
| Swipe past either end | clamp; no wrap, no bounce |
| **Returning user** | If the completion flag is set, **skip onboarding entirely** — route straight to Timer at app launch; never mount `OnboardingPage`. Onboarding is reachable again only by an explicit reset (not in scope here). |
| Re-entry after Skip | treated as completed (flag written on Skip) — does not re-show |

## 7. Accessibility

- **Swipe + button parity** — every swipe action has a visible, labeled button equivalent (Back/Next/Get started). No gesture is the only way forward. Provide `accessibilityRole="button"` on chips and nav buttons; dots are decorative (`aria-hidden`) — expose progress via an `accessibilityLabel` like "Step 1 of 3".
- **Focus order** — Skip → (Back) → Next/Get started; on the last card, chips precede the nav row so the choice is reachable before the CTA. Move focus to the new card's title on step change.
- **Targets** — all tappable elements ≥ 44×44px. `Button` runs `48px` min-height (padding `14px 18px`); chips' tap area is padded to ≥44px even though visual height is smaller. Skip is a small text button — pad its hit area to 44px.
- **Contrast** — body/secondary copy uses `C.textSecondary` (6.4:1 on `C.bg`); titles `C.textPrimary` (13.9:1). `C.textMuted` (eyebrow, note, Skip) is large/non-essential only — never the sole carrier of required info. Active chip is dark ink (`C.bg`) on terracotta to stay legible.
- **Color independence** — active chip is distinguished by weight + fill, not hue alone; selection is also announced ("selected"). The active dot widens (not just recolors).

## 8. Build notes

- **Strip review scaffolding** — delete the `<Annotation>` block (line 399: "Cards swipe horizontally on device…") and never carry its text into the UI. Remove the wireframe section comments (`{/* ─── … ─── */}`) and the review switcher / `SCREENS` registry; production uses real routing.
- **Replace `onNavigate`** with the app router. Use a **replace** navigation to Timer (drop onboarding from history). Wrap the screen in an app-launch gate that checks the completion flag.
- **Persist two things** on Skip/Get started: a completion boolean and the default length id.
  - Expo / React Native (assumed stack): `AsyncStorage` (`@react-native-async-storage/async-storage`) — keys e.g. `tempo:onboarded` and `tempo:defaultLength`.
  - Web fallback: `localStorage`.
  - Read both at startup; resolve `minutes` from `LENGTH_OPTIONS` so the Timer opens at the chosen length (default `50`).
- **Reuse shared components** — `Button` (variants primary/ghost), `Chip`. Import `C`/`F` from `tokens.ts` and `ONBOARDING_CARDS`/`LENGTH_OPTIONS` from `data.ts`; never hardcode hex or copy.
- **Motion** — implement the per-card fade with a reduced-motion guard; on RN use a horizontal swipe pager (e.g. `react-native-pager-view` / FlatList paging) wired to the same `step`, with dots + Back/Next staying authoritative.
- **No account UI** — do not add email/sign-in fields; Tempo has no auth.
