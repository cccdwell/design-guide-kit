# design-guide-kit

**Turn a product idea into a build plan your AI coding agent can actually execute.**

You describe what you're making. Your agent — Claude Code, Cursor, Cline, whatever you run — takes you through three stages and hands you something real to look at after each one, so you can steer the work before any production code exists. You don't need to be a designer, and you never have to picture what the agent "means." You react to something on screen.

1. **Design guide.** A single interactive HTML page: your colors, type, components, and a few real screen mockups. Settle the look and feel here.
2. **Wireframes.** Every screen as a clickable HTML prototype. This is where you catch "wait, where's the back button" while fixing it still costs a sentence instead of a sprint.
3. **Handoff.** A `claude-code-package/` folder any agent can build from — the design tokens as code, a spec for each screen, and a phased build plan with checkpoints.

Every artifact opens in a browser and travels as a file. No build step, no account.

## What it looks like

| Design guide | Wireframes |
|:---:|:---:|
| [![Design guide](docs/screenshots/design-guide.png)](docs/screenshots/design-guide.png) | [![Wireframes](docs/screenshots/wireframe.png)](docs/screenshots/wireframe.png) |

These come from the worked example in [`examples/tempo/`](examples/tempo/) — a small focus-timer app called Tempo. Every screen flips between a phone and a desktop layout off the same design system:

[![Wireframe, desktop view](docs/screenshots/wireframe-desktop.png)](docs/screenshots/wireframe-desktop.png)

## Why it works this way

Most "idea to code" skips straight to code, and you find out it's wrong only once it's expensive to fix. The colors got picked because they looked okay in the moment. The layout came from whatever the model saw last. By the time there's something to look at, it's already built.

So the kit front-loads the cheap part. You sign off on the design system before a single screen is built. You click through the whole app before any production code is written. The agent that builds it reads a spec instead of guessing. Three quick looks now beat a rebuild later.

One deliberate rule: colors and fonts are tokens you swap per brand, but *how* information is presented stays consistent across the design guide and the wireframes. Change the palette in one place and everything reskins; the structure doesn't move.

---

## Quick start

### 1. Get the kit into your project

Clone or copy this repo somewhere your agent can read it — either alongside your project, or as a `design-guide-kit/` folder inside it.

```bash
git clone https://github.com/cccdwell/design-guide-kit.git
```

### 2. Point your agent at the orchestrator

Open your coding agent in your project and tell it:

```
Read design-guide-kit/AGENTS.md and guide me through it.
```

That's the only command you need to remember. The agent reads the orchestrator instructions and takes it from there — it figures out where you are in the pipeline and what to do next.

### 3. (Claude Code users) Install the skills for slash commands

If you use Claude Code, copy the bundled skills so you get `/design-guide`, `/wireframe`, and `/translate-design`:

```bash
cp -r design-guide-kit/skills/* ~/.claude/skills/
```

This installs the three pipeline skills plus two craft helpers:

| Skill | What it does | Used in |
|-------|--------------|---------|
| `/design-guide` | Stage 1 — research + interactive design guide | Design Guide |
| `/wireframe` | Stage 2 — interactive wireframes of every screen | Wireframes |
| `/translate-design` | Stage 3 — wireframes → handoff package | Handoff |
| `/icrapux` | Enforce industry-standard UI: 8-point grid, tap targets, type scale, color, WCAG 2.2 AA | Design Guide + Wireframes |
| `/proext` | Generate a paste-ready handoff prompt to continue a long run in a fresh session | Any stage boundary |

The pipeline skills are optional sugar — the portable Markdown in `system/` works with any agent.

**Companion skill (not bundled):** [`humanizer`](https://github.com/blader/humanizer) by [@blader](https://github.com/blader) strips AI-writing tells from copy — great for the design guide's prose and the wireframes' UI copy. It's a separate, third-party project, so install it directly:

```bash
git clone https://github.com/blader/humanizer.git ~/.claude/skills/humanizer
```

---

## The pipeline

```
  ┌──────────┐     ┌─────────────────┐     ┌──────────────┐     ┌──────────────────┐
  │  brief   │ ──▶ │  Design Guide   │ ──▶ │  Wireframes  │ ──▶ │  Handoff package │ ──▶ Production
  │ (you +   │     │ design-guide.   │     │ wireframes.  │     │ claude-code-     │     code, built
  │  agent)  │     │ html            │     │ html         │     │ package/         │     by any agent
  └──────────┘     └─────────────────┘     └──────────────┘     └──────────────────┘
   Stage 0           Stage 1                Stage 2               Stage 3
```

| Stage | Agent reads | You get | Checkpoint |
|-------|-------------|---------|------------|
| **0. Brief** | `templates/brief.md` | A filled-out product brief | "Does this capture what I'm building?" |
| **1. Design Guide** | `system/1-design-guide.md` | `design-guide.html` — colors, type, components, screen mockups | "Is this the look and feel?" |
| **2. Wireframes** | `system/2-wireframes.md` + `system/conventions.md` | `wireframes.html` — every screen, interactive | "Does every screen make sense?" |
| **3. Handoff** | `system/3-handoff.md` + `tools/translate-to-claude-code.js` | `claude-code-package/` — tokens, specs, build plan | "Hand this to the build agent" |

**Two modes:** the design-guide stage works for a **new build** (concept only) or a **redesign** (you have a live product the agent can audit first).

---

## What's in the box

```
design-guide-kit/
├── README.md              ← you are here (for humans)
├── AGENTS.md              ← entry point (for agents) — start here
├── CLAUDE.md              ← Claude Code auto-loads this; points to AGENTS.md
├── system/                # The agent instruction files (portable Markdown)
│   ├── orchestrator.md    #   the conductor that guides the user across all 3 stages
│   ├── 1-design-guide.md  #   stage 1 system prompt
│   ├── 2-wireframes.md    #   stage 2 system prompt
│   ├── 3-handoff.md       #   stage 3 system prompt
│   └── conventions.md     #   the wireframe file format both stage 2 & 3 depend on
├── templates/
│   ├── brief.md           #   blank product brief
│   ├── wireframes.starter.html  # minimal, convention-correct wireframe scaffold
│   └── lib/               #   vendored React + ReactDOM + Babel (wireframes render offline)
├── tools/
│   └── translate-to-claude-code.js  # wireframes.html → handoff package (Node, zero deps)
├── skills/                # Claude Code skills (optional)
│   ├── design-guide/      #   /design-guide — stage 1
│   ├── wireframe/         #   /wireframe — stage 2
│   ├── translate-design/  #   /translate-design — stage 3
│   ├── icrapux/           #   /icrapux — UI sizing/spacing/a11y standards (+ references/)
│   └── proext/            #   /proext — session-handoff prompt generator
└── examples/
    └── tempo/             # a complete worked example (a focus-timer app)
        ├── brief.md
        ├── design-guide.html
        ├── wireframes.html
        ├── lib/           #   vendored libs, so the example renders offline
        └── claude-code-package/
```

See [`examples/tempo/`](examples/tempo/) for what a finished run looks like end to end.

---

## Working folder layout (per project)

When you run the kit on your own product, the agent creates this next to your code:

```
your-project/
└── design/
    ├── brief.md
    ├── design-guide.html
    ├── wireframes.html
    ├── lib/              # vendored React/ReactDOM/Babel so wireframes.html renders offline
    ├── audit/            # redesign mode only — what the agent found in your existing app
    ├── research/         # competitors, inspiration, trends, color psychology
    └── claude-code-package/   # the handoff — point your build agent here
```

---

## Requirements

- **An AI coding agent** that can read files and write files (Claude Code, Cursor, Cline, etc.).
- **Node.js** (any recent version) — only for the stage-3 translator script. No npm install; it has zero dependencies.
- **A browser** to open the HTML artifacts. The **design guide** is plain HTML and opens anywhere. The **wireframes** render with React (vendored locally in a `lib/` folder, so **no internet needed**) — open `wireframes.html` by **double-clicking it into a web browser**, keeping the sibling `lib/` folder next to it. Opening it in a code editor or a non-executing preview shows only an empty shell (its body is generated by JavaScript); a "Loading wireframes…" fallback shows until React renders.

Web search / browsing during the research phase makes stage 1 much better, but isn't strictly required.

---

## License

MIT — see [LICENSE](LICENSE). Use it, fork it, ship with it.

## Contributing

Issues and PRs welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
