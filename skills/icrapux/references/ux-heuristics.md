# UX Heuristics & Laws

Read this when making interaction-design decisions — what to show, how many options, how forgiving to be, how to structure a flow. These are the "why" behind good UX. Apply them as lenses, not a rigid scorecard.

## 1. Nielsen's 10 usability heuristics
1. **Visibility of system status** — always show what's happening (loading, saved, progress).
2. **Match between system and real world** — use the user's language and familiar concepts, not internal jargon.
3. **User control and freedom** — easy exits, **undo/redo**, cancel. Don't trap people.
4. **Consistency and standards** — follow platform and in-product conventions; same thing looks/behaves the same way.
5. **Error prevention** — design so mistakes can't easily happen (constraints, good defaults, confirmation on destructive acts). Preventing beats explaining.
6. **Recognition rather than recall** — show options; don't make users remember things across screens.
7. **Flexibility and efficiency** — shortcuts/accelerators for experts without burdening novices.
8. **Aesthetic and minimalist design** — every extra element competes with the essential; cut noise.
9. **Help users recognize, diagnose, recover from errors** — plain-language errors that say what happened and how to fix it.
10. **Help and documentation** — available when needed, searchable, task-focused.

## 2. Laws worth internalizing
- **Fitts's Law** — time to hit a target depends on its size and distance. Make important/frequent targets **big and close**; put related actions near where attention already is. (Ties directly to touch-target sizing in `accessibility.md`.)
- **Hick's Law** — more choices = slower decisions. **Reduce and group** options; reveal advanced ones progressively. Don't show ten equal buttons.
- **Jakob's Law** — users spend most of their time on *other* sites/apps, so they expect yours to work like those. Honor conventions; innovate where it counts, not on the back button.
- **Miller's Law** — people hold ~7±2 items in working memory. **Chunk** content (phone numbers, menus, steps) into small groups.
- **Doherty Threshold** — keep system response under **~400ms** to keep people engaged and feeling in flow (pairs with the feedback timing in `motion.md`).
- **Aesthetic–Usability Effect** — people perceive attractive interfaces as easier to use (and forgive minor issues). Polish buys goodwill — but isn't a substitute for real usability.
- **Tesler's Law (conservation of complexity)** — some complexity is irreducible; decide whether *the system* or *the user* absorbs it. Prefer the system carrying it (smart defaults, automation).
- **Peak–End Rule** — people judge an experience by its most intense moment and its end. Invest in key moments and graceful endings (confirmations, success states, offboarding).

## 3. Cross-cutting principles
- **Good defaults** are the highest-leverage UX decision — most users never change them. Make the default the right choice for the most people.
- **Progressive disclosure** — show the essential first; reveal complexity on demand. Keeps Hick's and Miller's loads low.
- **Forgiveness** — undo over confirm where possible; confirm only truly destructive, irreversible actions; never punish exploration.
- **Reduce friction on the critical path**, add friction only where a pause protects the user (deleting, paying, sending).

## Checklist
- [ ] System status always visible; responses feel <400ms (or show progress).
- [ ] Undo/clear exits; destructive actions confirmed or reversible.
- [ ] Choices reduced/grouped; advanced options progressively disclosed.
- [ ] Conventions followed; real-world language used.
- [ ] Smart defaults set; critical path low-friction.
- [ ] Errors prevented first, then explained in plain language with a fix.
- [ ] Key moments and the ending of the flow are designed, not afterthoughts.
