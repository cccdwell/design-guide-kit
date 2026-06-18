# Native Mobile App — Grid, Layout, Density

Read this when building or reviewing native mobile UI: Android (Jetpack Compose, XML/Views), iOS (SwiftUI, UIKit), or cross-platform (React Native, Flutter). For web see `web-grids.md`.

## Table of contents
1. Units & density (the thing web doesn't have)
2. Android / Material Design layout
3. iOS / Apple Human Interface Guidelines layout
4. Safe areas & insets
5. Adaptive layout across screen sizes
6. Review checklist

---

## 1. Units & density

Mobile platforms abstract away physical pixels so a layout looks consistent across screens of different pixel densities.

- **Android — dp (density-independent pixels):** 1 dp = 1 px on a 160-dpi (mdpi) screen; the system scales up on denser screens. Use **dp** for all layout dimensions.
- **Android — sp (scale-independent pixels):** like dp but also scales with the user's font-size accessibility setting. Use **sp** for *all text*. Never use dp or hard pixels for text — it breaks font scaling (an accessibility failure).
- **iOS — points (pt):** the logical unit. Physical pixels are pt × the device scale factor (@2x, @3x). Use **pt**; the system renders at the right resolution. iOS text scales via **Dynamic Type**, not a separate unit — use text styles (e.g. `.body`, `.headline`) so text honors the user's preferred size.

Everything below is in these logical units, not raw pixels.

**Example — text units (Android):** using `dp`/`px` for text silently breaks the user's font-size accessibility setting.
```kotlin
// ✗ fixed — ignores the user's font scale
Text("Welcome", fontSize = 16.dp)        // or hard 16px
// ✓ scales with accessibility font size
Text("Welcome", fontSize = 16.sp)
```
On iOS the equivalent is using a Dynamic Type style (`.font(.body)`) instead of a fixed point size.

---

## 2. Android / Material Design layout

### 8 dp grid
Material aligns components and spacing to an **8 dp square grid** (8, 16, 24, 32…). Smaller elements — icons, type, and some component internals — may align to a **4 dp grid**. Keep spacing on this grid for visual rhythm.

### Layout grid (columns / gutters / margins)
Material uses a responsive column grid. On a typical phone:
- **Margins:** commonly **16 dp** (can be 24 dp for more breathing room).
- **Gutters:** commonly **16 dp**.
Column count grows with the window size class (see §5). Body margins and gutters stay on the 8 dp grid.

### Touch targets
Minimum **48×48 dp** for any tappable target, even if the visual icon is smaller (pad the hit area). Keep **≥8 dp** between adjacent targets. This is both a Material rule and a Google accessibility requirement.

### Component sizing (reference points)
- Standard app bar height: 56 dp.
- List item min height: 48 dp (one line) / 56–72 dp (denser content).
- FAB: 56 dp (default), 40 dp (mini).
These are anchors — when in doubt, snap to the 8 dp grid.

---

## 3. iOS / Apple Human Interface Guidelines layout

Apple does **not** mandate a rigid column grid the way Material does. iOS layout is driven by **layout margins, safe areas, stacks, and standard spacing** instead. Conventions:

### Spacing
An **8 pt soft grid** is the de-facto convention (8, 16, 24…). The system standard spacing between sibling elements is commonly **8 pt**, and default content margins are around **16–20 pt** from screen edges (use the layout margin / readable content guides rather than hard-coding when possible). In SwiftUI, prefer default `padding()` and `Spacer()` plus the system spacing rather than magic numbers.

### Touch targets
Minimum **44×44 pt** for controls. This is the long-standing Apple guideline; smaller tappable glyphs should still have a 44×44 hit region.

### Component sizing (reference points)
- Navigation bar: 44 pt (standard) / large-title variants taller.
- Tab bar: ~49 pt + bottom safe area.
- Standard table row: 44 pt min.

### Type
Use **Dynamic Type** text styles so text scales with the user's setting and supports larger accessibility sizes. Don't lock font sizes.

---

## 4. Safe areas & insets

Modern phones have notches, Dynamic Island, rounded corners, gesture/home indicators, and status bars. **Lay out within the safe area** so content isn't clipped or hidden:
- **iOS:** respect `safeAreaInsets` (SwiftUI `.safeAreaInset` / `ignoresSafeArea` only deliberately for backgrounds).
- **Android:** handle **window insets** (status bar, navigation bar, display cutout, IME/keyboard) with the insets APIs; for edge-to-edge layouts, apply insets as padding so controls stay reachable.
Backgrounds and decorative imagery may extend edge-to-edge; **interactive and text content should not**.

---

## 5. Adaptive layout across screen sizes

Apps run on phones, foldables, tablets, and desktop (iPadOS, Android large screens, ChromeOS, Mac Catalyst). Don't hard-code one phone width.

- **Android:** drive layout off **window size classes** — Compact (<600 dp width), Medium (600–839), Expanded (840+). Expand columns and switch navigation patterns (bottom bar → navigation rail → permanent drawer) as width grows.
- **iOS:** use **size classes** (compact/regular width & height), Auto Layout / SwiftUI adaptive containers, and split views on regular-width (iPad) layouts.
- Reflow content into more columns on wider screens rather than just stretching phone layouts.

(The dp width ranges match the Material window size classes in `web-grids.md` §2 — the same thresholds apply to adaptive app layout.)

---

## 6. Review checklist

When generating or reviewing native mobile UI, check:
- [ ] Layout dimensions in dp/pt; **text in sp (Android) or Dynamic Type (iOS)** — not hard pixels.
- [ ] Spacing on the 8 dp/pt grid (4 only for fine detail).
- [ ] Tap targets ≥48 dp (Android) / ≥44 pt (iOS), with ≥8 dp spacing.
- [ ] Content inside safe areas / window insets; nothing under the notch, home indicator, or keyboard.
- [ ] Text contrast ≥4.5:1; large text & icons/controls ≥3:1.
- [ ] Every control/image has an accessible label (`contentDescription` / accessibility label) for TalkBack/VoiceOver; decorative items marked as such.
- [ ] Layout adapts across size classes — not locked to one phone width.
- [ ] Font scaling honored up to large accessibility sizes without clipping.

For the full accessibility audit, see `accessibility.md`.
