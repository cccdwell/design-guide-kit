# Design Tokens — The Connective Tissue

Read this when setting up a project's styling foundation, or any time you've defined a scale (type, color, spacing, motion) and want it to stay consistent and themeable. Tokens are what turn the rules in the other reference files from one-off decisions into a reusable **system**. This is the highest-leverage setup step: define tokens once, and every component inherits good, consistent defaults.

## 1. What a token is
A **design token** is a named value — the single source of truth for a design decision. Instead of `color: #2563eb` scattered across files, you reference `--color-action`. Change the token, everything updates; theme it, everything re-themes.

## 2. The three tiers (name by role, not by looks)
1. **Primitive / global** — raw values, the raw palette of the system:
   `--blue-500: #2563eb;` `--space-4: 16px;` `--font-size-3: 1.25rem;`
   Never reference these directly in components — they're the ingredients.
2. **Semantic / alias** — meaning-based names that point at primitives. **This is the layer components use:**
   `--color-action: var(--blue-500);` `--color-text-primary: var(--gray-900);`
   `--color-surface: var(--gray-50);` `--space-inset-md: var(--space-4);`
   Naming by *role* (not `--color-blue`) is what makes theming and dark mode possible — you reassign the alias, not every usage.
3. **Component (optional)** — scoped to one component when it needs its own knob:
   `--button-padding-x: var(--space-inset-md);`

## 3. What to tokenize (pulls the whole skill together)
- **Color** — primitive ramps + semantic roles (text, surface, border, action, success/warning/error). Pair `light`/`dark` values per semantic name. (`color.md`)
- **Spacing** — the 8-based scale. (`web-grids.md` / `mobile-app-grids.md`)
- **Typography** — font families, the modular size scale, weights, line-heights, named roles (Display/H1/Body…). (`typography.md`)
- **Radii, borders, shadows/elevation** — consistent corner radii and elevation steps.
- **Motion** — durations and easing curves. (`motion.md`)
- **Breakpoints / z-index** — shared thresholds and layering scale.

## 4. Theming
Because components consume the **semantic** layer, a theme is just a different mapping of semantic → primitive:
```css
:root { --color-surface: var(--gray-50);  --color-text-primary: var(--gray-900); }
[data-theme="dark"] { --color-surface: var(--gray-900); --color-text-primary: var(--gray-50); }
```
Light/dark, brand variants, and white-label skins all become swaps at this layer — no component changes. (For a project's own brand values, this is also where a house-system file would plug in.)

## 5. Formats & tooling
- **CSS custom properties** for web runtime theming (above).
- **JS/TS objects** for React/RN, or a Tailwind config `theme.extend`.
- **DTCG JSON** (Design Tokens Community Group format) as a tool-agnostic source of truth; **Style Dictionary** transforms one token source into CSS/JS/iOS/Android outputs so web and native share values.
Pick what fits the stack; the principle (primitives → semantic → component, named by role) is constant.

## Checklist
- [ ] Decisions live in tokens, not hard-coded values in components.
- [ ] Three tiers: primitive → semantic (components use this) → optional component.
- [ ] Semantic names describe **role** (`--color-action`), not appearance (`--color-blue`).
- [ ] Color/spacing/type/radii/elevation/motion/breakpoints all tokenized.
- [ ] Semantic tokens have light/dark (and any brand) variants for theming.
- [ ] Cross-platform projects share a single token source (e.g. DTCG + Style Dictionary).
