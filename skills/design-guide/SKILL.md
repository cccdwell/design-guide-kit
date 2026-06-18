---
name: design-guide
version: 1.0.0
description: |
  Stage 1 of design-guide-kit. Guide the user from a product brief to an interactive
  visual design guide (design/design-guide.html) — research competitors, inspiration,
  trends, and color psychology, then generate the guide and self-review it three times.
  Works for a new build or a redesign (audit-first). Use when the user wants to start a
  design guide, kick off design-guide-kit, or says /design-guide.
allowed-tools:
  - Read
  - Write
  - Edit
  - Glob
  - Grep
  - Bash
  - WebSearch
  - WebFetch
  - AskUserQuestion
---

# /design-guide — Stage 1

This skill runs Stage 1 of design-guide-kit. The canonical instructions live in the kit's `system/` folder — this skill is a thin launcher so the system files stay the single source of truth.

## Steps

1. **Locate the kit.** Find `design-guide-kit/` — check the current project first (`design-guide-kit/system/1-design-guide.md`), then a sibling folder. If you can't find it, ask the user for the path.
2. **Read the instructions.** Read `design-guide-kit/system/1-design-guide.md` in full. If a `design/brief.md` exists, read it too; if not, follow the orchestrator's Stage 0 to create one conversationally (`design-guide-kit/system/orchestrator.md`).
3. **Execute it.** Follow `1-design-guide.md` exactly: (Phase 0 audit if redesign) → Phase 1 research → Phase 2 generate `design/design-guide.html` → Phase 2.5 self-review three times before showing the user.
4. **Stop at the checkpoint.** Present the guide, walk the user to the screen mockups, and iterate on their feedback. Do not start wireframes — that's `/wireframe`.

## Guardrails

- Write all outputs under `design/` (`design/audit/`, `design/research/`, `design/design-guide.html`).
- The self-review loops are mandatory — never present a first draft.
- The tokens and fonts you finalize here are the locked source of truth for `/wireframe`.
