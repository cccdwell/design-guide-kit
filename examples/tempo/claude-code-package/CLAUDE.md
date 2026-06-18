# Tempo — Claude Code Brief
> AUTO-GENERATED · Sources: design-guide.html, wireframes.html
> **Read this entire file before writing any code. Every session.**

---

## ⚠️ WIREFRAME ARTIFACTS — DO NOT SHIP

The source wireframes contain design-review scaffolding that is **NOT part of the production site**. Strip these before/while translating to production code:

- **`<Annotation>` components** and any child text — callout boxes (often with an ⓘ icon) that explain design intent to a human reviewer. They are review notes, not user-facing content. Delete every `<Annotation>...</Annotation>` block entirely.
- **The review switcher / wireframe page tabs** — the top-of-file control that flips between screens (driven by the `SCREENS` registry). This is a review harness for viewing many screens in one HTML file. Production uses real routing (React Router / Next.js App Router / Expo Router), not this switcher. The product's *real* navigation lives inside the page components.
- **Placeholder labels** — any text that exists only to label a preview region (e.g. "[chart goes here]", "Demo", "State: empty"). Replace with the real element / real content, not the label text.
- **`.backup.html` / `archive/` files** — not sources. Ignore.
- **Inline review comments** — the `{/* ─── Section name ─── */}` section comments are for reading the wireframe; don't carry them into production JSX.

When in doubt: if it exists only to help a human review the wireframe, it does not ship.

> The auto-generated "Shared Components" list below includes `Annotation` and `WireframeApp` — those are the review harness; **do not port them.** Build `Dial`, `Button`, `Chip`, `Tag`, `TabBar`, and `PhoneFrame`'s real-device equivalent.

---

## 🛠 Production Stack (LOCKED)

> Example stack for this worked example. In a real run, the handoff agent asks the user and fills this in.

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Expo (React Native) + TypeScript (strict) | Brief calls for iOS-first mobile; Expo is the fastest path to a real device |
| **Navigation** | Expo Router | File-based routing; a bottom tab group for Timer/Sessions/Stats/Settings + a stacked onboarding route |
| **Styling** | React Native `StyleSheet` + a `tokens.ts` theme object | Tokens are the single source of truth; no inline hex |
| **Animation** | `react-native-reanimated` | The dial arc + breathing animation; honor reduced motion |
| **Persistence** | `@react-native-async-storage/async-storage` | Default length, settings, session log — local-only for v1 (no account, by design) |
| **Fonts** | `expo-font` | Fraunces, Inter, JetBrains Mono |
| **Haptics / Notifications** | `expo-haptics`, `expo-notifications` | Block-complete feedback; completion-only notifications (never reminders) |
| **Distribution** | EAS Build → TestFlight / App Store | — |

### Key implementation notes
- **No backend, no auth in v1.** Everything is on-device. Don't add a sign-in screen — it's a deliberate product principle (see Design Rules).
- **Default focus length is one value** shared by Onboarding, Timer, and Settings — store it once (`tempo:defaultLength`) and read it everywhere.
- **Reduced motion is non-negotiable** — the breathing dial and transitions disable under the OS setting; time is always shown by the mono numerals, never by motion alone.

---

## Design Principles (build to these)

1. **One thing at a time** — one block, one task. Never surface a second job on the Timer screen.
2. **Begin in one tap** — starting a block costs a single obvious action; logging is automatic; review is optional.
3. **Calm over urgent** — warmth, whitespace, slow easing. No countdown red, no alarm energy.
4. **Review, never compete** — Stats reflect, they don't rank. No streak confetti, badges, or leaderboards.
5. **Warm, not clinical** — Fraunces carries the personality; Inter never raises its voice; mono is for time.

(The auto-extracted "Design Rules" further down are the verbatim source-of-truth statements from the design guide.)

## Typography scale

| Role | Family | Notes |
|------|--------|-------|
| Display / dial count | JetBrains Mono | Large tabular numerals; the only place the timer reads |
| Headings (H1/H2) | Fraunces (600, optical-size) | Warm serif; section + screen titles |
| Body / labels | Inter (400/500) | 15–16px, line-height ~1.6 |
| Eyebrow / metadata | JetBrains Mono / Inter caps | Uppercase, letter-spaced, `C.textMuted` |

## Signature components / CSS classes → RN equivalents

| Wireframe element | Build as | Purpose |
|-------------------|----------|---------|
| `Dial` | A Reanimated SVG ring (`react-native-svg`) | The countdown arc + idle "breathing" state — the product's signature element |
| `Button` (primary/ghost) | `<Button variant>` | Amber primary = the one action; ghost for secondary |
| `Chip` | `<Chip selected>` | Length picker (25/50/90) and filters |
| `Tag` | `<Tag>` | Session category label (sage/amber/muted) |
| `TabBar` | The Expo Router tab bar, themed | Real product nav (Timer/Sessions/Stats/Settings) |
| `.card` | A surfaced `View` | `C.surface` + `C.border`, radius 16, deep diffuse shadow |

---

## Page routing (Expo Router)

```
app/
├── _layout.tsx              # Fonts, theme, AsyncStorage hydrate; redirect to onboarding if first run
├── onboarding.tsx           # → stacked, no tab bar
└── (tabs)/
    ├── _layout.tsx          # bottom TabBar (themed)
    ├── index.tsx            # → Timer (home)
    ├── sessions.tsx         # → Sessions
    ├── stats.tsx            # → Stats
    └── settings.tsx         # → Settings
```

- Onboarding is outside the tab group and shows once (gate on a persisted `tempo:onboarded` flag).
- Tapping a day in Stats routes to Sessions filtered to that day (`/sessions?day=…`).

---

## Build checkpoints

Order is load-bearing — each phase depends on the one before. Don't advance until the pass criteria hold.

| Phase | Scope | Pass criteria |
|-------|-------|---------------|
| **1** | **Scaffold** | Expo + TS strict project; Expo Router; Reanimated + SVG + AsyncStorage installed; `expo-font` loads the 3 families; `npx tsc --noEmit` passes; app boots in simulator |
| **2** | **Tokens + theme** | `tokens.ts` exports `C`/`F`; a `theme` helper; no raw hex anywhere (`grep` clean); base `Screen`/`Card`/`Button`/`Chip`/`Tag` primitives render on a test screen |
| **3** | **Shared `Dial` + `TabBar`** | `Dial` renders the arc at an arbitrary progress; breathing idle state; reduced-motion disables it; tab bar themed and routes between 4 tabs |
| **4** | **Timer (`specs/timer.md`)** | idle→running→paused→complete state machine; countdown survives backgrounding; completion auto-logs a session; reduced-motion respected |
| **5** | **Onboarding (`specs/onboarding.md`)** | 3 cards + length picker; persists `tempo:defaultLength` + `tempo:onboarded`; returning users skip it; Timer reads the saved default |
| **6** | **Sessions (`specs/sessions.md`)** | day-grouped log from stored sessions; empty state for new users; `?day=` filter works |
| **7** | **Stats (`specs/stats.md`)** | weekly total + bar chart + gentle streak + tag breakdown; empty-week state; tap a day → Sessions filtered; **no gamification** |
| **8** | **Settings (`specs/settings.md`)** | all rows persist; default length is the same value Timer/Onboarding use; notification permission handled |
| **9** | **A11y + polish** | every control labeled; switch roles; 44px targets; AA contrast; reduced-motion across the app; no console errors |

---

## Sources

| File | Purpose |
|------|---------|
| `design-guide.html` | Design Guide |
| `wireframes.html` | Wireframes |

---

## Token Variables (from wireframes)

### `C`
| Key | Value |
|-----|-------|
| `bg` | `#14110f` |
| `surface` | `#1e1a17` |
| `surfaceHover` | `#28231e` |
| `border` | `#2c2722` |
| `textPrimary` | `#f5efe6` |
| `textSecondary` | `#a89e92` |
| `textMuted` | `#8f857a` |
| `primary` | `#e8915b` |
| `primaryHover` | `#f0a572` |
| `accent` | `#6b9b8a` |
| `accentHover` | `#7fab9a` |
| `success` | `#6b9b8a` |
| `warning` | `#e8b15b` |
| `error` | `#d4684f` |

### `F`
| Key | Value |
|-----|-------|
| `heading` | `'Fraunces', serif` |
| `body` | `'Inter', sans-serif` |
| `mono` | `'JetBrains Mono', monospace` |

## All Screens (5 total)

### Entry (1 screens)
  - `onboarding` — **Onboarding — first run** → `OnboardingPage` L342

### Core (3 screens)
  - `timer` — **Timer — the focus screen** → `TimerPage` L420
  - `sessions` — **Sessions — history log** → `SessionsPage` L559
  - `stats` — **Stats — weekly insights** → `StatsPage` L667

### More (1 screens)
  - `settings` — **Settings** → `SettingsPage` L799

---

## Shared Components (reuse before reinventing)
  - `Annotation`
  - `Button`
  - `Chip`
  - `Dial`
  - `PhoneFrame`
  - `TabBar`
  - `Tag`
  - `Toggle`
  - `WireframeApp`

---

## Typography
  - `Inter`
  - `Fraunces`
  - `JetBrains Mono`

---

## Design Rules (from design guide)
1. Starting a block never costs more than a single, obvious action. We log automatically and let review be optional.
2. Stats reflect, they don't rank. No streak confetti, no badges, no leaderboard — focus is not a performance.
3. A serif with warmth for headings, a quiet sans for the body, and mono for time. Fraunces carries the personality; Inter never raises its voice.
4. A 4-based scale with generous defaults. Tempo earns its calm with whitespace — when unsure, add a step, don't remove one.
5. Flat → sheet → modal. Shadows are deep and diffuse, never tight or dark-ringed. The only "glow" is the warm dial wash.
6. Sage = done, amber = active, muted = neutral metadata. Never red unless something failed.
7. The OS preference disables the breathing dial and all transitions. Time is never conveyed by motion alone — the mono count is always present.

---

## Design Guide Sections
- Design North Star
- Design Principles
- One thing at a time
- Calm over urgent
- Begin in one tap
- Review, never compete
- Warm, not clinical
- Color System
- Contrast notes
- Typography
- Spacing &amp; Layout
- Iconography, Radius &amp; Shadow
- Icon style
- Radius scale
- Shadow / elevation
- Component Library
- Buttons
- Input · text field
- Badges &amp; tags
- Card · session
- Timer dial
- Tab bar
- Screen Mockups
- Motion &amp; Interaction
- Begin → focus transition
- The dial
- Reduced motion
- Accessibility
- Contrast
- Touch targets
- Reduced motion
- Screen readers &amp; color

---

## How to Build a Screen
1. `cat specs/[screen-id].md`  ← read spec first
2. Import tokens from `tokens.ts`, data from `data.ts`
3. Build section by section matching the wireframe
4. **Skip every `<Annotation>` block and wireframe tab bar** — see "Wireframe Artifacts" at top
5. Test all states (populated, empty, loading, error)
