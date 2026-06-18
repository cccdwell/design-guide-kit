# Stage 3 — The Handoff Package

> Part of design-guide-kit. The orchestrator (`system/orchestrator.md`) invokes this after the wireframes are approved. When you finish, the kit is done — you hand the package to a build agent (possibly yourself, in a fresh session).

You are turning the approved `wireframes.html` into a `claude-code-package/` that a coding agent can build production code from with no guesswork. The package is the contract between design and build: exact tokens as code, a detailed spec per screen, realistic seed data, and a phased build plan with checkpoints.

This stage is a **mechanical extraction** (a script) followed by **semantic enrichment** (making each spec reflect the screen's real content and interactions) and **build-plan authoring** (locking the stack and the phase order).

---

## Prerequisites

- `design/wireframes.html` exists and the user has confirmed it's final. **The handoff freezes the wireframes** — if they're still changing, pause and finish Stage 2.
- It follows `system/conventions.md` (a `SCREENS` registry, `C`/`F` token objects, `{Id}Page` components). If the registry is missing, add one with the user's approval before translating — don't fall back to manual guessing; fix the source.
- Back up any existing `design/claude-code-package/` to `claude-code-package.backup-{timestamp}/` before regenerating.

---

## Step 1 — Mechanical extraction (the script)

Run the translator. It reads the wireframes (and design guide, for design rules) and writes the package scaffold — `tokens.ts`, `data.ts`, a stub `specs/{id}.md` per screen, and a scaffolding `CLAUDE.md`.

```bash
node design-guide-kit/tools/translate-to-claude-code.js \
  design/wireframes.html \
  design/design-guide.html \
  --out design/claude-code-package
```

(Adjust the path to the script for where the kit lives relative to the project.) The script is Node-only, zero dependencies. Expect **thin** spec stubs after this step — Steps 2–3 make them real.

---

## Step 2 — Enrich each per-screen spec

The script gives each screen a stub. Replace it with a spec a build agent can implement directly, by reading the actual `{Id}Page()` component in the wireframe.

**If your agent supports subagents:** spawn one **write-capable** subagent per screen, in parallel (a single message with multiple calls) — they're independent. Use a general-purpose subagent that can write files; a read-only research agent (e.g. Claude Code's `Explore`) can't write the spec, so have it *return* the spec text for you to write instead. If your agent exposes a thoroughness/effort setting, tune it to complexity (deep for dense multi-section screens, light for simple text screens). **Otherwise:** do them one at a time.

Each `specs/{id}.md` should cover:

1. **Purpose** — what the screen does, why it exists, the user action it drives.
2. **Layout** — section by section. For each: the **verbatim copy** from the wireframe (never paraphrase user-facing text), the components/classes used, the token references by name (`C.primary`, `F.heading`), spacing/padding, and icon intent.
3. **State** — client state (which tab is active, form values) and any server state.
4. **Data** — what to read from `data.ts`; the TS shape.
5. **Interactions** — a trigger → behavior table: taps, navigation targets, hovers, transitions, and `prefers-reduced-motion` handling.
6. **States & edge cases** — empty, loading, error, permission.
7. **Accessibility** — semantic headings, ARIA for custom widgets, keyboard support, contrast.
8. **Build notes** — what to strip (every `<Annotation>`, the review switcher), what to convert (inline `onClick` → real routing), and which shared components to reuse.

**Rules:** exact copy from the wireframe, never invent tokens that aren't in `tokens.ts`, never carry `<Annotation>` content into a spec, and cross-reference shared components instead of describing them five times.

---

## Step 3 — Author the build plan in `CLAUDE.md`

The scaffolded `CLAUDE.md` has the auto-extracted token tables, screen index, and the load-bearing **"⚠️ WIREFRAME ARTIFACTS — DO NOT SHIP"** rule. Enrich it. First ask the user the stack questions:

1. **Framework** (Next.js App Router / Astro / Remix / SvelteKit / Expo / React Native / other)
2. **Hosting** (Cloudflare / Vercel / Netlify / other)
3. **Styling** (Tailwind / CSS Modules / styled-components / vanilla)
4. **Animation** (GSAP + ScrollTrigger / Framer Motion / CSS-only / none)
5. **Backend/data** (none / REST / the user's existing API / a BaaS)
6. **Analytics** and any **agent skills available** worth flagging

Then add these sections near the top of `CLAUDE.md`:

- **🛠 Production Stack (LOCKED)** — a table of the answers above + key implementation notes.
- **Typography & Design Principles** — distilled from the design guide so the build agent has the rules, not just the tokens.
- **Signature components / CSS classes** — the reused classes from the wireframe `<style>`, each with a one-line purpose, so the build agent reuses them instead of reinventing.
- **Page routing** — the framework-specific file layout for the detected screens.
- **Build checkpoints** — a phased plan where **order is load-bearing** (scaffold → tokens + base CSS → shared components → screens → responsive → SEO → deploy). Each phase gets deterministic pass criteria a validator can run (`tsc` passes, `build` exits 0, a Playwright route assertion, a Lighthouse threshold). A build agent should not advance a phase until its criteria pass.
- **How to build a screen** — the loop: read `specs/{id}.md`, import tokens/data, build section by section, skip artifacts, test all states.

---

## Step 4 — Verify & report

Check for thin specs:

```bash
wc -l design/claude-code-package/CLAUDE.md \
      design/claude-code-package/specs/*.md \
      design/claude-code-package/tokens.ts \
      design/claude-code-package/data.ts
```

Flag any spec under ~80 lines — either the screen is legitimately simple, or the enrichment under-delivered and should be redone with more depth.

Then tell the user exactly how to start building:

> Your handoff package is in `design/claude-code-package/`. To build, open a fresh agent session there and say:
> *"Read CLAUDE.md, then build the `{first-screen}` screen using `specs/{first-screen}.md`."*

---

## Guardrails

- **Never translate an unfinished wireframe.** Confirm "final" first.
- **Always back up** an existing package before overwriting.
- **Never invent tokens** that don't exist in the wireframe, and **never carry `<Annotation>` content** into any spec or `CLAUDE.md`.
- **Respect scale.** A 6-screen app is one pass; a 30-screen app should enrich specs in batches, not all at once.
- **The package is self-contained.** A build agent should need nothing but the package (plus the wireframe/guide it references) to build the app.
