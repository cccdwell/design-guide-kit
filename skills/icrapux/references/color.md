# Color System

Read this when building a palette or picking colors. The goal is a palette that is *constructed*, not guessed — but **construction is not the same as conservatism.** This file gives a systematic default for clarity-first products and, just as deliberately, the license and the techniques to go bold, expressive, and unconventional when the work calls for it.

## 0. Read this framing first: systematic by default, expressive on purpose

There are two valid modes, chosen by the brief — not a single "correct" palette:

- **Clarity-first products** (SaaS, dashboards, productivity, anything task-heavy): restraint wins. Follow §1–§4. The palette should recede so the content and actions lead.
- **Expressive / contemporary / artsy work** (brand sites, editorial, portfolios, campaigns, music/culture, anything meant to *feel*): be bold. Clashing complementaries, hot saturation, neon-on-near-black, brutalist primaries, retro/vaporwave, monochrome with one jarring accent, unexpected pairings — all fair game. The system underneath (§1) makes boldness intentional rather than messy; it does not require you to tone it down.

**The one line that doesn't move:** text and interactive elements people must read or operate have to stay legible (contrast, see §5 and `accessibility.md`). That is a floor, not a style preference. Everything else — decorative fields, hero type, backgrounds, oversized graphics, mood — is open. You can build a wild, saturated, rule-breaking palette and still keep the few must-read elements readable; §5 shows how. Default to expressive freedom; reserve restraint for the elements that carry meaning.

## 1. Construct a palette (works for both modes)
A complete palette has:
- **Neutrals:** a ramp of grays/off-tints (usually ~7–10 steps, e.g. 50→900) for text, surfaces, borders. Tinting neutrals slightly toward your brand hue makes them feel intentional. This is where most of the screen lives.
- **Brand / primary:** your main hue, with a tint→shade ramp so you have hover/active/subtle variants.
- **Accent / secondary:** one or more supporting hues. In expressive work this is where you get loud.
- **Semantic:** success / warning / error / info — conventionally green / amber / red / blue, but they only need to be *distinguishable and labeled*, never color-only (see §5).

**Build ramps in a perceptual space.** Generating tints/shades in **OKLCH/LCH** (or at least HSL) gives even, predictable steps and lets you hold saturation while varying lightness — far better than eyeballing hex. Keep a consistent lightness scale across hues so colors at the "same step" feel related.

## 2. Proportion: the 60–30–10 guide
A useful *starting* balance: ~60% dominant (usually a neutral/background), ~30% secondary, ~10% accent for emphasis and CTAs. Treat it as a dial, not a law — expressive layouts routinely invert it (e.g. a saturated field as the 60%). The point is *intentional proportion*, not these exact numbers.

## 3. Don't rely on color alone
Independent of style: never encode meaning in hue alone (error, status, selected, chart series). Pair color with text, icon, shape, or pattern. This is both a usability rule and accessibility (WCAG 1.4.1) — and it's freeing, because once meaning is carried elsewhere you can use color purely for feeling.

## 4. Dark mode (if supported)
Don't invert. Instead:
- Use a very dark neutral, **not pure #000**; layer lighter surfaces to show **elevation** (higher = lighter).
- Use off-white text, **not pure #fff**, to cut glare.
- **Desaturate** brand/accent colors slightly — full-saturation hues vibrate on dark.
- Re-check contrast in dark mode independently; pair tokens as `light`/`dark` values of the same semantic name (see `design-tokens.md`).

## 5. Staying bold AND legible (the techniques)
This is how edgy palettes pass without being neutered:
- **Separate "must-read/operable" from "decorative."** Body text, labels, form fields, icons-that-mean-something, and focus rings need contrast (4.5:1 text; 3:1 large text and UI components). Backgrounds, oversized hero type, decorative shapes, and imagery do **not** carry the same floor — go wild there.
- **Large/display type gets latitude:** the threshold for large text is only **3:1**, so big headlines can use punchier color than body copy.
- **Use jarring color in the safe zones:** full-bleed saturated sections, color-blocked panels, gradients, duotones, oversized type as graphic. Then place the few legible-critical elements on a sufficiently contrasting patch (a scrim, a chip, a solid block) so they clear the floor.
- **Pure decoration is exempt** from contrast entirely — lean into it.
- **Check, then ship the boldness:** verify only the handful of must-read/operable elements; everything else is free. The result reads as deliberate and edgy, not careless.

## Checklist
- [ ] Mode chosen from the brief (clarity-first vs. expressive) — palette matches intent.
- [ ] Neutrals + primary(+ramp) + accent(s) + semantic colors defined as tokens.
- [ ] Ramps built in OKLCH/LCH/HSL with even, consistent steps.
- [ ] Proportion is intentional (60–30–10 or a deliberate inversion).
- [ ] No meaning carried by color alone.
- [ ] Dark mode (if any) uses layered near-black surfaces, off-white text, desaturated accents, re-checked contrast.
- [ ] Must-read/operable elements meet contrast (4.5:1 / 3:1); decorative and hero areas left free to be bold.
