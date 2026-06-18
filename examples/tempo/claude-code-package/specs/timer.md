# Timer — the focus screen
> ID: `timer` · Group: Core
> Source: `wireframes.html` → `TimerPage` (L420) · `design-guide.html` §07 Timer dial, §09 Motion, §10 Accessibility
> Tokens: `tokens.ts` (`C`, `F`) · Data: `data.ts` (`LENGTH_OPTIONS`)
> Shared components: `Dial`, `TabBar` (cross-reference — do not re-describe)
> Stack assumption: Expo / React Native (StyleSheet + Reanimated). `react-native-svg` for the dial ring.

---

## 1. Purpose

The single core surface of Tempo. It lets the user name **one** task, set a length, and protect a stretch of deep work behind a depleting dial. It drives the app's one essential action — **Begin a focus block** — and on completion auto-logs the block to Sessions with no save step. Every other screen reflects what happens here.

Design intent (design-guide §02): one focal point (the dial), begin in one tap, calm over urgent, the running screen reduced to a single primary action. Terracotta (`C.primary`) appears exactly once per state so the eye knows where to go.

---

## 2. Layout

Wrap the screen in the platform's safe-area container; the running/paused/complete states center the dial vertically. Screen gutter: **24px** horizontal (design-guide §05, never < 16). Bottom region stays open (`flex:1` dial area) so the thumb and eye rest.

### Common — Focus dial (all states)
Use shared `<Dial progress size={248} stroke={10}>` (see `wireframes.html` L276 + design-guide §07). Center content varies by state; depletes counter-clockwise; rounded cap; track `C.border`, arc `C.primary`. Running state adds the breathing pulse (§5).

| State | `progress` | Center stack (top → bottom) | Tokens |
|-------|-----------|------------------------------|--------|
| idle | `0` (full ring) | big time `${length}:00` · sublabel `minutes` | time `F.mono` 52 `C.textPrimary`; sublabel `F.body` 15 `C.textSecondary` |
| running | elapsed fraction | state line `FOCUSING` · `mm:ss` remaining · task name | state `F.mono` 12 ls `.12em` `C.accent`; time `F.mono` 52 `C.textPrimary`; task `F.body` 15 `C.textSecondary` maxWidth 170 |
| paused | held at pause point | state line `PAUSED` · `mm:ss` remaining · task name | same, state line `C.warning` |
| complete | `1` (full ring) | state line `COMPLETE` · `✓` glyph · task name | state `C.success`; `✓` `F.heading` 44 `C.success` |

### 2a. IDLE
The default/landing state. Top-down: header → dial → task field → length control → Begin.

- **Header** (idle only — running UI is deliberately bare):
  - eyebrow: VERBATIM `TUE · 9:41 AM` — `F.mono` 12, `C.textMuted`, letterSpacing `.08em`
  - title: VERBATIM `What are you focusing on?` — `F.heading` 26, weight 500, `C.textPrimary`, marginTop 4
  - padding `4px 24px 0`
- **Dial**: idle row above; sublabel VERBATIM `minutes`.
- **Task field**: row, `C.surface` bg, 1px `C.border`, radius 14, padding `14px 16px`, gap 10.
  - leading glyph `✎` `C.textMuted` 16
  - value: the current task (default VERBATIM `Draft the Q3 narrative`) — `F.body` 16 `C.textPrimary`, flex 1
  - Tappable → opens keyboard, last task pre-filled. It is the only required input before Begin.
- **Length control**:
  - label: VERBATIM `TEMPO` — `F.mono` 12 `C.textMuted` ls `.04em`, marginBottom 8
  - chips row, gap 8: one `<Chip>` per `LENGTH_OPTIONS`, each `flex:1` centered, label = `opt.label` (`25 min` / `50 min` / `90 min`). `active` when `length === opt.minutes`. Active chip = `C.primary` bg / `C.bg` text; inactive = `C.surface` / `C.textSecondary` / `C.border`.
- **Primary control**: full-width `Begin` button (§2e).

### 2b. RUNNING
Chrome is stripped. No header, no task field row, no length chips. Only the breathing dial (task + remaining inside it) and two controls. Tab bar dims to discourage wandering (design-guide §08, opacity ≈ .35, pointer-events none) — optional but on-brand.

### 2c. PAUSED
Identical structure to running; dial frozen, state line `PAUSED` in `C.warning`; controls swap to Resume + End.

### 2d. COMPLETE
- **Dial**: full sage ring, `✓` glyph, `COMPLETE` line, task name.
- **Completion summary** (the calm-done moment), centered, full width:
  - line 1: VERBATIM `That's a block.` — `F.heading` 22 weight 500 `C.textPrimary`, lineHeight 1.3
  - line 2: VERBATIM template `{length} minutes on "{TASK}" — logged to Sessions automatically.` — `F.body` 14 `C.textSecondary`, marginTop 6 (interpolate the real `length` and task name)
- **Controls**: View log + New block (§2e).
- On entry: completion chime (if Settings sound on) + haptic; session already saved.

### 2e. Primary controls (by state)
Bottom region, padding `8px 24px 16px`. Use shared `<Button>` variants.

| State | Buttons (VERBATIM copy) | Layout | Variants / tokens |
|-------|-------------------------|--------|-------------------|
| idle | `Begin` | full width, fontSize 18, padding `16px 18px` | `primary` (`C.primary` bg, `C.bg` text) |
| running | `Pause` · `End` | two side-by-side, gap 10 | `Pause`=`secondary` (`C.surface`/`C.border`); `End`=`danger` (transparent, `C.error` text+border) |
| paused | `Resume` · `End` | two side-by-side, gap 10 | `Resume`=`accent` (`C.accent` bg, `C.bg` text); `End`=`danger` |
| complete | `View log` · `New block` | two side-by-side, gap 10 | `View log`=`secondary`; `New block`=`primary` |

### 2f. Bottom tab bar
Shared `<TabBar active="timer" onNavigate={…}>` (see `wireframes.html` L307). Real product navigation. Highlights Timer in `C.primary`.

---

## 3. State

Client state machine. The wireframe's chip switcher is a review aid — replace with real transitions driven by the controls and the countdown.

```
idle ──Begin──▶ running ──Pause──▶ paused ──Resume──▶ running
  ▲                │  │                │
  │             End│  │countdown→0     │End
  └──New block─────┘  ▼                ▼
        complete ◀────┴────────────────┘   (End from running/paused → idle; timeout → complete)
```

State to track (component / store):
| Field | Type | Init | Notes |
|-------|------|------|-------|
| `status` | `'idle' \| 'running' \| 'paused' \| 'complete'` | `'idle'` | drives all rendering |
| `task` | `string` | last task, default `Draft the Q3 narrative` | editable in idle only |
| `length` | `number` (minutes) | Settings default (50) | one of `LENGTH_OPTIONS[].minutes` |
| `remainingMs` | `number` | `length * 60_000` | source of truth for the count |
| `endAt` | `number \| null` (epoch ms) | `null` | set on Begin/Resume; survives backgrounding |

**Countdown:** drive from a wall-clock target, not a tick counter. On Begin/Resume set `endAt = Date.now() + remainingMs`. Use a 1s interval (or `requestAnimationFrame` for the dial) to compute `remainingMs = endAt - Date.now()`; render `mm:ss` (`Math.max(0, …)`, zero-pad). When `remainingMs <= 0` → `complete`. Compute dial `progress = 1 - remainingMs / (length*60000)`. Clear the interval in paused/idle/complete.

Control effects:
| Control | From → To | Effect |
|---------|-----------|--------|
| Begin | idle → running | `remainingMs = length*60000`; `endAt = now + remainingMs`; start interval; haptic (if on) |
| Pause | running → paused | freeze `remainingMs = endAt - now`; `endAt = null`; stop interval |
| Resume | paused → running | `endAt = now + remainingMs`; restart interval |
| End | running/paused → idle | stop interval; discard (no log); reset `remainingMs = length*60000` |
| (timeout) | running → complete | `remainingMs = 0`; stop interval; auto-log session; chime + haptic |
| View log | complete → (Sessions) | navigate, leave timer state |
| New block | complete → idle | reset to idle defaults |

---

## 4. Data

Read from `data.ts`:

- **`LENGTH_OPTIONS`** — length-preset chips (idle). Shape:
  ```ts
  { id: 'short'|'medium'|'long'; minutes: 25|50|90; label: string; note: string }[]
  ```
  Use `label` for the chip text and `minutes` for selection/compare. `note` is unused on Timer (it appears on Onboarding).

The task name and the running countdown are **session state**, not from `data.ts` (the wireframe hardcodes `TASK` + an illustrative `32:18` / `0.36` snapshot — replace with live state per §3). Settings default length comes from `SETTINGS_GROUPS` (`default-length` row) on the Settings screen; read it as the init for `length` when wired.

On completion, append the finished block to the Sessions store (auto-log). Expected session shape mirrors `SESSIONS` in `data.ts`:
```ts
{ id, day: string, label: string /* = task */, minutes: number /* = length */, when: string, tag?: string }
```

---

## 5. Interactions

### Trigger → behavior
| Trigger | Behavior |
|---------|----------|
| Tap task field (idle) | Open keyboard with last task pre-filled; required before Begin. Disable/guard Begin if task empty (see §6). |
| Tap a length chip (idle) | Set `length = opt.minutes`; dial big time updates to `${length}:00`; chip becomes active (`C.primary`). |
| Tap **Begin** | idle → running; start countdown; haptic. |
| Tap **Pause** | running → paused; freeze remaining. |
| Tap **Resume** | paused → running; recompute `endAt`. |
| Tap **End** | running/paused → idle; nothing logged. |
| Countdown reaches 0 | running → complete; chime + haptic; auto-log to Sessions. |
| Tap **View log** | Navigate to `sessions`. |
| Tap **New block** | complete → idle. |
| Tap a tab in `TabBar` | Navigate to that screen (shared component). |

### Dial animation + reduced motion (design-guide §09, §10)
- **Arc depletion**: animate smoothly/linearly over the block (~600ms ease on `strokeDasharray` per update). No per-second snap; the eye shouldn't catch a tick.
- **Begin → focus transition**: idle chrome cross-fades ~400ms `cubic-bezier(.2,.7,.2,1)`; presets + tab bar fade toward 35%; dial scales up ~6%. The screen quiets, it does not hard-switch.
- **Breathing (running only)**: gentle pulse, ~4.2s loop, opacity .85↔1 (optionally subtle scale). The single sign of life; equivalent of the wireframe `breathe`/`breathing` keyframe. Use Reanimated `withRepeat(withTiming(...))`.
- **Completion**: dial fills sage and breathes **once**, slowly. Never bounce, flash, or celebrate — no confetti (design-guide §02 NEVER gamify).
- **`prefers-reduced-motion`** (RN: `AccessibilityInfo.isReduceMotionEnabled` + change listener): disable breathing, the Begin scale, and arc tweening — update the dial instantly. **Time is never conveyed by motion alone**; the mono `mm:ss` is always present, so the screen stays fully usable.

---

## 6. States & edge cases

| Case | Behavior |
|------|----------|
| **idle** | Header + editable task + length chips + `Begin`. Full ring, big `${length}:00`, sublabel `minutes`. |
| **running** | Bare: breathing dial (task + remaining inside), `Pause`/`End`. No header/field/chips. Tab bar dimmed. |
| **paused** | Frozen dial, `PAUSED` in `C.warning`, `Resume`/`End`. |
| **complete** | Sage ring + `✓`, `COMPLETE`, summary copy, `View log`/`New block`. |
| **Empty task** | Begin must require a name (design-guide input error copy: `Give the block a name to begin.`). Disable Begin or show the message; never start a nameless block. |
| **App backgrounded mid-block** | Persist `endAt` (epoch). On resume, recompute `remainingMs = endAt - Date.now()`; if ≤ 0 while backgrounded → go straight to complete (and log). Do **not** rely on the foreground interval to keep time. |
| **Zero / no length** | `length` always defaults to a `LENGTH_OPTIONS` value (50); there is no zero-length path. |
| **End vs complete** | `End` discards (no Sessions row); only a natural timeout logs a block. |
| **Sound/haptics off** | Respect Settings toggles (`sound`, `haptics`); skip chime/buzz accordingly. |

---

## 7. Accessibility (design-guide §10)

- **Dial**: `accessibilityLabel` (RN) / `aria-label` stating state + time, e.g. `Focusing, 41 minutes 18 seconds remaining` (idle: `50 minute focus block, not started`; complete: `Block complete`). Update live as time changes; expose state by text, never color alone.
- **Touch targets**: every tappable ≥ **44×44px**; buttons run ≥ 48px min-height; chips and tab items oversized by design. Keep the wireframe paddings or larger.
- **Semantic headings**: idle title `What are you focusing on?` is the screen heading (`accessibilityRole="header"`). Completion `That's a block.` is a heading too.
- **Contrast**: primary text `C.textPrimary` 13.9:1, secondary `C.textSecondary` 6.4:1 on `C.bg` (both AA). `C.textMuted` only for large/non-essential text (eyebrow, sublabel). Button label on `C.primary` is dark ink (`C.bg`) for legibility.
- **Reduced motion**: see §5 — honored; mono count always present so time is never motion-only.
- **State semantics**: announce transitions (running → paused → complete) via the dial's live label; don't rely on the `FOCUSING/PAUSED/COMPLETE` color alone.

---

## 8. Build notes

- **Strip all `<Annotation>` blocks.** The wireframe's `TimerPage` has Annotations describing the state preview, the task field, and completion auto-log. They are review notes — none of their text ships.
- **Remove the review state switcher.** The chip row at the top (`STATES.map(... <Chip>)`) and the `setState` toggles exist only to preview states in one HTML file. Replace with the real machine in §3 driven by the controls + countdown. Drop the `STATES` array.
- **Convert the illustrative snapshot to a real timer.** The wireframe hardcodes `remaining = "32:18"` and `progress = 0.36`. Replace with the live `remainingMs`/`progress` derivation (§3).
- **Reuse shared components** — `Dial`, `TabBar`, `Button`, `Chip` (and `PhoneFrame` is wireframe-only; in Expo it's the device/SafeAreaView). Do not re-implement the SVG ring; port `Dial` once to `react-native-svg` and reuse across Timer/Sessions/Stats.
- **Drop `PhoneFrame` + status bar** — those are wireframe chrome (phone bezel, fake `9:41`). The OS provides the status bar.
- **Strip `{/* ─── Section ─── */}` comments** — don't carry them into production JSX.
- **Tokens only** — import `C`, `F` from `tokens.ts`; never inline a hex. Map web font strings to RN font families in the font config.
- **Motion** — use Reanimated for breathing + Begin transition + arc tween; gate all of it behind the reduce-motion check (§5).
- **Persistence/auto-log** — wire completion to the Sessions store and Settings toggles; `endAt` must persist across backgrounding (§6).
