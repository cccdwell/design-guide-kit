# Component States & Forms

Read this when building any interactive component or form. This is where most real-world UX failures live — and exactly what gets skipped when moving fast. A component isn't done when the happy path renders; it's done when every state is handled.

## 1. Every interactive component needs its states
Design and implement all of these, not just the default:
- **Default** — resting.
- **Hover** (pointer devices) — affordance that it's interactive.
- **Focus** — visible keyboard focus ring (≥3:1, never removed without replacement — see `accessibility.md`).
- **Active / pressed** — feedback at the moment of interaction.
- **Disabled** — visually muted *and* non-operable (and explain *why* if not obvious).
- **Loading** — for actions that take time; prevent double-submit.
- **Selected / checked / current** — for toggles, tabs, nav.
- **Error** — for invalid inputs.

A component missing hover/focus/active feels dead; missing loading/error feels broken under real conditions.

## 2. Every data view needs its states
Any view that loads or displays data must handle:
- **Empty** — first-run or no results. This is an *opportunity*, not a dead end: explain what goes here and offer the action to fill it. Never show a blank void.
- **Loading** — prefer **skeleton screens** over spinners for content (feels faster, less layout shift); spinner only for short, indeterminate waits.
- **Partial / loading-more** — pagination/infinite scroll.
- **Error** — say what went wrong in plain language and offer a retry/next step.
- **Ideal / populated** — the normal case.
- **Too much** — long text, huge numbers, 100 items: truncate, wrap, or paginate gracefully. Design for the overflow, not just the demo data.

## 3. Forms — the high-failure zone
- **Labels:** always visible, **above the field** (fastest to scan, survives autofill and zoom). **Never use placeholder text as the label** — it vanishes on input and fails accessibility.
- **Optional vs required:** be consistent. If most fields are required, mark the *optional* ones; don't litter asterisks. Programmatically mark required (`required`/`aria-required`).
- **Input types & autofill:** use the right type (`email`, `tel`, `number`) and `autocomplete` attributes — better mobile keyboards, fewer errors, supports WCAG 1.3.5.
- **Validation timing:** validate a field **on blur** (after they leave it), not on every keystroke (which nags). Re-validate on submit. For passwords/format rules, show requirements up front.
- **Errors:** show the message **next to the field**, in text (not color alone), describing how to fix it — not just "invalid." Move focus to the first error. Keep it recoverable.
- **Never destroy input:** don't clear the form (or fields) on a failed submit. Preserve what they typed. (WCAG 2.2 3.3.7 — don't force redundant re-entry.)
- **One primary action:** a clear primary submit; secondary actions de-emphasized. Guard destructive actions (confirm, or make them undoable).
- **Grouping:** group related fields with proximity and (if long) sections; keep forms as short as honestly possible.

**Example — placeholder-as-label vs. real label:** a placeholder vanishes on input, fails screen readers, and disappears under autofill.
```html
<!-- ✗ no real label; "Email" is just a placeholder -->
<input type="text" placeholder="Email">

<!-- ✓ visible label above, correct type, autofill + screen-reader support -->
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" required>
```

## 4. Buttons & actions
- Clear hierarchy: **one primary** (filled), **secondary** (outline/tonal), **tertiary** (text/ghost). Don't show two competing primaries.
- Label with a **verb** describing the outcome ("Save changes", "Send invite") — not "OK"/"Submit" where avoidable.
- Hit area meets target-size minimums (`accessibility.md`); disabled state explains itself; loading state blocks re-clicks.

## Checklist
- [ ] Interactive components handle default/hover/focus/active/disabled/loading/selected/error.
- [ ] Data views handle empty/loading(skeleton)/partial/error/populated/overflow.
- [ ] Labels visible and above fields; no placeholder-as-label.
- [ ] Validation on blur + submit; errors in text, beside the field, with a fix; focus moved to first error.
- [ ] Form input never lost on error; right input types + autocomplete.
- [ ] One primary action per view; verbs on buttons; destructive actions guarded.
