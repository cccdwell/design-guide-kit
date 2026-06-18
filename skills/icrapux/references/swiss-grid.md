# The Swiss Grid System — Principles & Construction Method

Read this when you are **constructing a grid from scratch** (rather than just picking a framework breakpoint), or when the work is editorial, typographic, brand, or portfolio in nature and you want rational, ordered layout. The Swiss grid is the methodology beneath the practical rules in `web-grids.md` and `mobile-app-grids.md`; the 8-point grid and modular layouts are its descendants.

This is a *way of thinking about layout*, platform-agnostic. The step-by-step construction in §3 is the part to apply most often.

## Table of contents
1. What it is
2. Core principles
3. The construction thought process (apply this)
4. Column grid vs. modular grid
5. Translating to digital (web & mobile)
6. The typographic style that accompanies it
7. When to use it — and when to relax it
8. Checklist

---

## 1. What it is

The Swiss grid comes from the **International Typographic Style** (a.k.a. Swiss Style), developed in Switzerland in the 1950s–60s by designers including **Josef Müller-Brockmann**, Emil Ruder, Karl Gerstner, and Armin Hofmann. Müller-Brockmann's *Grid Systems in Graphic Design* is the canonical reference.

Its central idea: the grid is a tool for **bringing order to information**. Layout is treated as a constructive, rational, near-mathematical activity rather than decorative arrangement. The designer builds an underlying modular structure first, then places every element — type, image, whitespace — in deliberate relationship to it.

## 2. Core principles

- **Order through system.** The grid imposes consistency and makes a body of varied content feel coherent. Using it is a choice to design objectively and systematically rather than by intuition alone.
- **The grid is derived from the typography, not imposed arbitrarily.** Type size and **leading (line height)** come first; the vertical rhythm of the whole layout is built from that line-height unit. This is the **baseline grid** — the atomic vertical unit everything snaps to.
- **Modularity.** The live area is divided into a repeating field/module. Elements span one or more modules, never floating off-system.
- **Whitespace is active.** Empty space is a designed element that creates hierarchy and breathing room — not leftover.
- **Asymmetry over centered symmetry.** Tension and balance come from placement on the grid, typically flush-left.
- **Clarity over decoration.** Every element earns its place; nothing is ornamental.

## 3. The construction thought process (apply this)

This is the sequence Müller-Brockmann describes, adapted so it works for print *and* screens. Walk it in order — each step constrains the next.

1. **Fix the format.** Decide the canvas: page size, artboard, or for screens the design viewport(s) you're working to. Everything is relative to this.
2. **Set the margins.** Choose the outer margins; what's left is the **type area** (the live/printable region). Margins are part of the composition, not just safety padding — generous margins are characteristic of the style.
3. **Choose type size and leading first.** Pick the body text size and its line height. **The leading becomes your baseline unit** — the vertical rhythm the entire layout will lock to. Do this before drawing any columns; the grid grows out of the type.
4. **Build the baseline grid.** Rule the type area into horizontal baselines spaced at the leading (or a clean fraction/multiple of it). All vertical positions — text, image tops/bottoms, spacing — will align to these lines.
5. **Divide into fields (rows).** Group the baselines into **fields/modules** vertically. The **gutter between fields equals one or more lines of leading**, so the baseline grid runs continuously across the gaps. The type area becomes a whole-number multiple of the field-plus-gutter unit.
6. **Divide into columns.** Split the type area horizontally into columns with consistent gutters. Choose the count from the content's needs and the flexibility you want — more fields = more placement options. Common counts: 2, 3, 4, 6, 8 (and finer module grids like 20 or 32 for complex editorial work).
7. **The intersection of columns and rows defines the modules.** Each module is a unit of placement. Text blocks and images occupy whole modules (or runs of them), and image edges crop to module boundaries.
8. **Place content against the system.** Position headlines, body, images, and whitespace by the grid — flush to column edges, aligned to baselines. Hierarchy comes from *which* and *how many* modules something occupies and from the whitespace around it, not from arbitrary nudging.
9. **Hold the discipline, then break it intentionally.** Keep everything on-grid. If you deliberately break the grid for emphasis, make it an obvious, decisive break — not a small misalignment that reads as a mistake.

The key mental shift: **you don't place elements and then space them — you build the structure from the type's rhythm, then let elements fill it.**

## 4. Column grid vs. modular grid

- **Column grid:** vertical columns only. Good for straightforward text/page layouts (the familiar web 12-column grid is this).
- **Modular grid:** columns **and** rows, creating a matrix of modules. This is the fuller Swiss expression — it controls vertical placement too, which is exactly what most digital layouts neglect. Reach for it when you have mixed content (text + images + data) that needs to feel unified, e.g. editorial pages, dashboards, card layouts, brand sites.

## 5. Translating to digital (web & mobile)

The principles map cleanly onto modern tools:

- **Baseline grid → vertical rhythm.** Set a baseline unit and make every vertical measurement (margins, padding, gaps, line boxes) a multiple of it. On the web this is most practical when the baseline aligns with your spacing scale — which is why an **8px baseline** is common: it reconciles the Swiss baseline-rhythm idea with the pragmatic 8-point grid in `web-grids.md`. Set `line-height` so text sits on that rhythm.
- **Modular grid → CSS Grid.** `display: grid` with explicit `grid-template-columns` *and* `grid-template-rows` is a literal modular grid. Use `gap` for the gutters; place items with `grid-column` / `grid-row` spans so they occupy whole modules. (Flexbox is one-dimensional and only gives you the column-grid half.)
- **Type-first sizing.** Define a rational type scale and choose leading before finalizing spacing, so the rhythm derives from the type — the Swiss way — rather than spacing being chosen first.
- **Mobile.** The same baseline-and-module thinking applies; the 8 dp/pt grids in `mobile-app-grids.md` are the platform expression of it. Modules just reflow to fewer columns on narrow screens.

Relationship to the rest of this skill: Swiss grid = *how to construct and reason about* a grid. The breakpoint tables and platform rules = *the concrete responsive/accessibility constraints* that construction must also satisfy. Use both: build it Swiss, ship it accessible.

## 6. The typographic style that accompanies it

The grid travelled with an aesthetic. These are conventions of the *style*, not requirements of the *grid* — apply when the brief fits:
- **Sans-serif type**, historically Akzidenz-Grotesk, later Helvetica and Univers.
- **Flush-left, ragged-right** body text (no justification).
- A **small number of type sizes/weights**, used consistently for hierarchy.
- **Objective photography** over illustration; images cropped to the grid.
- **Limited, often near-monochrome palette** with restrained accent color.
- Generous, intentional whitespace.

## 7. When to use it — and when to relax it

**Reach for it when:** designing from scratch; content is dense or mixed and needs to feel ordered; the work is editorial, brand, portfolio, documentation, or data-heavy; the client/brief values clarity and rigor.

**Relax the *style* (keep the *system*) when:** the brand calls for warmth, playfulness, or expressive/organic layouts. Even then, an underlying baseline + modular structure makes the result more controlled — you can break a grid you actually have, but you can't break one you never built.

## 8. Checklist

When constructing a grid the Swiss way, confirm:
- [ ] Format and margins set first; type area defined.
- [ ] Type size and leading chosen *before* the grid; baseline unit derived from leading.
- [ ] A continuous baseline grid; vertical spacing locks to it.
- [ ] Type area divided into fields/rows with gutters = whole lines of leading.
- [ ] Columns chosen from content needs; consistent gutters.
- [ ] Elements occupy whole modules and align to columns + baselines.
- [ ] Whitespace used deliberately for hierarchy.
- [ ] Any grid-break is decisive and intentional, not a near-miss.
- [ ] On screen: implemented with CSS Grid (rows + columns), baseline-aligned spacing, type-first scale — and still meets the responsive/accessibility rules in the other reference files.
