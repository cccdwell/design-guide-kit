# design-guide-kit

This repo is a guided pipeline that takes a product idea → design guide → wireframes → an agent-executable handoff package.

**👉 Read [`AGENTS.md`](AGENTS.md) first, then follow [`system/orchestrator.md`](system/orchestrator.md).** Those files contain your full instructions for guiding the user.

Claude Code users can also install the bundled skills — `/design-guide`, `/wireframe`, `/translate-design` (the pipeline) plus `/icrapux` (UI sizing/spacing/accessibility standards) and `/proext` (session handoff):

```bash
cp -r skills/* ~/.claude/skills/
# optional companion (third-party, separate install):
git clone https://github.com/blader/humanizer.git ~/.claude/skills/humanizer
```

Do not start designing or writing code before reading the orchestrator — it defines the stage-by-stage, checkpoint-gated process this kit exists to run.
