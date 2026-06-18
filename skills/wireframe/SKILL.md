---
name: wireframe
version: 1.0.0
description: |
  Stage 2 of design-guide-kit. Turn an approved design guide into an interactive wireframe
  of every screen (design/wireframes.html) — a single clickable HTML prototype that reuses
  the guide's exact tokens and follows the kit's wireframe conventions so the handoff stage
  can parse it. Use when the user has a design guide and wants to wireframe the screens, or
  says /wireframe.
allowed-tools:
  - Read
  - Write
  - Edit
  - Glob
  - Grep
  - Bash
  - AskUserQuestion
---

# /wireframe — Stage 2

This skill runs Stage 2 of design-guide-kit. The canonical instructions live in the kit's `system/` folder — this skill is a thin launcher.

## Steps

1. **Locate the kit** (`design-guide-kit/`) — current project first, then a sibling folder; ask if not found.
2. **Read the instructions.** Read BOTH `design-guide-kit/system/2-wireframes.md` AND `design-guide-kit/system/conventions.md` in full. The conventions are non-negotiable — the handoff (`/translate-design`) parses the file with simple pattern matching.
3. **Read the inputs.** Read `design/brief.md` (screen list, flows) and `design/design-guide.html` (tokens, fonts, components to transcribe verbatim).
4. **Build from the starter.** Copy `design-guide-kit/templates/wireframes.starter.html` → `design/wireframes.html` **and** `design-guide-kit/templates/lib/` → `design/lib/` (vendored React/ReactDOM/Babel so it renders offline). Build out from the starter — never start blank. Keep its classic-JSX-runtime preset (`Babel.registerPreset('react-classic', …)`) or the page renders blank.
5. **Execute Stage 2.** Transcribe `C`/`F` from the guide, enumerate `SCREENS`, build shared components then every screen with realistic content and real navigation, wire the review switcher, and run the Stage 2 self-review checklist before presenting.
6. **Stop at the checkpoint.** Have the user click through every core flow. Iterate. Do not run the handoff — that's `/translate-design`.

## Guardrails

- Reuse the design guide's tokens exactly; **no hardcoded hex in JSX.**
- Name each screen component `{PascalCaseId}Page`, register every screen in `SCREENS`, keep mock data in `ALL_CAPS` arrays.
- `<Annotation>` is for review notes only — never product copy.
