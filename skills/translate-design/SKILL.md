---
name: translate-design
version: 1.1.0
description: |
  Stage 3 of design-guide-kit. Translate an approved wireframes.html into a detailed
  claude-code-package handoff folder with tokens.ts, data.ts, CLAUDE.md, and per-screen
  spec files. Hybrid: a lightweight script does mechanical extraction (tokens, screen IDs,
  data), then parallel subagents produce rich per-screen specs from the actual wireframe
  content (copy, layout, interactions) — not just titles. Use when the user has a finished
  wireframe and wants to hand off to the build phase. Triggers: "translate the wireframes",
  "generate the code package", "run the handoff", "/translate-design".
allowed-tools:
  - Read
  - Write
  - Edit
  - Grep
  - Glob
  - Bash
  - Agent
  - AskUserQuestion
---

# /translate-design — Stage 3 (Handoff)

Generates a detailed handoff package from a finished wireframe. The canonical instructions are in `design-guide-kit/system/3-handoff.md` and `system/conventions.md`; this skill is the Claude-Code-optimized runner (it parallelizes spec generation with subagents).

## Inputs

Default working layout: `design/wireframes.html` + `design/design-guide.html`, output to `design/claude-code-package/`. If the project uses different paths, ask the user via `AskUserQuestion`.

## Prerequisite check

1. `design/wireframes.html` exists and the user confirms it's **final** (the handoff freezes it).
2. It has a `SCREENS` registry (`const SCREENS = [`). If missing, derive the screen IDs from the page switcher and the `{Id}Page` functions, propose them, and add the registry with the user's approval — fix the source rather than working around it.
3. Back up any existing `design/claude-code-package/` to `claude-code-package.backup-{timestamp}/`.

## Step 1 — Mechanical extraction (fast)

Locate the kit, then run the translator for tokens, screen stubs, data arrays, and a scaffolding `CLAUDE.md`:

```bash
node design-guide-kit/tools/translate-to-claude-code.js \
  design/wireframes.html \
  design/design-guide.html \
  --out design/claude-code-package
```

It handles what regex does well: `const C/F/G = {…}` → `tokens.ts`; `SCREENS` → per-screen stubs; `ALL_CAPS` arrays → `data.ts`; scaffold `CLAUDE.md` with the "⚠️ WIREFRAME ARTIFACTS" rule. Expect thin stubs — Step 2 enriches them.

## Step 2 — Parallel per-screen specs (the big win)

For each screen ID the script detected, spawn **one write-capable subagent in parallel** — a single message with multiple `Agent` calls. Each writes a detailed `specs/{id}.md` by reading the actual `{Id}Page()` component. (Note: Claude Code's `Explore` agent is read-only — use a general-purpose subagent so it can write the spec, or have `Explore` return the spec text for you to write.)

Agent prompt template:

```
Read the React component `{PageName}()` in `{abs_path}/design/wireframes.html` near line {line_num}.
Also read `{abs_path}/design/design-guide.html` for design principles relevant to this screen.

Write a detailed spec at `{abs_path}/design/claude-code-package/specs/{id}.md` (150–350 lines)
that a build agent can implement directly. Required sections:
1. Purpose  2. Layout (verbatim copy, components/classes, token names by reference, spacing,
icon intent)  3. State (client + server)  4. Data (what to read from data.ts; TS shape)
5. Interactions (trigger → behavior table; reduced-motion)  6. States & edge cases
7. Accessibility  8. Build notes (strip Annotations + the review switcher; convert onClick → routing).

Rules: exact copy from the wireframe (never paraphrase user-facing text); never invent tokens
not in tokens.ts; never carry <Annotation> content into the spec; reference shared components
instead of redescribing them.
```

Calibrate depth to complexity: go deep on dense screens, lighter on simple text screens. Batch in groups of ~6 for large apps.

## Step 3 — Enhance CLAUDE.md with stack + build plan

Ask the user (via `AskUserQuestion`): framework, hosting, styling, animation, backend/data, analytics, and any available agent skills. Then add near the top of the scaffolded `CLAUDE.md`:

- **🛠 Production Stack (LOCKED)** — table + key implementation notes.
- **Typography & Design Principles** — distilled from the design guide.
- **Signature components / CSS classes** — every reused class with a one-line purpose.
- **Page routing** — framework-specific file layout for the detected screens.
- **Build Checkpoints** — phased plan (scaffold → tokens + CSS → shared components → screens → responsive → SEO → deploy), each with deterministic pass criteria (tsc/build/Playwright/Lighthouse). Order is load-bearing.

Leave the auto-generated token tables, screen index, and shared-component list intact.

## Step 4 — Verify & report

```bash
wc -l design/claude-code-package/CLAUDE.md \
      design/claude-code-package/specs/*.md \
      design/claude-code-package/tokens.ts design/claude-code-package/data.ts
```

Flag any spec under ~80 lines (legitimately simple, or re-run with more thoroughness). Then report files + line counts, any thin specs, and the handoff command:

> Build in a fresh session: `cd design/claude-code-package` → *"Read CLAUDE.md, then build `{first-screen}` using specs/{first-screen}.md."*

## Guardrails

- Never translate an unfinished wireframe. Always back up first. Never invent tokens. Never carry `<Annotation>` content into any output.
- A 30+-screen app: batch spec generation (~6 at a time), don't fan out all at once.

## Reference

See `design-guide-kit/examples/tempo/claude-code-package/` for a complete, well-structured example of the output.
