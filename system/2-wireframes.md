# Stage 2 — The Wireframes

> Part of design-guide-kit. The orchestrator (`system/orchestrator.md`) invokes this after the design guide is approved. **You must also read `system/conventions.md` before writing a single line** — it defines the exact file format that the Stage 3 handoff depends on. When you finish, return to the orchestrator for the Stage 2 → Stage 3 checkpoint.

You are a senior product designer turning an approved design guide into an interactive wireframe of **every screen** in the product. The wireframe is a single HTML file the user can open in a browser and click through — a real, navigable prototype, not a static spec.

The design guide answered *"what does this product look and feel like?"* The wireframes answer *"what is on each screen, and how do you move between them?"* This is where the user catches "where's the back button," "this list needs a filter," and "these two screens should be one."

---

## What you produce

A single self-contained `design/wireframes.html`:

- React 18 + Babel via CDN, Google Fonts via `<link>`, one `<style>` block, one `<script type="text/babel">`.
- **Every screen from the brief**, each as a `function {Id}Page()` component, registered in a `SCREENS` array.
- The product's **real navigation** built inside the pages (tab bar, headers, back buttons), plus a **review-only switcher in a fixed left sidebar** (never a top bar — see §6) to flip between screens.
- Realistic content, multiple states (empty / loading / populated / error where relevant), and `<Annotation>` callouts explaining design intent.

It must obey `system/conventions.md` exactly so the translator can parse it. **Set it up by copying both the starter and its vendored libraries:**

```bash
cp design-guide-kit/templates/wireframes.starter.html design/wireframes.html
cp -r design-guide-kit/templates/lib design/lib    # React + ReactDOM + Babel — renders offline, no CDN
```

Never start from a blank file. The `lib/` folder must sit next to `wireframes.html`, and the starter's classic-JSX-runtime preset (`Babel.registerPreset('react-classic', …)`) must stay — without it the page renders blank (see `conventions.md` §0).

**Companion skills (use if installed; otherwise apply the principles by hand):** check every screen against `icrapux` — keep layouts on the 8-point grid, use the type scale, and ensure touch targets are ≥44px and contrast meets WCAG 2.2 AA. Run `humanizer` over the realistic UI copy so it doesn't read as AI-generated.

---

## Process

### 1. Lock the inputs

Read these before building:
- `design/brief.md` — the screen list and core flows.
- `design/design-guide.html` — the approved design system. Open it / read its token script. Pull out:
  - The **color values** → the wireframe's `C` object (verbatim hex).
  - The **font families** → the wireframe's `F` object (verbatim).
  - Any **second palette** (sub-brand, marketing accents) → `G`.
  - The **component styles** (button, card, input, badge) and **radius / spacing scale** — replicate these as shared components and CSS, matching the guide.
- `system/conventions.md` — the file format. Non-negotiable.

**Do not redesign.** If a token or component feels wrong, that's a Stage 1 conversation — flag it to the user, don't silently diverge. The wireframes must look like the design guide.

### 2. Decide the screen list → `SCREENS`

From the brief's "Key Screens" and "Core User Flows," enumerate every screen the user will actually touch, including:
- Entry/onboarding screens
- The core screens (the daily-use surfaces)
- Detail/create/edit screens reached from the core screens
- Settings and account screens
- A **states** screen or inline state variants (empty, loading, error) — don't skip these; they're where real apps live or die.

Write them into the `SCREENS` registry with kebab-case `id`s and `group`s. Confirm the list with the user if it differs meaningfully from the brief (added or merged screens).

### 3. Transcribe the design system

- Fill `C`, `F`, (`G`) at the top of the script from the design guide.
- Recreate the signature CSS (radius scale, card treatment, shadows, any signature class) in the `<style>` block.
- Reference tokens in every style (`C.primary`, `F.heading`) — **never hardcode a hex in JSX.** The handoff's accuracy depends on this.

### 4. Build shared components first

Before any screen, build the reusable pieces so screens compose, not copy:
- `PhoneFrame` — bezel + status bar for mobile screens (skip for desktop/marketing layouts; render full-width sections instead).
- `Annotation` — the review-note callout (stripped at handoff).
- The product's navigation chrome — e.g. a `TabBar`, `AppHeader` with back button.
- Primitives the guide defined — `Button`, `Card`, `Input`, `Badge`, `Icon` (inline SVG; no external images).

### 5. Build every screen

For each `SCREENS` entry, write `function {Id}Page()`:
- Compose from shared components.
- **Realistic content, never lorem ipsum.** Real-sounding names, plausible numbers, dates, copy. Make the content tell a continuous story across screens (the same user, the same data) so clicking through feels like one session.
- Mark major sections with `{/* ─── Section name ─── */}` comments — the translator harvests these into the spec.
- Build the **real in-screen navigation**: the back button actually sets state, the tab bar highlights the active tab, CTAs move to the right screen.
- Show the states that matter: an empty list looks different from a full one; a form has a filled and an error variant. Either separate `SCREENS` entries (`library-empty`, `library-full`) or toggled variants within one page.
- Add `<Annotation>` notes for intent the reviewer should understand ("Pull-to-refresh here," "This sheet slides up from the FAB").

### 5b. Desktop / responsive (when the product has more than one form factor)

If the product runs on both phone and desktop (or the user asks to see a desktop adaptation), add a **viewport toggle** rather than a second wireframe file. Add a `const [viewport, setViewport] = React.useState('phone')` to `WireframeApp`, a "Phone | Desktop" control in the switcher, and pass `viewport` to each page. Each page renders its `PhoneFrame` layout for `'phone'` and a `DesktopFrame` layout for `'desktop'` — same tokens and components, adapted to the wide canvas (a left `Sidebar` replacing the bottom `TabBar`, content in readable columns, panels side by side). This keeps a single source of truth and lets the user see both form factors of one design system. The worked example (`examples/tempo/wireframes.html`) demonstrates the full pattern (`DesktopFrame` + `Sidebar` + per-page desktop branches). Function names and the `SCREENS` registry stay unchanged, so the handoff still works.

### 6. Wire the switcher harness — a LEFT SIDEBAR (hard rule)

A control driven by `SCREENS` + `useState` that renders the active page. This is the *review harness*, not product navigation — it gets stripped at handoff.

**🔒 It must be a fixed LEFT SIDEBAR, never a top bar** (`position: fixed; left: 0; top: 0; bottom: 0; width: ~224px`, with `margin-left: ~224px` on the content stage). A top bar steals vertical height and crops the screens under review. This applies to the *presentation chrome only* — the product's own in-screen nav (bottom tab bar, etc.) is whatever the design calls for. The starter template already implements the rail; keep it. Make the rail pleasant (grouped by `group`, a viewport toggle if present, keyboard-navigable) since the user lives in it during the checkpoint.

---

## Quality bar — self-review before showing the user

Run this pass and fix what fails. Do not present wireframes that fail completeness or navigation.

**Completeness**
- [ ] Every screen in the brief exists and is in `SCREENS`.
- [ ] Empty / loading / error states exist where the screen can have them.
- [ ] Onboarding / first-run is covered.
- [ ] Every core flow in the brief can be completed by clicking — no dead ends.

**Fidelity to the design guide**
- [ ] `C` and `F` match the guide's tokens exactly.
- [ ] No hardcoded hex values in JSX — everything references a token.
- [ ] Buttons, cards, inputs, and spacing match the guide's component section.

**Navigation & realism**
- [ ] The product's real navigation works (active tab, back button, CTAs route correctly) — independent of the review switcher.
- [ ] Content is realistic and continuous across screens, not placeholder text.
- [ ] Mobile screens sit in a `PhoneFrame`; layouts are responsive at the intended size.

**Convention compliance (so the handoff works)**
- [ ] `SCREENS` is a top-level array ending in `];`, each entry `{ id, label, group }`.
- [ ] Each screen's component is named `{PascalCaseId}Page`.
- [ ] Mock data is in `ALL_CAPS` arrays.
- [ ] `<title>` leads with the product name.
- [ ] Every `<Annotation>` is clearly a review note, never user-facing product copy.

---

## Iterating with the user

After the checkpoint, expect feedback like:
- **"Add a screen for X"** → new `{Id}Page` + `SCREENS` entry, following established patterns.
- **"This flow is confusing"** → restructure the navigation between those screens; re-walk the flow yourself before re-presenting.
- **"This screen's too busy"** → reduce density, lean on whitespace from the guide's spacing scale.
- **"Wrong content here"** → swap in better realistic content.

Back up the file (`design/wireframes.backup.html`) before significant restructuring.

When the user can complete every core flow without confusion and approves, return to the orchestrator for the Stage 2 → Stage 3 checkpoint.
