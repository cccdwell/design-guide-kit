---
name: icrapux
description: "ICRAPUX: build, review, and audit genuinely good, industry-standard UIs on any surface — web, desktop, mobile, and spatial/XR (VR/AR). TOP PRIORITY is strict adherence to sizing, placement, and spacing standards (8-point grid, tap-target and component sizes, breakpoints, angular sizing in XR) plus accessibility — these serve UX and never bend. Also covers CRAP (Contrast, Repetition, Alignment, Proximity), Swiss/modular grids, typography and type scales, color (including bold/expressive palettes, not only conservative ones), visual hierarchy, component states and forms, motion, UX heuristics, design tokens, light anti-slop patterns, Material Design, Apple HIG, Electron/Tauri, and WCAG 2.2 AA. Use whenever generating UI, turning a design into code, building a layout or design system, choosing spacing/type/color, sizing targets, designing forms or states, adding motion, or checking that an interface is accessible and well-designed — even if the user never says grid, design, or accessibility."
---

# ICRAPUX

A skill for building better sites and apps. The name encodes what it enforces: **I**ndustry-standard sizing & spacing · **C.R.A.P.** (Contrast, Repetition, Alignment, Proximity) · **UX** craft. It spans structure (grids, spacing), visual design (type, color, hierarchy), interaction (states, forms, motion), UX principles, and accessibility — held together by design tokens.

**It is surface-agnostic.** Wherever the UI lives — web, desktop (native or Electron/Tauri), mobile (web or native iOS/Android), or spatial/XR (VR/AR) — the same priorities apply: correct sizing, placement, and accessibility first, then expressive craft on top. The *units and conventions* change per surface (px/rem on web, denser pointer-precise layouts on desktop, dp/sp/pt on native mobile, degrees of visual angle and meters in XR); the *principles* don't.

Apply it whenever you build a UI from scratch, turn a design (Figma frame, screenshot) into code, or review/audit existing UI. The aim: output that looks designed, behaves like a real product, works for everyone — and is spaced and sized like a professional did it.

> **#1 rule of this skill: nail sizing and spacing.** More than anything else, consistent, on-standard sizing and spacing is what makes a UI look credible. Treat the values in "Sizing & spacing — enforce by default" below as the canonical defaults and apply them every time, without being asked.

## Sizing & spacing — enforce by default

These are the always-on, industry-standard numbers. **When generating or designing UI, use only these values — do not invent off-scale spacing or sizes** (no 7/13/15/23px). When *implementing a provided design*, match it, but flag any off-scale values so they can be reconciled. Snap to the nearest step when in doubt.

**Spacing scale (8-point grid)** — all padding, margins, gaps:
`4` (fine detail only) · `8` · `12` · `16` · `24` · `32` · `40` · `48` · `56` · `64`
Multiples of 8; 4 only for tight adjustments. Store as tokens (`references/design-tokens.md`).

**Tap / target sizes** (minimums):
| Platform | Minimum target |
|---|---|
| Android / Material | 48 × 48 dp (≥8 dp apart) |
| iOS / Apple HIG | 44 × 44 pt |
| Web (WCAG 2.2 AA) | 24 × 24 CSS px — aim for 44 × 44 |

**Common component sizes** (anchors — snap to the 8-grid around these):
| Element | Size |
|---|---|
| Button / input height | 40–48 (interactive area ≥ target min) |
| List row min height | 48 dp / 44 pt |
| Top app bar / nav bar | 56 dp (Material) · 44 pt (iOS) |
| Bottom nav / tab bar | 56–80 dp (Material) · 49 pt (iOS) + safe area |
| UI icon sizes | 16 / 20 / 24 |
| Touch icon hit area | 44–48 |

**Breakpoints** — pick ONE system and stay consistent (full tables in `references/web-grids.md`); rough thresholds: phone < 600, tablet ~600–839, desktop 840 +. Mobile-first.

**Body type sizing:** ≥ 16px body on web (`rem`, not `px`); measure 45–75 characters; line-height ~1.5. Full scale in `references/typography.md`.

**Spatial / XR (VR/AR):** size by **angular size** (degrees of visual angle) for the viewing distance, not raw pixels. Interactive targets ≥ ~2–3° (visionOS: ~44 pt visual with a ≥60 pt hit area, 8–16 pt spacing); place primary UI ~0.5–1.5 m away within the ~60° comfortable field of view at eye level. Full guidance in `references/spatial-xr.md`.

**Desktop (precise pointer):** target minimums *relax* from touch — control heights ~28–36px are fine — but keep the **WCAG 24×24 CSS px** floor, full keyboard operability with visible focus, and stay on the 8-point scale. Desktop is legitimately **denser** than touch; don't stretch a phone layout to fill a window. Full guidance in `references/desktop.md`.

The principle is the same on every surface — **consistent, standard-based sizing and adequate, well-spaced targets** — only the units and density differ (px/rem web · ~28–36px pointer-dense desktop · dp/sp/pt native · degrees/meters XR).

Ideally the spacing rhythm derives from the body line height (the Swiss **baseline grid**, `references/swiss-grid.md`) so text and spacing share one beat — the 8-point grid is the pragmatic form of that.

## The CRAP principles (the skill's namesake)

Every layout should satisfy these four — detail and Gestalt/scan-pattern guidance in `references/visual-hierarchy.md`:
- **Contrast** — make different things *obviously* different (size, weight, color). Timid contrast reads as accident.
- **Repetition** — reuse styles (type roles, spacing, button shapes) so it feels like one system.
- **Alignment** — every element aligns to something (the grid); no arbitrary edges.
- **Proximity** — group related items close, separate unrelated ones with space.

## How to use this skill

1. **Apply the sizing/spacing block above on every UI task** — it's the always-on baseline; you don't need to open a file for the common case.
2. **Read the reference file(s) for anything deeper.** Most real builds touch several. Route by need:

   *Structure* — web grid → `references/web-grids.md` · desktop app (native or Electron/Tauri) → `references/desktop.md` · native mobile → `references/mobile-app-grids.md` · spatial/XR (VR/AR) → `references/spatial-xr.md` · building a grid from scratch / editorial layout → `references/swiss-grid.md`
   *Visual design* — type → `references/typography.md` · color (conservative **or** bold/expressive) → `references/color.md` · arranging the eye's path → `references/visual-hierarchy.md`
   *Interaction & product feel* — components, states, forms → `references/components-states-forms.md` · animation, feedback, perceived performance → `references/motion.md`
   *Foundations* — interaction-design decisions/flows → `references/ux-heuristics.md` · styling foundation, consistency, theming → `references/design-tokens.md`
   *Quality* — avoiding broken or generic/"slop" output → `references/anti-patterns.md`
   *Always* — accessibility on every build → `references/accessibility.md`

3. **When auditing**, walk the relevant per-file checklists plus the accessibility audit, and report findings by severity (blocker / should-fix / nice-to-have) — not as a list of rule numbers. Off-scale spacing/sizing is a should-fix; broken accessibility is usually a blocker.

## Other always-on rules

- **Color contrast:** body text ≥ 4.5:1; large text (≥24px / ≥18.66px bold) and UI components/meaningful graphics ≥ 3:1. Never encode meaning in color alone. This floor holds even for bold palettes (`color.md`).
- **Keyboard & focus:** everything interactive is keyboard-reachable in logical order with a visible focus indicator (≥3:1). Don't strip focus outlines without an equally visible replacement.
- **Semantics & labels:** use the right semantic element (`<button>`, `<a>`, ordered headings, real platform controls); every control and non-decorative image gets an accessible name. This is what VoiceOver/TalkBack announce.
- **Respect user settings:** support text resize / Dynamic Type to ≥200%; scalable units (`rem`/`em` web, `sp` Android, Dynamic Type iOS) — never fixed `px` for native body text; honor reduced-motion and dark mode.
- **Build it as a system:** encode type scale, color ramps, spacing, and motion as design tokens named by role, not scattered hard-coded values (`design-tokens.md`).

## Standards vs. style (floors vs. tells)
Two tiers, treated very differently — detail in `references/anti-patterns.md`:
- **Hard floors (never bend)** — sizing/placement on-scale (when designing), accessibility (contrast on must-read/operable elements, keyboard, labels, reduced-motion, XR comfort), valid semantics, never losing user input. These serve UX, which outranks aesthetics, and they apply on **every** surface — web, mobile, and spatial. If a design violates them, implement the correct version and tell the user what changed and why; if they insist, comply and note the impact.
- **Tells / default-but-flexible** — visual expression, especially **color**, and the generic "slop" signatures (default Inter, purple gradients, nested cards, etc.). These are *not* forbidden — they're defaults to recognize so using them is a deliberate choice, not a reflex. Go bold and unconventional for contemporary, artsy, brand, or editorial work; an artist should know the line in order to cross it on purpose. The one rule: never let an aesthetic choice break a hard floor — keep the choice and move the must-read/operable element to a safe zone (`color.md` §5).

## Reference files

*Structure*
- `references/swiss-grid.md` — Swiss/International Typographic Style: principles + step-by-step construction (type-first, baseline grid, modular fields); column vs. modular grids; translation to CSS Grid and mobile.
- `references/web-grids.md` — Responsive/mobile web: 12-column grid, breakpoint tables (Material/Bootstrap/Tailwind), gutters/margins/containers, fluid type, line length.
- `references/mobile-app-grids.md` — Native apps: Material (Android) grid, spacing, dp/sp; Apple HIG (iOS) margins, safe areas, points/@x; size classes and adaptive layout.
- `references/desktop.md` — Desktop apps (native macOS/Windows/Linux + Electron/Tauri): pointer density & target sizing, window/chrome patterns (menu bar, toolbar, sidebar, master–detail, inspector), hover/right-click/drag, keyboard accelerators, per-OS conventions.
- `references/spatial-xr.md` — VR/AR/MR: angular sizing, comfort zones & placement, distance/depth, gaze/hand/controller input, legibility, motion-comfort/safety, AR passthrough, XR accessibility; visionOS / Meta Horizon OS / Android XR / WebXR.

*Visual design*
- `references/typography.md` — Modular type scale, body rules, hierarchy with restraint, pairing, fluid type.
- `references/color.md` — Palette construction; systematic by default but explicit license + techniques for bold/expressive/edgy palettes; proportion; dark mode; staying legible while bold.
- `references/visual-hierarchy.md` — The CRAP principles in depth; size/weight/color/space/position; Gestalt; scan patterns; one focal point; visual weight.

*Interaction & product feel*
- `references/components-states-forms.md` — Every component/data-view state (empty/loading/error/…); form best practices; button hierarchy.
- `references/motion.md` — Purposeful motion; durations/easing; feedback latency & perceived performance; reduced-motion.

*Foundations*
- `references/ux-heuristics.md` — Nielsen's 10; Fitts/Hick/Jakob/Miller/Doherty; defaults, progressive disclosure, forgiveness.
- `references/design-tokens.md` — Primitive→semantic→component tiers, role-based naming, theming, formats/tooling; the connective tissue.

*Always*
- `references/anti-patterns.md` — Two tiers: hard floors (usability/accessibility — fix every time) vs. light "tells" (generic-design defaults to recognize and deliberately override, never hard rules).
- `references/accessibility.md` — WCAG 2.2 AA criteria, Google/Material + Android (TalkBack) + iOS (VoiceOver) specifics, audit workflow with severity rating.
