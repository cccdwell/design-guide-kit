# Anti-Patterns — Floors vs. Tells

Read this to avoid the things that make UI feel broken or generic. It has **two tiers, treated very differently:**

- **Tier 1 — Hard floors.** These hurt usability or accessibility. They are *not* stylistic and do **not** bend, because they serve UX, which outranks aesthetics. Fix them every time.
- **Tier 2 — Tells.** These are the signatures of generic, auto-generated design. They are **not crimes** — they're *defaults to recognize so your use of them is a choice, not a reflex*. An artist should know exactly where the line is in order to step over it on purpose. Break any of these deliberately; just don't reach for them by accident.

The guiding rule: **be as expressive and unconventional as the work wants — but never at the cost of a Tier 1 floor.** If an aesthetic choice collides with legibility or reach, keep the choice and move the must-read/operable element to a safe zone (see `color.md` §5); don't sacrifice the floor.

## Tier 1 — Hard floors (fix every time)

These map to the rest of the skill; violating them is a bug, not a style.

- **Off-scale sizing/spacing when designing** — stray 7/13/15/23px values instead of the 8-point scale. (Matching a provided design is fine; flag the off-scale values.) → hub + `web-grids.md` / `mobile-app-grids.md`
- **Undersized or cramped targets** — tap targets below 44–48 / hit areas with no breathing room / controls jammed together. → `accessibility.md`, `spatial-xr.md`
- **Insufficient contrast on must-read or operable elements** — body text under 4.5:1, UI/icons under 3:1. → `color.md`, `accessibility.md`
- **Illegible text** — too small (<16px web body), too thin, too long a measure (>~75 chars), or set over a busy background with no scrim.
- **Meaning by color alone** — error/status/selected shown only by hue. → `accessibility.md`
- **Broken keyboard/focus** — no visible focus ring, illogical tab order, mouse-only or gesture-only interactions with no alternative.
- **Missing component states** — no empty/loading/error/disabled handling; forms that clear user input on error. → `components-states-forms.md`
- **Layout shift** — content jumping as things load (no reserved space). → `motion.md`
- **Inaccessible motion** — ignoring reduced-motion; large parallax/auto-motion with no calm alternative. → `motion.md`
- **XR comfort failures** — head-locked content, no stable frame of reference, content forcing constant neck strain or placed < 0.5 m. → `spatial-xr.md`

Placement, sizing, and accessibility are the floor on **every** surface — web, mobile, and spatial. They don't negotiate with style.

## Tier 2 — Tells (recognize, then choose)

These are the fingerprints of "design with the guidance switched off." None is forbidden — each is just the *predictable default*. Use them when you mean to; avoid using them by habit.

**Type**
- Defaulting to **Inter / system-UI / Arial for everything** because it's the path of least resistance. A distinctive typeface (or even one deliberate weight/pairing decision) instantly de-genericizes a design. Inter is fine *if chosen* — not if defaulted.

**Color**
- **Purple-to-blue gradients** as the reflexive "techy" accent.
- **Pure black (#000) and pure gray, untinted** — tinting neutrals toward a hue reads as intentional; flat #000/#888 reads as undesigned.
- **Gray text on a colored background** — usually a contrast problem too (see Tier 1), but even when it passes it looks generic.

**Layout & structure**
- **Cards inside cards inside cards** — nesting containers for everything instead of using space and hierarchy.
- **The rounded-square icon tile above every heading** — the ubiquitous little gradient-or-tinted square with an icon in it.
- **The formula hero** — big number + tiny label + glowing accent, repeated without thought.
- **Glassmorphism reached for as default "depth"** — blur-and-transparency as a reflex rather than a deliberate material choice. (In XR, glass is a real platform material — different context, see `spatial-xr.md`.)

**Motion**
- **Bounce / elastic easing** as the default transition — often reads dated; prefer ease-out unless the brand wants playfulness. → `motion.md`

**Example — the reflex vs. a deliberate choice** (neither is *wrong* — the point is intent):
```css
/* ✗ autopilot: the default techy gradient + untinted gray text */
.hero { background: linear-gradient(135deg, #7c3aed, #2563eb); }
.hero p { color: #888888; }

/* ✓ deliberate: a chosen palette + tinted neutral that reads as designed */
.hero { background: var(--brand-surface); }      /* a real palette decision */
.hero p { color: var(--text-secondary); }        /* neutral tinted toward brand */
```
If the gradient is genuinely the look you want, keep it — just make it a decision, not a default.

## How to use this
When generating UI: satisfy every **Tier 1** floor automatically, and **notice** when you're about to emit a **Tier 2** tell. If it's a deliberate fit for the brief, keep it. If it's autopilot, pick something more distinctive. When auditing: Tier 1 violations are **blockers/should-fix**; Tier 2 tells are **observations** ("this reads as a default — intended?"), never hard failures.
