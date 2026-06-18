# Accessibility — WCAG 2.2 AA + Platform Guidance

Accessibility applies to **every** platform. Read this for any UI build or audit. It covers the standard (WCAG 2.2 Level AA), Google/Material and Android specifics, Apple/iOS specifics, and an audit workflow.

WCAG 2.2 (W3C Recommendation, October 2023) is the current version. **Level AA** is the target for most products and the basis of most legal requirements (ADA, EN 301 549, Section 508). Google's Material accessibility guidance and Apple's accessibility guidance both align with WCAG; the platform sections below note where they add concrete numbers.

## Table of contents
1. The four POUR principles
2. WCAG 2.2 AA — the success criteria that matter most for UI
3. Color & contrast (with exact ratios)
4. Target size & spacing
5. Google / Material & Android (TalkBack) specifics
6. Apple / iOS (VoiceOver) specifics
7. Audit workflow & severity rating

---

## 1. The four POUR principles
WCAG is organized under four principles. Content must be:
- **Perceivable** — users can perceive it (contrast, text alternatives, captions, not color-only).
- **Operable** — users can operate it (keyboard, enough time, no seizure triggers, navigable, big enough targets).
- **Understandable** — readable, predictable, with input help and clear errors.
- **Robust** — works with assistive tech now and as tech evolves (valid semantics, name/role/value).

---

## 2. WCAG 2.2 AA — key success criteria for UI

Grouped by what you actually do when building. New-in-2.2 criteria are marked **[2.2]**.

**Text & content alternatives**
- 1.1.1 Non-text Content — images/icons need text alternatives; decorative ones marked empty/hidden.
- 1.3.1 Info & Relationships — structure conveyed visually (headings, lists, tables, labels) must exist in markup/semantics.
- 1.3.5 Identify Input Purpose — common fields (name, email) expose autocomplete purpose.

**Color & visual**
- 1.4.1 Use of Color — color is never the only means of conveying info.
- 1.4.3 Contrast (Minimum) — text 4.5:1; large text 3:1. (See §3.)
- 1.4.11 Non-text Contrast — UI components & meaningful graphics 3:1.
- 1.4.4 Resize Text — usable at 200% zoom.
- 1.4.10 Reflow — no 2D scroll at 320 CSS px width (≈400% zoom).
- 1.4.12 Text Spacing — no clipping when users bump line/letter/word/paragraph spacing.
- 1.4.13 Content on Hover or Focus — hover/focus popups are dismissable, hoverable, persistent.

**Keyboard & focus**
- 2.1.1 Keyboard — all functionality available from keyboard.
- 2.1.2 No Keyboard Trap — focus can always move away.
- 2.4.3 Focus Order — logical, meaningful order.
- 2.4.7 Focus Visible — keyboard focus indicator is visible.
- **[2.2]** 2.4.11 Focus Not Obscured (Minimum) — focused element isn't entirely hidden by sticky headers/footers etc.
- **[2.2]** 2.5.7 Dragging Movements — drag actions have a single-pointer alternative.
- **[2.2]** 2.5.8 Target Size (Minimum) — interactive targets ≥24×24 CSS px (with spacing/inline/essential exceptions). (See §4.)

**Navigation & input help**
- 2.4.4 Link Purpose (In Context) — link text makes sense.
- 2.4.6 Headings & Labels — descriptive.
- 3.2.x Predictable — no surprise context changes on focus/input.
- 3.3.1 Error Identification / 3.3.2 Labels or Instructions / 3.3.3 Error Suggestion — clear labels and error help.
- **[2.2]** 3.3.7 Redundant Entry — don't make users re-enter info already given in the same process.
- **[2.2]** 3.3.8 Accessible Authentication (Minimum) — don't require a cognitive test (e.g. solving a puzzle, transcribing) with no alternative.

**Robust**
- 4.1.2 Name, Role, Value — every UI control exposes its name, role, and state to assistive tech.
- 4.1.3 Status Messages — status updates announced without moving focus (e.g. `aria-live`).

---

## 3. Color & contrast (exact ratios)

| Content | Minimum ratio (AA) |
|---|---|
| Body text | **4.5:1** |
| Large text (≥24px / ≥18.66px bold; on mobile roughly ≥18pt / ≥14pt bold) | **3:1** |
| UI components & meaningful graphics (icon, input border, focus ring, chart segment, toggle) | **3:1** |
| Disabled controls & pure decoration | no requirement |

Contrast is the ratio between the foreground luminance and the **adjacent** background it sits on. Check text against its actual background (including over images/gradients — add a scrim if needed). AAA raises text to 7:1 / large 4.5:1 if you want a stronger target.

**Never rely on color alone** (1.4.1): error states get an icon or text, not just red; chart series get labels/patterns, not just hue; links in body text get an underline or other non-color cue.

---

## 4. Target size & spacing

| Platform / standard | Minimum target |
|---|---|
| WCAG 2.2 AA (2.5.8) | **24×24 CSS px** |
| WCAG AAA (2.5.5, enhanced) | 44×44 CSS px |
| Apple HIG (iOS) | **44×44 pt** |
| Google / Material (Android) | **48×48 dp**, ≥8 dp apart |

Practical rule: design to **44–48** so you satisfy mobile platform guidance and the WCAG AAA target at once; 24 is the bare web floor. The *hit area* (padding/hitbox) is what counts — a 16px glyph is fine if its tappable region meets the minimum.

**Example — tiny icon button + visible focus** (two floors at once):
```css
/* ✗ 16px glyph, no padding → ~16px hit area; focus removed */
.icon-btn { width: 16px; height: 16px; }
.icon-btn:focus { outline: none; }

/* ✓ glyph stays 16px but the hit area is ≥44px; focus stays visible */
.icon-btn { display: inline-flex; align-items: center; justify-content: center;
            min-width: 44px; min-height: 44px; }
.icon-btn:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
```

---

## 5. Google / Material & Android specifics

Google's accessibility guidance (Material Design + Android) operationalizes WCAG with concrete numbers and Android APIs:
- **Touch targets:** ≥48×48 dp (matches §4).
- **Contrast:** 4.5:1 text / 3:1 large text & icons (matches §3).
- **Content labels:** set `contentDescription` (Views) or `contentDescription`/semantics (Compose) on actionable and informative elements so **TalkBack** announces them; mark decorative images as `null`/decorative.
- **Text scaling:** use **sp** for text and don't disable font scaling; verify layouts at large font sizes.
- **Touch & focus:** ensure a logical focus traversal order; support switch access and keyboard.
- **Don't rely on color alone**; provide state via text/icon/shape.
- **Test with:** TalkBack, the **Accessibility Scanner** app, and Espresso accessibility checks. On web, Google's **Lighthouse** accessibility audit and **axe** are good first passes (automated tools catch ~30–40% of issues — manual checks still required).

---

## 6. Apple / iOS specifics

Apple's accessibility guidance aligns with WCAG and adds platform tools:
- **Touch targets:** ≥44×44 pt.
- **VoiceOver:** give controls an accessibility **label** (and hint/value/traits where useful); group and order elements logically; mark decorative items hidden from accessibility.
- **Dynamic Type:** use built-in text styles so text scales; test at the largest accessibility sizes; avoid truncation.
- **Contrast & motion:** support **Increase Contrast** and **Reduce Motion** settings; don't conduct essential info through color alone.
- **Test with:** VoiceOver, the **Accessibility Inspector** (Xcode), and the Environment Overrides for Dynamic Type / contrast.

---

## 7. Audit workflow & severity rating

When asked to review/audit a UI for accessibility:

1. **Automated pass** (if web): run axe / Lighthouse mentally or in code — catches missing alt text, contrast, missing labels, landmark issues. Note it only finds a fraction of problems.
2. **Keyboard / focus pass:** tab through everything. Is order logical? Is focus always visible? Any traps? Anything reachable only by mouse/hover?
3. **Screen-reader pass:** does every control have a sensible name/role/state? Are headings in order? Are images labeled or hidden appropriately? Are status updates announced?
4. **Visual pass:** contrast ratios (§3), color-only info (§4 of grid), target sizes (§4), text at 200%/large Dynamic Type, reflow at 320px.
5. **Forms pass:** every field labeled; errors identified in text with suggestions; no redundant re-entry; no cognitive-test-only auth.

**Report findings by severity, not just by criterion number:**
- **Blocker** — prevents a group of users from completing a task (e.g. unlabeled submit button, keyboard trap, 2:1 contrast on primary CTA).
- **Should-fix** — significant friction but workaround exists (e.g. low-contrast helper text, illogical focus order).
- **Nice-to-have** — polish (e.g. could add skip-link, slightly tighter target spacing).

For each finding, give the specific element, the criterion it touches, why it matters for real users, and a concrete fix.
