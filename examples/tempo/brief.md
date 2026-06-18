# Product Design Brief — Tempo

<!-- A worked example for design-guide-kit. This is what a filled-out brief looks like. -->

---

## Mode

**☑ NEW BUILD** — Designing from scratch, no existing product

---

## Product Overview

**Product Name**: Tempo
**One-Liner**: A focus timer that protects one block of deep work at a time.
**Elevator Pitch**: Tempo is a calm, single-purpose focus timer for people who are tired of productivity apps that have become to-do lists, habit trackers, and social feeds. You pick one thing, set a tempo (a focus block), and the app gets out of the way until it's done. Afterward it quietly logs the session so you can see your week without turning focus into a leaderboard.

---

## Target Audience

**Primary User**: Knowledge workers and students who do creative or cognitively demanding work — writers, designers, developers, researchers.
**Secondary User(s)**: Anyone trying to build a deep-work habit who finds Pomodoro apps either too sterile or too gamified.
**User Mindset**: They open Tempo at the *start* of a work block, often slightly anxious or scattered, wanting to commit to one task. They want reassurance and calm, not a dashboard of metrics demanding attention.

---

## Core Problem & Value

**The Problem**: Focus apps add friction and noise. They ask you to plan, tag, categorize, and compete before you've done a minute of actual work. The tool meant to create focus fragments it.
**The Solution**: Reduce the start-a-focus-block flow to one tap. Show only what's relevant in the current moment (running timer, or a calm idle state). Log automatically; review optionally.
**The "Aha" Moment**: Tapping "Begin" and watching everything else on screen fade away — leaving just the tempo, the task, and a calm dial counting down.

---

## Key Screens & Features

1. **Onboarding**: A 3-card first-run that explains the one idea (one block at a time) and asks for the default focus length. No account required.
2. **Timer (Home)**: The core screen. A large circular dial, the current task name, Begin/Pause/End controls. Idle, running, and paused states.
3. **Sessions**: A reverse-chronological log of completed focus blocks grouped by day. Tappable for detail. Empty state for new users.
4. **Stats**: A gentle weekly view — total focus time, a simple bar chart by day, a streak. Deliberately not competitive.
5. **Settings**: Default focus length, break length, sound/haptics, theme, notifications.

---

## Core User Flows

**Flow 1: Start a focus block**
- Step 1: Open app → land on Timer in idle state
- Step 2: Tap the task field, type or pick a task
- Step 3: Adjust length if needed (default pre-filled)
- Step 4: Tap "Begin" → screen simplifies to the running dial
- Step 5: On completion → a calm "done" moment → session auto-logged

**Flow 2: Review the week**
- Step 1: From Timer, tap the Stats tab
- Step 2: See total focus time + bar chart + streak
- Step 3: Tap a day → Sessions filtered to that day

---

## Design Vibe & Inspiration

**The Vibe in Plain Language**: Warm, calm, and quiet — like a well-lit desk at dusk. Focused but not clinical. It should feel like a deep breath, not a stopwatch.

**Design Inspirations**:
- **Things 3**: the restraint — how much it leaves *out*, and the confidence of lots of whitespace.
- **Oak / Calm**: the warmth and softness of the color and motion; nothing jarring.
- **Analog film / paper**: a slight warmth and grain rather than pure flat digital.

**What It Should NOT Look/Feel Like**:
- NOT like: a hyper-gamified habit tracker (streak confetti, badges, leaderboards) because it turns focus into performance.
- NOT like: a cold, blue-gray productivity dashboard because it makes deep work feel like a spreadsheet.

---

## Color Direction

**Color Preferences**: Warm dark theme. A warm near-black base with a single warm accent (terracotta/amber) and a soft sage green as a quiet secondary.
**Dark or Light Mode**: Dark-first (this is often used in dim rooms / late hours). Light mode is a later concern.
**Color Associations**: Warmth, calm, focus, evening, paper.

---

## Technical Context

**Platform**: Mobile (iOS first), phone-sized.
**Framework**: Open — to be decided at handoff (likely Expo / React Native).
**Existing Brand Assets**: None yet — name and palette to be established by the design guide.

---

## Competitive Context

**Direct Competitors**: Forest, Be Focused, Flow, Session, Pomofocus.
**Products I Admire**: Things 3, Oak, Streaks (visually, not its gamification).
**What Competitors Get Wrong**: They keep adding features (tasks → projects → tags → stats → social) until the focus tool needs its own focus. Tempo wins by staying small.

---

## Anything Else

This is the design-guide-kit worked example — keep it tight (5 screens) so it reads as a complete reference without being overwhelming.
