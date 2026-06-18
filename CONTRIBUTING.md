# Contributing to design-guide-kit

Thanks for wanting to make this better. This is a kit of **instructions and templates**, not a runtime app, so contributions mostly mean editing Markdown and one Node script.

## Ground rules

- **Keep it agent-agnostic.** The `system/` instructions must work with any coding agent. Claude-specific conveniences (slash commands, the `Agent` parallel-spawn pattern) belong in `skills/`, not in `system/`.
- **No hardcoded paths.** Nothing should reference a specific machine, user, or private project. Use relative paths and `{placeholders}`.
- **The conventions file is load-bearing.** `system/conventions.md` defines the wireframe file format that both the wireframer (stage 2) and the translator (stage 3) depend on. If you change a convention there — the `SCREENS` registry shape, the token-object names (`C`/`F`/`G`), the `<Annotation>` component — update `tools/translate-to-claude-code.js` and `templates/wireframes.starter.html` to match, or you'll break the handoff.
- **Dogfood your change.** If you touch the pipeline, re-run it against `examples/tempo/` and confirm the handoff package still generates cleanly:
  ```bash
  node tools/translate-to-claude-code.js \
    examples/tempo/wireframes.html \
    examples/tempo/design-guide.html \
    --out /tmp/tempo-package
  ```

## Project layout

| Path | What it is | When to touch it |
|------|------------|------------------|
| `system/*.md` | The agent instruction files | Improving the guidance the agent follows |
| `templates/*` | Blank starting points for users | Changing what a fresh project looks like |
| `tools/translate-to-claude-code.js` | Mechanical wireframe → package extractor | Changing how the handoff is generated |
| `skills/*` | Claude Code skills | Claude-specific UX |
| `examples/tempo/*` | The worked example | Keep it in sync with convention changes |

## Good first contributions

- Support another wireframe framework convention (Svelte, plain HTML) in the translator and conventions doc.
- Add a second worked example in a different domain (marketing site, dashboard, B2B tool).
- Improve a stage's system prompt with a clearer checkpoint or a better question to ask the user.
- Port the skills to another agent harness (e.g., Cursor rules, Cline workflows).

## Submitting

1. Fork, branch, make your change.
2. Re-run the dogfood check above if you touched the pipeline.
3. Open a PR describing what changed and why. Screenshots of before/after artifacts help a lot.
