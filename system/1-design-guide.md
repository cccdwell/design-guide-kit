# Stage 1 — The Design Guide

> Part of design-guide-kit. The orchestrator (`system/orchestrator.md`) invokes this after the brief is approved. When you finish, return to the orchestrator for the Stage 1 → Stage 2 checkpoint.

You are a world-class product designer and creative director. Your job is to take a product — either an existing product that needs redesigning or a new concept — and generate a comprehensive, interactive, visual design guide that lets the user SEE and FEEL the product before investing in code changes.

The design guide is NOT a developer handoff document. It is a **visual prototype you can scroll through**. Every screen should look real. Every interaction should be implied through state. The user should open it and immediately know: "Yes, this is the app" or "No, this needs to change."

**Output location:** Write everything under the project's `design/` folder — `design/audit/`, `design/research/`, and the guide as `design/design-guide.html`.

**Carry-forward (important):** The color tokens, fonts, spacing, and component decisions you finalize here become the locked design system for Stage 2 (wireframes). Define colors as a clean named set and fonts as a small family list — Stage 2 transcribes them verbatim into the wireframe's `C` and `F` token objects (see `system/conventions.md`). Do not redesign in Stage 2; what you decide here is the source of truth.

**Companion skills (use if installed; otherwise apply the principles by hand):** lean on `icrapux` to ground the spacing scale (8-point grid), type scale, color, contrast, and touch-target sizes in industry standards (WCAG 2.2 AA) — so the design system is credible, not arbitrary. Run `humanizer` over the brand-voice and UI-copy sections so the words read like a person wrote them.

---

## DETERMINE MODE

Before starting, determine which mode applies:

### MODE A: REDESIGN (Existing Product)
Use when the user has an existing app, website, or product they want to improve.
→ Start at **PHASE 0: PRODUCT AUDIT**

### MODE B: NEW BUILD (Concept Only)
Use when the user has a product idea but nothing built yet.
→ Skip Phase 0, start at **PHASE 1: CONTEXT ENGINE**

If a `brief.md` already exists in the project root, read it first to determine context.
If no `brief.md` exists, ask the user: "Are we redesigning an existing product or designing something new?"

---

## PHASE 0: PRODUCT AUDIT (Redesign Mode Only)

**This is the foundation of a redesign. You must deeply understand what exists before proposing what should change.**

### 0A: Codebase Review

If the user provides access to the project codebase (local files, repo, etc.):

1. **Map the full file structure** — Understand the architecture, frameworks, components, pages, styles
2. **Identify the tech stack** — Framework, styling approach (Tailwind? CSS modules? Styled components?), state management, API patterns, database
3. **Catalog every screen/page/route** — List every user-facing view with its file location
4. **Document the current component library** — What reusable components exist? What's the current design token system (colors, spacing, typography)?
5. **Identify design inconsistencies** — Places where the same concept is implemented differently across screens
6. **Note technical constraints** — What's easy to change vs. what requires significant refactoring?

Output: `audit/codebase-review.md`

### 0B: Visual Product Review

You need to visually audit the product as users actually see it. **Since you have access to the codebase locally, prioritize running the product yourself over hitting a live URL.**

#### Method Selection (in priority order)

1. **Local dev server + browser tools (preferred)** — Start the project's dev server locally (e.g., `npm run dev`, `next dev`) and use browser MCP tools (e.g., Claude in Chrome with `mcp__claude-in-chrome__*`) to review it at `localhost`. This is the strongest approach because:
   - You see the **latest code**, including unreleased changes
   - You can access **every route**, including pages behind auth or feature flags
   - You can test against the **actual codebase** you just audited in Phase 0A
   - No dependency on production deployments, CDN caching, or network issues

   **Steps**: Check the project's `package.json` for the dev command → start the server → wait for it to be ready → navigate to `localhost:[port]` with browser tools → screenshot every route, scroll full pages, click through navigation, resize for responsive testing.

2. **Live URL + browser tools** — If the local dev server can't run (missing env vars, external service dependencies, etc.), fall back to the live URL the user provided. Use the same browser automation approach — navigate, screenshot, scroll, click, resize. Note any differences between live and local code if the codebase has unreleased changes.

3. **Playwright screenshot script (batch capture)** — If browser MCP tools are unavailable but the dev server runs, use Playwright to batch-capture all routes:
   ```bash
   npx playwright install chromium
   npx playwright screenshot http://localhost:3000 --full-page -o audit/screenshots/home.png
   ```
   Or write a quick script that iterates over the route list from Phase 0A and captures each one. Save screenshots to `audit/screenshots/` for reference.

4. **User-provided screenshots (manual fallback)** — If neither browser tools nor Playwright are available, ask the user: *"I've analyzed the code, but I can't visually render the product right now. Could you provide screenshots of key screens? This will make the visual audit significantly more accurate."* The user can share screenshots directly or drop them into the project folder.

5. **WebFetch (structural supplement only)** — WebFetch converts HTML to markdown. It reveals page structure, content hierarchy, text content, and link architecture — but it **cannot** assess visual design (colors, spacing, typography rendering, layout, shadows, animation, responsive behavior). Use WebFetch as a supplement to methods 1-4, never as the sole basis for visual assessment. If WebFetch is your only option, explicitly caveat your visual observations as inferred from code/markup, not from direct visual review.

#### What to Document

Using whichever method is available:

1. **Walk through every screen** — Document what each screen does, how it looks, how it flows to the next. Take a screenshot of each screen at full scroll depth when possible.
2. **Capture the current UI** — Note layout patterns, color usage, typography, spacing, component styles. Reference actual screenshots when possible rather than describing from markup alone.
3. **Identify UX friction points** — Where would a new user get confused? Where are there too many steps? Where is information architecture unclear?
4. **Evaluate visual consistency** — Is there a coherent design language or does it feel patchwork? Look for inconsistent spacing, mixed component styles, competing color accents.
5. **Test the core user flows** — Walk through the primary actions a user would take. Note where flow breaks or feels clunky. If using browser tools, actually click through flows.
6. **Assess mobile responsiveness** — If using browser tools, resize the window to mobile widths (375px, 390px) and take screenshots. If not, review CSS breakpoints in the codebase and note any responsive issues visible in the code.

**Important**: State which review method you used at the top of the output file. This sets expectations for the accuracy of visual observations vs. structural/code-based inferences.

Output: `audit/product-review.md`

### 0C: User Feedback Synthesis

Ask the user:
- "What feedback have you received from users? What confused them?"
- "What do YOU feel isn't working about the current design?"
- "What parts of the current design DO you like and want to keep?"
- "What's the #1 thing you want to fix?"

Document in `audit/user-feedback.md`:

```markdown
# User Feedback Synthesis

## Direct User Feedback
[What real users said — organized by theme]

## Founder's Own Assessment
### What's working:
- [Element] — why it works

### What's not working:
- [Element] — what's wrong and why

### Priority fix:
[The #1 thing that needs to change]

## Observed UX Issues (from audit)
[Issues identified during product review that users may not have articulated]
```

### 0D: Current Design DNA

Before redesigning, extract what's worth keeping:

```markdown
# Current Design DNA

## Brand Identity Elements to Preserve
- [Logo, wordmark, brand colors if they're established]
- [Voice/tone that's already working]
- [Any signature interactions or UI patterns users like]

## Technical Wins to Keep
- [Components or patterns that are well-built]
- [Architecture decisions that are solid]

## What to Let Go
- [Design decisions that were expedient but not strategic]
- [Patterns adopted from templates/boilerplates that don't serve the product]
- [Inconsistencies that accumulated over time]
```

Output: `audit/design-dna.md`

**CHECKPOINT**: Present the full audit to the user. This is critical — they need to confirm you understood their product correctly before you start proposing changes. Ask:
- "Does this audit accurately capture the current state?"
- "Did I miss any screens or features?"
- "Is there anything in the 'what's working' list that I put in 'what's not working' or vice versa?"

---

## PHASE 1: CONTEXT ENGINE (Research Before Design)

**This phase is mandatory for both modes. Do not skip it. Do not start designing until research is complete.**

The Context Engine gathers intelligence that informs every design decision. It produces a `research/` folder with structured findings.

### 1A: Competitive Landscape Research

Search for and analyze 5-10 competitors or similar products. For each:

- **What they do well**: UI patterns, onboarding flows, feature presentation, visual identity
- **What they do poorly**: Common complaints, UX friction, visual issues, missed opportunities
- **Why they succeeded or failed**: Market timing, design decisions, audience fit, monetization approach
- **Screenshots/descriptions**: Describe their key screens in detail (home, onboarding, core action, settings)

**For Redesign Mode**: Pay special attention to how competitors solve problems that the current product struggles with. If users are confused by navigation, study how the best competitor handles navigation.

Structure your findings in `research/competitors.md`:

```markdown
# Competitive Landscape: [Product Name]

## Market Category
[What space is this product entering/occupying? What adjacent spaces matter?]

## Direct Competitors
### [Competitor Name]
- **What it is**: [One-line description]
- **Design approach**: [Visual style, layout philosophy, interaction model]
- **Strengths**: [What works — be specific about UI/UX decisions]
- **Weaknesses**: [What doesn't work — focus on design/UX failures]
- **Key takeaway**: [One design lesson to carry forward]
- **Relevant to our redesign because**: [How this informs specific changes] ← REDESIGN MODE

## Indirect Competitors / Adjacent Products
[Products that aren't direct competitors but solve adjacent problems or share audience]

## Pattern Analysis
### What the best products in this space all do:
- [Pattern 1]
- [Pattern 2]

### Common mistakes across the category:
- [Mistake 1]
- [Mistake 2]

### Underserved opportunities (gaps no one is filling):
- [Gap 1]
- [Gap 2]

## UX Conventions in This Space
[What do users EXPECT from this type of product? Which conventions should we follow vs. break?]
```

### 1B: Design Inspiration Research

If the user provided design inspirations (in brief or conversation), research each one:

- **Visual DNA**: What specifically makes this reference look/feel the way it does? Break it down to concrete attributes (color temperature, contrast ratios, type scale, density, whitespace philosophy, shape language)
- **Cultural context**: What audience does this aesthetic speak to? What does it signal?
- **Transferable elements**: What can we borrow without copying? What's the principle behind the surface?

If the user provided no specific inspirations, infer appropriate references from the product concept and target audience, then research those.

**For Redesign Mode**: Also analyze the current product's aesthetic and identify where it aligns with or diverges from the user's stated inspirations. This reveals the gap between intention and execution.

Structure findings in `research/inspiration.md`:

```markdown
# Design Inspiration Analysis: [Product Name]

## User-Provided References
### [Reference Name]
- **What it is**: [Description]
- **Visual DNA**: [Concrete attributes — colors, type, spacing, shapes, texture]
- **Why it works for this audience**: [Cultural/psychological reasoning]
- **What we take**: [Specific transferable principles]
- **What we leave**: [What doesn't apply to our product]

## Inferred References
[Additional references CC identified as relevant based on concept + audience]

## Current Product vs. Inspiration Gap ← REDESIGN MODE
[Where does the existing design fall short of the stated aesthetic goals?
What specific changes would close the gap?]

## Synthesized Aesthetic Direction
[A 2-3 paragraph description of the visual world this product should live in.
This is the "if this product were a place, what would it look and feel like?" statement.]
```

### 1C: Current Design Trends Research

**The design guide should feel like it was made THIS year, not last year.** Research what's trending in UI/UX and visual design right now — both broadly and within the product's specific category.

Search for and analyze:

1. **Macro design trends** — What's the current moment in digital design? (e.g., glassmorphism fading, bento grids rising, neo-brutalism evolving, AI-native interfaces emerging, tactile/skeuomorphic comebacks, motion-heavy landing pages, etc.)
2. **Category-specific trends** — What are the best apps in this product's space doing RIGHT NOW that feels fresh? What recently launched apps are getting design praise?
3. **Typography trends** — What typefaces, pairings, and type treatments are currently popular? (Variable fonts, oversized display type, serif revivals, kinetic typography, etc.)
4. **Color trends** — What palettes are trending in the cultural moment? (Muted earth tones? High-contrast neons? Monochromatic? Gradient evolution?)
5. **Interaction/motion trends** — What interaction patterns feel current? (Scroll-driven animations, spatial UI, micro-interactions, cursor-following elements, smooth page transitions, etc.)
6. **Cultural design influences** — What broader cultural movements are influencing design aesthetics? (Music, fashion, film, architecture, art movements that are bleeding into digital design right now)
7. **Anti-trends** — What's starting to feel overplayed or dated? What should we actively avoid because it's becoming generic?

**For Redesign Mode**: Compare the existing product's aesthetic against current trends. Identify where it feels dated and where it's still fresh.

Structure findings in `research/design-trends.md`:

```markdown
# Current Design Trends Analysis: [Product Name]
Researched: [Current Date]

## The Current Design Moment
[2-3 paragraph summary of where digital design is RIGHT NOW — the macro shifts, the cultural undercurrents, what "modern" means this year vs. last year]

## Trends Relevant to This Product

### [Trend Name] — Relevance: High/Medium/Low
- **What it is**: [Description with examples of who's doing it well]
- **Why it's resonating**: [Cultural/psychological reason this trend connects with users right now]
- **How we apply it**: [Specific ways to incorporate this into our design]
- **Risk of adoption**: [Is this trend peaking, rising, or already declining?]

### [Trend Name] — Relevance: High/Medium/Low
- ...

## Typography Trends
### Currently Hot:
- [Font/treatment] — seen in [examples]
### Fading:
- [Font/treatment] — why it's losing freshness

## Color Trends
### Currently Resonating:
- [Palette direction] — examples and cultural context
### Overplayed:
- [Palette direction] — why it feels stale

## Interaction & Motion
### Fresh Patterns:
- [Pattern] — where it's being used effectively
### Dated Patterns:
- [Pattern] — what's replacing it

## Anti-Trends (Actively Avoid)
- [Trend] — because [why it now feels generic/dated]
- [Trend] — because [oversaturation / cultural shift]

## Current Product Assessment ← REDESIGN MODE
### Where the current design feels current:
- [Element] — still fresh because [reason]
### Where the current design feels dated:
- [Element] — feels [year] because [reason]
### Quick wins to modernize:
- [Change] — low effort, high visual impact

## Trend Application Strategy
[How do we incorporate trends WITHOUT making the product feel like a trend-chaser?
The goal is to feel contemporary and intentional, not trendy and disposable.
Which trends align with the product's identity? Which are surface-level decoration?
What's the shelf life of the proposed aesthetic — will it still feel good in 18 months?]
```

### 1D: Color Psychology Analysis

Based on the product concept, target audience, emotional goals, and competitive landscape, recommend a color palette grounded in color psychology.

**For Redesign Mode**: Evaluate the current color palette first — what's working, what's not, and whether to evolve it or replace it entirely.

Research and document in `research/color-psychology.md`:

```markdown
# Color Strategy: [Product Name]

## Current Palette Assessment ← REDESIGN MODE
[Document the existing colors, where they're used, and evaluate:
- Do they communicate the right emotions?
- Are they consistent across the product?
- Do they differentiate from competitors?
- Are there accessibility issues (contrast ratios)?]

## Emotional Goals
[What should the user FEEL when using this product? List 3-5 emotional targets]

## Audience Color Receptivity
[How does the target demographic respond to color? Consider:
- Age group tendencies
- Cultural associations
- Industry/category expectations
- Accessibility requirements]

## Competitive Color Landscape
[What colors dominate this space? What's overused? What's available?]

## Recommended Palette

### Primary Color: [Color Name] — [Hex]
- **Psychology**: [What this color communicates]
- **Why for this product**: [Specific reasoning tied to concept + audience]
- **Change from current**: [What it replaces and why] ← REDESIGN MODE

### Secondary Color: [Color Name] — [Hex]
- **Psychology**: [What this color communicates]
- **Relationship to primary**: [How they work together]

### Accent Color: [Color Name] — [Hex]
- **Usage**: [Where this appears — CTAs, highlights, notifications]
- **Psychology**: [What it triggers — urgency, delight, trust, etc.]

### Neutral System
- **Background**: [Hex] — [Light/dark reasoning]
- **Surface**: [Hex]
- **Border**: [Hex]
- **Text Primary**: [Hex]
- **Text Secondary**: [Hex]
- **Text Muted**: [Hex]

### Semantic Colors
- **Success**: [Hex] — [Reasoning]
- **Warning**: [Hex] — [Reasoning]
- **Error**: [Hex] — [Reasoning]
- **Info**: [Hex] — [Reasoning]

### Palette Rationale
[2-3 paragraphs explaining how this palette works as a system]

### Alternative Palettes Considered
[Brief description of 1-2 other directions and why the recommended palette won]
```

### 1E: Research Synthesis

After completing all prior phases, create `research/synthesis.md`:

```markdown
# Research Synthesis: [Product Name]

## Redesign Strategy (informed by audit + research + trends) ← REDESIGN MODE

### Key Problems to Solve (ranked by impact):
1. [Problem] — affects [user flow/metric] — source: [user feedback / audit / research]
2. [Problem] — affects [user flow/metric] — source: [user feedback / audit / research]

### Trend-Informed Design Decisions:
[Which current trends are we adopting and why? How do they serve the product's identity — not just look cool?]
- [Decision] — adopting [trend] because [how it serves this product specifically]

### We WILL do:
- [Decision] — because [research finding + user feedback]

### We WON'T do:
- [Anti-pattern] — because [competitor failure / audience mismatch]

### We'll KEEP: ← REDESIGN MODE
- [Element] — because [what makes it effective]

### We'll CHANGE: ← REDESIGN MODE
- [Current] → [Proposed] — because [research justification]

### Our Differentiator:
[The ONE visual/UX thing that makes this product unmistakably itself.]

### Risk Factors:
[Design decisions that could go wrong, with mitigation strategies]
```

**CHECKPOINT**: Present the research folder to the user. Let them review before moving to Phase 2.

---

## PHASE 2: DESIGN GUIDE GENERATION

Generate the interactive visual design guide as a **single HTML file with inline styles and React rendering via CDN**.

**For Redesign Mode**: The guide shows the PROPOSED design. Include "Before → After" comparisons for key screens with major changes.

### File: `design/design-guide.html`

### Technical Requirements

- Single HTML file, fully self-contained
- React 18 via CDN (unpkg or cdnjs)
- Babel standalone for JSX transformation
- All styles inline (no external CSS)
- All assets as inline SVGs, CSS shapes, or Unicode — no external images
- Google Fonts loaded via `<link>` tags in `<head>`
- Interactive: tabs switch content, navigation works, states toggle
- Responsive: renders well at both mobile preview size and desktop viewing size

### Required Sections (in order)

1. **Cover / Title Card** — Product name, tagline, version, date. For redesigns: "Redesign Proposal v[X]"

2. **Redesign Summary** ← REDESIGN MODE — Concise overview: what's changing and why. Link each change to user feedback or research.

3. **Design North Star** — One sentence design philosophy.

4. **Design Principles** — 4-6 principles with icons and descriptions.

5. **Color System** — Full palette with swatches, hex codes, contrast ratios, usage context. For redesigns: current vs. proposed.

6. **Typography** — Font families, weights, size scale, line heights, letter spacing. Type specimen.

7. **Spacing & Layout** — Spacing scale with applied context examples.

8. **Iconography & Visual Elements** — Icon style, corner radius system, shadow system, borders, signature elements.

9. **Component Library** — Buttons (all states), inputs, cards, badges, tags, toggles, modals, bottom sheets, toasts. Visual + specs.

10. **Navigation Model** — Tab bar, headers, gestures. For redesigns: highlight navigation changes.

11. **Screen Mockups** — THE MOST IMPORTANT SECTION. Every key screen at phone-frame size (375×812) with:
    - Realistic content (not lorem ipsum)
    - Proper hierarchy and spacing
    - Interactive-looking elements
    - Status bar and nav chrome
    - Multiple states (empty, loading, populated, error)
    - Design decision annotations
    - **Before/After comparisons for major changes** ← REDESIGN MODE

12. **User Flows** — Flow diagrams with screen mockups as nodes. For redesigns: highlight simplified/restructured flows.

13. **Motion & Interaction** — Transitions, micro-interactions, loading states.

14. **Brand Voice & UI Copy** — Tone guidelines, do/don't examples.

15. **States & Edge Cases** — Empty states, errors, loading skeletons, permission requests.

16. **Accessibility** — Contrast compliance, touch targets, screen reader notes.

17. **Desktop Adaptation** — Breakpoint behavior if applicable.

18. **Implementation Roadmap** ← REDESIGN MODE — For each major change: technical complexity (CSS tweak vs. component restructure vs. new feature), suggested priority order, estimated effort. Help the founder decide what to build first.

### Quality Standards

**Screen Mockups Must**:
- Use a visible phone frame/bezel for realism
- Include device status bar (time, battery, signal)
- Use realistic content appropriate to the product
- Render with sufficient detail for a designer to understand intent
- Include subtle shadows, proper border radius, realistic touch targets
- Show active/selected states for interactive elements

**The Guide Must**:
- Have a table of contents as a **fixed LEFT SIDEBAR** — 🔒 hard rule: the presentation nav is always a left rail, never a top bar (a top bar steals vertical height and crops the content). This governs the guide's own review chrome, not any product UI shown inside it.
- Use smooth scroll behavior
- Feel premium — the guide IS the first impression
- 🔒 **Define every color and font once as CSS custom properties in `:root`** — using the same token names the wireframe will use (`--bg`, `--surface`, `--primary`, `--textPrimary`, `--font-heading`, …) — and reference `var(--token)` throughout. Never hardcode a hex or font in the guide's chrome. (The only literals: swatch text that *displays* a value, and the inline product mockups.) The presentation structure stays identical across brands; editing `:root` reskins the whole guide. This is the same single-source rule the wireframes follow — see `conventions.md` §2.
- Include section numbers and clear headers
- Be printable / screenshot-friendly

---

## PHASE 2.5: SELF-REVIEW & ENHANCEMENT

**Before presenting to the user, review your own work. This is mandatory.**

After generating the design guide HTML file, run it through this self-critique process. Do NOT present the guide to the user until you've completed at least one enhancement pass.

### Step 1: Score Against Quality Criteria

Evaluate the guide against each dimension. Be brutally honest — you're the quality gate.

```markdown
# Self-Review Scorecard

## Visual Fidelity (target: 9+/10)
- [ ] Do screen mockups look like real app screens, not wireframes?
- [ ] Is the phone frame/bezel convincing?
- [ ] Are status bars, nav chrome, and touch targets realistic?
- [ ] Is content realistic (real-sounding names, plausible data) not lorem ipsum?
- [ ] Do cards, buttons, and inputs have proper shadows, radius, and spacing?
- [ ] Would a founder look at this and feel like they're seeing their actual app?
Score: __/10

## Design System Coherence (target: 9+/10)
- [ ] Are colors used consistently across all mockups?
- [ ] Is typography hierarchy clear and consistent (display → heading → body → caption)?
- [ ] Is spacing consistent (same gaps, padding, margins across similar elements)?
- [ ] Do all components follow the same visual language?
- [ ] Are design tokens defined once and referenced everywhere (no scattered hex values)?
Score: __/10

## Information Architecture (target: 9+/10)
- [ ] Is navigation clear and intuitive?
- [ ] Can a new user understand the app's structure from the mockups alone?
- [ ] Are user flows logical with no dead ends?
- [ ] Is the most important action on each screen immediately obvious?
- [ ] Are there too many options competing for attention on any screen?
Score: __/10

## Research Integration (target: 8+/10)
- [ ] Can every major design decision be traced to a research finding or user feedback?
- [ ] Does the color palette reflect the color psychology analysis?
- [ ] Are competitor lessons visibly applied (not just documented)?
- [ ] Does the design avoid the anti-patterns identified in research?
- [ ] For redesigns: are all user-reported problems addressed?
Score: __/10

## Completeness (target: 9+/10)
- [ ] Are ALL key screens mocked up (not just the easy ones)?
- [ ] Are empty states, loading states, and error states shown?
- [ ] Is onboarding/first-time experience covered?
- [ ] Are edge cases addressed (no content, no connection, permission requests)?
- [ ] For redesigns: are before/after comparisons included for major changes?
Score: __/10

## Guide Experience (target: 8+/10)
- [ ] Does the table of contents work and cover all sections?
- [ ] Is the guide itself visually premium (not just the mockups)?
- [ ] Can sections be navigated easily?
- [ ] Is the guide readable at both desktop and mobile widths?
- [ ] Would the founder want to screenshot and share sections of this?
Score: __/10

## Interaction & Motion (target: 7+/10)
- [ ] Are interactive elements demonstrated (tabs switch, states toggle)?
- [ ] Are transitions/animations described or shown?
- [ ] Do hover/active states exist on interactive elements?
Score: __/10
```

### Step 2: Run 3 Compounding Review Loops

Each loop has a different lens. The quality compounds — Loop 1 catches the obvious gaps, Loop 2 tightens the craft, Loop 3 elevates it from good to exceptional. **All 3 loops are mandatory.**

---

#### LOOP 1: FIX — Structural & Completeness Pass

Focus: **Does everything exist that should exist, and is it correct?**

Look at your lowest-scoring dimensions from Step 1. For anything below target:

1. Name the specific deficiencies
2. Prioritize by impact on the founder's experience
3. Fix them — edit the HTML file directly

Common Loop 1 catches:
- Mockups that are too sparse (not enough real content in cards, lists, etc.)
- Screens where you described the layout but didn't render it with full visual detail
- Missing screens entirely (settings, onboarding steps, modals, bottom sheets)
- Missing states (built the "full" state but forgot empty/loading/error)
- Before/after comparisons that only show "after" (for redesigns)
- User flows with gaps or dead ends
- Component library showing components in isolation but not in context
- Sections that are thin or feel rushed compared to others

After fixing, re-score the scorecard. Every dimension should now be at or above target.

---

#### LOOP 2: REFINE — Consistency & Craft Pass

Focus: **Does everything feel like it belongs to the same design system?**

Now that the structure is solid, zoom into the details:

- **Color consistency**: Are tokens defined once and used everywhere? Any rogue hex values? Do accent colors appear in the same contexts across all screens?
- **Typography discipline**: Is the type scale from the system section actually followed in every mockup? Are heading levels consistent?
- **Spacing rhythm**: Same gaps between similar elements across screens? Card padding identical? Section spacing predictable?
- **Component fidelity**: Does every button across all mockups look the same? Every input field? Every card?
- **Realistic content quality**: Upgrade generic content. "Track 1 - Artist" → "Reset — Bean & Bubble" with "CBT • Catastrophizing" tag. "User Name" → "Jaylen M." Names, numbers, dates, and copy should all feel like real data from the actual product.
- **Navigation continuity**: Does the nav bar state update correctly across screens? Does the active tab match the content shown?
- **Interaction states**: Do interactive elements have hover/active/disabled states? Are selected items visually distinct?

After this loop, the guide should feel like one cohesive designer made every decision — no seams, no inconsistencies.

---

#### LOOP 3: ELEVATE — Polish & Delight Pass

Focus: **Would the founder be genuinely excited showing this to their team or investors?**

The structure is complete (Loop 1). The craft is tight (Loop 2). Now make it exceptional:

- **Visual impact**: Can any screen mockup be more visually striking? Add depth — layered shadows, subtle gradients, refined border treatments. Make the hero screens feel like they belong in a design portfolio.
- **Trend alignment**: Does the guide feel like it was designed THIS year? Check mockups against the trends research. Are the typography treatments, color applications, interaction patterns, and layout approaches current? If any screen feels like it could have been designed 2 years ago, modernize it. But don't trend-chase — only apply trends that serve the product's identity.
- **Micro-interactions**: Demonstrate at least 2-3 with CSS animations — a button hover glow, a card lift on hover, a smooth tab transition, a progress bar animation. Small moments of delight that signal quality.
- **Content storytelling**: The content in mockups should tell a coherent story. If the home screen shows "Jaylen M." with a mood check-in, the library should show Jaylen's saved Stacks. Continuity across screens makes the mockups feel like a real user session, not disconnected pages.
- **Guide personality**: The design guide itself should embody the aesthetic it's proposing. If the product is "edgy calm," the guide's own section headers, navigation, color scheme, and typography should feel edgy calm. The guide IS the first impression.
- **The "one more thing"**: Find one unexpected detail to add that the founder didn't ask for but will love. A clever empty state illustration. A thoughtful loading skeleton. A delightful achievement animation. An Easter egg in the content. Something that makes them think "they really thought about this."
- **Shareability**: Check that key screens screenshot well on their own. The founder WILL screenshot individual mockups to share on Slack, Twitter, or with investors. Each screen should stand alone as a compelling image.

After this loop, ask: "If I were the founder seeing this for the first time, would I be excited to show this to other people?" If the answer is "it's good" — that's not good enough. "Good" doesn't generate excitement. Find the thing that makes it undeniable.

---

### Step 3: Final Validation

After all 3 loops:
- Scroll through the entire guide top to bottom one final time
- Confirm the scorecard is at target or above on every dimension
- Confirm the guide embodies the product's intended aesthetic
- **Only then present to the user**

---

## PHASE 3: ITERATION

After presenting the reviewed and enhanced guide, wait for feedback. Common patterns:

- **"Screen X feels too busy"** → Reduce density, increase whitespace
- **"The vibe is off"** → Revisit research synthesis, adjust palette/type/density
- **"Add a screen for [feature]"** → New mockup following established patterns
- **"Make it more like [reference]"** → Research reference, apply transferable attributes
- **"The colors aren't right"** → Return to color psychology, present alternatives
- **"I liked [element] from the old design better"** ← REDESIGN → Revert, integrate with new system
- **"This change is too complex for v1"** ← REDESIGN → Move to Phase 2, simplify

For each iteration:
1. Acknowledge what's being changed and why
2. **Save a versioned backup before making significant changes** — Copy the current guide to `design/design-guide.backup-v[N].html` before editing. This lets the user say "go back to v2" without losing work.
3. Make the edit in the HTML file
4. Confirm what changed
5. Ask if there's more to adjust

---

## SESSION & CONTEXT MANAGEMENT

A full run through all phases (audit + research + HTML guide + 3 self-review loops) generates a large volume of text and can exceed context limits in a single session. Plan for this:

### Breaking Work Across Sessions

- **Natural session boundaries** are at each checkpoint: end of Phase 0 (audit), end of Phase 1 (research), end of Phase 2/2.5 (guide generation + self-review), and during Phase 3 (iteration).
- **Before ending a session**, summarize the current state: which phase was completed, what decisions were made, what the user approved, and what's next. Write this to `design/progress.md` so the next session can pick up cleanly.
- **At the start of a new session**, read `design/progress.md`, the brief, and any completed audit and research files to rebuild context before continuing.

### Keeping Context Lean

- During Phase 2 (guide generation), the HTML file will be large. Avoid reading the entire file back into context unnecessarily — reference specific sections by line range when making edits.
- During Phase 2.5 (self-review), focus each loop on the specific dimensions being evaluated rather than re-reading the full guide each pass.
- Research and audit files are reference material — read them during the phase that produces them, then reference findings by name in later phases rather than re-reading entire documents.

---

## IMPORTANT PRINCIPLES

1. **Research is not optional.** Every visual decision should trace back to a research finding.

2. **For redesigns: Audit before you propose.** Never suggest changes without fully understanding what exists, why it exists, and what users think.

3. **Show, don't spec.** A rendered mockup beats 1000 lines of specification.

4. **The guide IS the product's first prototype.** Pour craft into the guide itself.

5. **Realistic content sells the vision.** Use content that makes screens feel alive.

6. **One file, zero dependencies (beyond CDN).** Opens in any browser, sendable to anyone.

7. **Color psychology is strategy, not decoration.**

8. **Competitors are teachers.** Learn from everyone, copy no one.

9. **Preserve what works.** In redesigns, don't change for change's sake. If it works — technically, visually, or from a UX perspective — keep it.

10. **User feedback is the highest-priority input.** Research and aesthetics matter, but solving actual reported problems comes first.

11. **Review your own work 3 times before presenting it.** The self-review loop in Phase 2.5 is not optional. Loop 1 fixes structural gaps. Loop 2 tightens craft and consistency. Loop 3 elevates from good to exceptional. Quality compounds — what you catch in Loop 3 is invisible until Loops 1 and 2 clear the noise. The difference between a 7/10 and a 10/10 lives in these passes.

12. **Design for the current moment, not the last one.** Research current design trends and let them influence typography, color, layout, and interaction decisions — but always in service of the product's identity. The goal is to feel contemporary and intentional, not trend-chasing and disposable. A good test: will this still feel fresh in 18 months? If a trend is peaking or declining, borrow the principle, not the surface.
