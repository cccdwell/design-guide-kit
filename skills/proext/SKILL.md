---
name: proext
description: |
  Generate a copy-paste "context handoff" prompt to continue the CURRENT
  conversation in a fresh session. Use when the user types /proext, or asks
  for "a prompt with context I can paste into a new session", wants to hand
  off / continue work elsewhere, or is about to hit a context limit.
allowed-tools:
  - Read
  - Bash
  - Grep
---

# /proext — Session Continuation Handoff

Produce ONE self-contained prompt the user can copy and paste into a brand-new
session (which has zero memory of this conversation) so work continues without
losing context.

If the user passed text after `/proext`, treat it as the **focus for the next
session** (the thing they want to tackle next) and emphasize it in Next Steps.

## How to build it

1. **Reconstruct from THIS conversation only.** Pull real facts from what we
   actually did — files touched, decisions made, commands run, things verified,
   things still broken. Do not invent state, file paths, or progress. If
   something is uncertain, say so rather than guessing.

2. **Capture the live environment** when it adds value (cheap checks only):
   - `pwd`, current git branch, and `git status --short` if in a repo
   - The run/test/build commands actually used this session
   Skip anything you can't determine quickly — don't block on it.

3. **Write the handoff addressed to the next session's assistant** ("You are
   continuing work on…"), so it's a ready-to-use prompt, not a report to the
   user.

## Output format

Emit the handoff inside a single fenced code block (```) so it's one-click
copyable. Use this structure, dropping any section that genuinely has nothing
to put in it:

```
You are continuing a prior session. Here is the full context to resume.

## Objective
<one or two sentences: the overall goal we're working toward>

## Environment
- Working dir: <absolute path>
- Repo / branch: <repo name @ branch, or "not a git repo">
- Run / test / build: <exact commands used this session>
- Stack / key tech: <only if relevant>

## Done this session (✓ verified / ~ unverified)
- ✓ <thing completed and confirmed working>
- ~ <thing changed but not yet verified>

## Where we left off
<current state — what's working, what's mid-flight, the exact point we stopped>

## Next steps
1. <concrete, ordered next action — lead with the user's /proext focus if given>
2. <…>

## Key files
- <absolute/path/to/file> — <why it matters / what's in it>

## Decisions & constraints
- <decision made and the reason, so it isn't re-litigated>
- <hard constraint / requirement to respect>

## Gotchas
- <pitfall, geoblock, flaky test, non-obvious wiring discovered this session>

## Open questions / blockers
- <anything unresolved or awaiting a user decision>
```

## Rules

- Be thorough but tight — every line must earn its place. A fresh session should
  be able to resume from this alone.
- Prefer absolute paths (clickable, unambiguous in a new session).
- Distinguish verified from unverified work honestly (✓ vs ~). Don't claim a
  fix works if it wasn't run.
- Don't dump large code blocks; reference files and line ranges instead.
- After the code block, add one short line outside it: "Copy the block above
  into a new session." Nothing else.
