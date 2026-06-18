# Web & Mobile Web — Grid, Breakpoints, Spacing

Read this when building or reviewing responsive web UI (HTML/CSS, React, Vue, etc.) or mobile web. For native app grids see `mobile-app-grids.md`.

## Table of contents
1. The responsive grid model
2. Breakpoint tables (Material, Bootstrap, Tailwind)
3. Margins, gutters, and containers
4. Spacing scale
5. Typography: scalable units, line length, fluid type
6. Common mistakes / review checklist

---

## 1. The responsive grid model

The standard web layout grid is **12 columns** — divisible by 2, 3, 4, and 6, so it adapts to many layouts (halves, thirds, quarters). A grid has three parts:
- **Columns** — content sits in these.
- **Gutters** — the gaps *between* columns.
- **Margins** — the space between the outermost columns and the screen/container edge.

On small screens, collapse toward fewer columns (often 4) and stack content vertically. On large screens, expand to the full 12 and constrain total width with a container so line lengths stay readable.

Prefer modern CSS layout: **CSS Grid** for two-dimensional page structure, **Flexbox** for one-dimensional component layout. Use a 12-column grid framework only when it earns its keep.

---

## 2. Breakpoint tables

Breakpoints are min-width thresholds where layout changes. Pick **one** system and stay consistent. Below are the three most common. Don't invent random breakpoints to patch a single screen size — design from content out.

### Material 3 window size classes (width, in dp)
| Class        | Width range   | Typical device                        |
|--------------|---------------|---------------------------------------|
| Compact      | 0–599         | Phone, portrait                       |
| Medium       | 600–839       | Tablet portrait, foldable, large phone landscape |
| Expanded     | 840–1199      | Tablet landscape, desktop             |
| Large        | 1200–1599     | Desktop                               |
| Extra-large  | 1600+         | Large desktop, ultrawide              |

### Bootstrap 5
| Token | Min width |
|-------|-----------|
| (xs)  | <576px    |
| sm    | ≥576px    |
| md    | ≥768px    |
| lg    | ≥992px    |
| xl    | ≥1200px   |
| xxl   | ≥1400px   |

### Tailwind CSS (default)
| Token | Min width |
|-------|-----------|
| (base)| <640px    |
| sm    | ≥640px    |
| md    | ≥768px    |
| lg    | ≥1024px   |
| xl    | ≥1280px   |
| 2xl   | ≥1536px   |

**Mobile-first:** write base styles for the smallest screen, then layer `min-width` media queries / responsive prefixes upward. This is the default in Tailwind and Bootstrap and produces simpler, less error-prone CSS.

---

## 3. Margins, gutters, and containers

- **Gutters:** commonly **16px** (compact) to **24px** (comfortable). Keep them consistent within a layout.
- **Outer margins:** at least **16px** on phones so content doesn't touch the edge; grows on larger screens.
- **Container max-width:** cap content width so lines don't get too long on wide monitors. Common max-widths land around **1140–1280px** for general content; **640–720px** for long-form reading. Center the container and let margins absorb the extra space.
- Everything should still align to the **8px spacing scale** (see below).

---

## 4. Spacing scale

Use an 8-based scale for padding, margins, and gaps:

```
4   (fine adjustment only)
8
12  (sub-step)
16
24
32
40
48
56
64
```

Express it as design tokens / CSS custom properties or a Tailwind spacing scale rather than hard-coded values, so spacing stays consistent and themeable:

```css
:root {
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
}
```

**Example — off-scale vs. on-scale** (the single most common tell of un-designed UI):
```css
/* ✗ arbitrary, off-scale values */
.card { padding: 13px 19px; gap: 7px; margin-bottom: 23px; border-radius: 5px; }

/* ✓ everything on the 8-point scale (via tokens) */
.card { padding: 16px 24px; gap: 8px; margin-bottom: 24px; border-radius: 8px; }
```

---

## 5. Typography: scalable units, line length, fluid type

- **Use relative units for text:** `rem`/`em`, not `px`, so the layout honors the user's browser font-size setting and zoom. WCAG requires text to scale to **200%** without breaking (1.4.4) and content to **reflow** at 320 CSS px width without 2D scrolling (1.4.10).
- **Line length (measure):** aim for **45–75 characters** per line for body text. Too wide hurts readability; constrain with `max-width` (e.g. `65ch`).
- **Line height:** ~1.5 for body text. WCAG 1.4.12 requires no loss of content when users override line-height to 1.5, paragraph spacing to 2×, letter-spacing to 0.12×, word-spacing to 0.16× — so avoid fixed-height text containers that would clip.
- **Fluid type** (optional): `clamp()` lets font size scale smoothly between breakpoints, e.g. `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem);` — but always keep a floor that remains legible and resizable.

---

## 6. Common mistakes / review checklist

When generating or reviewing web UI, check:
- [ ] Spacing values are multiples of 8 (4 only for fine tuning) — no stray 7/15/23px.
- [ ] One consistent breakpoint system; mobile-first media queries.
- [ ] Content has a max-width container; body line length ~45–75 chars.
- [ ] Body text uses `rem`/`em`, not `px`; layout survives 200% zoom and 320px reflow.
- [ ] Tap/click targets ≥24×24 CSS px (ideally 44×44), with adequate spacing.
- [ ] Text contrast ≥4.5:1; large text and UI borders/icons ≥3:1.
- [ ] Visible focus styles on all interactive elements.
- [ ] Semantic HTML (`<button>`, `<nav>`, headings in order) — not `<div onclick>`.
- [ ] No information conveyed by color alone.

For the full accessibility audit, see `accessibility.md`.
