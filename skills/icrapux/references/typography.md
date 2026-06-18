# Typography System

Read this when choosing type sizes, weights, pairings, or setting up a type scale. Typography is the other half of the grid: the Swiss baseline grid (`swiss-grid.md`) gives vertical rhythm, this gives the scale and hierarchy that ride on it. Bad type — random sizes, too many weights, wrong line length — is the fastest way a built-fast UI looks subtly wrong.

## 1. Use a modular type scale (not random sizes)
Derive sizes from a single base (usually 16px body on web) multiplied by a ratio. This is what stops the 13/15/19px drift. Pick one ratio for the project:

| Ratio | Name | Feel |
|---|---|---|
| 1.125 | Major second | Tight, dense (dashboards, data) |
| 1.2 | Minor third | Balanced, common for apps |
| 1.25 | Major third | Comfortable, editorial |
| 1.333 | Perfect fourth | Spacious, marketing |
| 1.5 / 1.618 | Perfect fifth / Golden | Dramatic, big headline contrast |

Example (16px base, 1.25): 16 → 20 → 25 → 31 → 39 → 49 → 61. Round to sensible px and store as tokens (see `design-tokens.md`).

## 2. Body text rules
- **Size:** ≥16px on web for body; smaller looks "designed for no one." Use `rem` (accessibility — see `accessibility.md`).
- **Line length (measure):** 45–75 characters. Constrain with `max-width: 65ch`.
- **Line height (leading):** ~1.5 for body; tighter (1.1–1.3) for large headings; looser for small print.
- **Don't justify** body text on the web (rivers, bad hyphenation) — flush-left, ragged-right.

**Example — fixed px vs. scalable, on-scale type:**
```css
/* ✗ fixed px (ignores user zoom/settings) + random sizes off any scale */
body { font-size: 15px; } h2 { font-size: 21px; } h1 { font-size: 34px; }

/* ✓ rem + a 1.25 modular scale from a 16px base (16 → 20 → 25 → 31…) */
:root { font-size: 100%; }            /* respects the browser setting */
body { font-size: 1rem; line-height: 1.5; }      /* 16px */
h2   { font-size: 1.5625rem; }                    /* 25px */
h1   { font-size: clamp(2rem, 1.5rem + 2vw, 3.0517rem); line-height: 1.1; }
```

## 3. Hierarchy with restraint
- **Limit to 2 type families** (often one display/heading + one body), or one good variable family. More than two rarely helps.
- **Limit weights** to ~2–3 in active use (e.g. regular, medium, bold). Build hierarchy from **size, weight, color, and space** — not from piling on fonts.
- Large headings can take slightly **negative letter-spacing**; small caps/labels take slightly **positive** tracking. Body stays at 0.
- Establish named roles: Display, H1–H3, Body, Caption/Label. Each gets a size + weight + line-height + spacing. Store as tokens.

## 4. Pairing fonts
- Pair by **contrast with harmony**: a characterful display face + a neutral, highly legible body face. Avoid pairing two faces that are too similar (looks like a mistake) or two that both shout.
- Safe, high-quality directions: a grotesque sans for body (Inter, Helvetica/Arial, system UI stack) with either a second sans of different character or a serif for display. When unsure, **one excellent family used well beats two used nervously.**
- Always specify a sensible fallback stack and use `font-display: swap` to avoid invisible text on load.

## 5. Fluid & responsive type
Scale headings smoothly between breakpoints with `clamp()`, keeping a legible, resizable floor:
```css
h1 { font-size: clamp(2rem, 1.5rem + 2vw, 3.5rem); line-height: 1.1; }
```
Body text generally shouldn't shrink below 16px at any width. On native, use `sp` (Android) / Dynamic Type (iOS) so the OS scales text — see `mobile-app-grids.md`.

## Checklist
- [ ] One modular scale from a 16px base; sizes stored as tokens, no stray values.
- [ ] Body ≥16px, measure 45–75ch, line-height ~1.5, flush-left.
- [ ] ≤2 families, ≤3 active weights; hierarchy via size/weight/color/space.
- [ ] Named type roles (Display/H1–H3/Body/Caption) defined consistently.
- [ ] Headings tightened; fluid `clamp()` with a legible floor; web uses `rem`.
- [ ] Fallback stack + `font-display: swap`.
