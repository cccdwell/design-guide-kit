# Motion & Feedback

Read this when adding animation, transitions, or interaction feedback. Good motion makes a UI feel responsive, oriented, and alive; bad motion makes it feel slow, gratuitous, or nauseating. The test for any animation: **does it help the user understand or feel something, or is it decoration?**

## 1. Motion has jobs (use it only for these)
- **Feedback** — confirm an action registered (button press, toggle, submit).
- **Orientation** — show where things came from / went (a panel slides from the edge it lives on; a detail zooms from the card it opened).
- **Continuity** — connect states so a change doesn't "jump cut."
- **Attention** — draw the eye to something new or important (sparingly).
- **Brand expression** — personality, mostly on marketing/landing, not in dense task UI.
If an animation does none of these, cut it.

## 2. Timing
UI motion should be quick — users wait through it:
- **Micro-interactions** (hover, toggle, small state change): **100–200ms**.
- **Standard transitions** (panels, modals, page sections): **200–300ms**.
- **Large/complex moves**: **300–500ms**.
- Over ~500ms feels sluggish for functional UI. Bigger objects and longer distances justify slightly longer durations; small things should be near-instant.

## 3. Easing
- **Ease-out** (fast→slow) for elements **entering** — feels responsive.
- **Ease-in** (slow→fast) for elements **exiting**.
- **Ease-in-out** for moves **within** the screen.
- **Linear** only for continuous/looping motion (spinners, marquees). Avoid linear for UI transitions — it feels robotic.

## 4. Feedback latency (perceived performance)
- Give a visible response to every action within **~100ms**, even if the result isn't ready — highlight, ripple, spinner, disabled+loading state.
- **Optimistic UI:** for high-confidence actions (like, favorite, reorder), update immediately and reconcile with the server after; roll back on failure.
- For waits **>1s**, show progress; **>10s**, show it's still working and allow cancel.
- **Avoid layout shift** — reserve space for images/async content (CLS). Skeletons that match final layout beat spinners that collapse when content arrives.

## 5. Respect reduced motion (required, not optional)
Some users get motion sickness or vestibular issues from large/parallax/spinning motion. Always honor the OS setting:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Provide a reduced (or no-motion) alternative — replace movement with a simple fade or instant change. On native, check the platform reduce-motion flag (iOS: Reduce Motion; Android: Remove animations). Big parallax/auto-playing motion is the main offender.

## Checklist
- [ ] Every animation has a job (feedback/orientation/continuity/attention/brand) — no decoration-only motion.
- [ ] Durations: micro 100–200ms, standard 200–300ms, large 300–500ms; nothing draggy.
- [ ] Ease-out entering, ease-in exiting, ease-in-out within; linear only for loops.
- [ ] Visible feedback within ~100ms of every action; optimistic UI where sensible.
- [ ] Progress shown for >1s waits; no layout shift (reserve space, skeletons match layout).
- [ ] `prefers-reduced-motion` honored with a calm alternative; native reduce-motion flags respected.
- [ ] Motion durations/easings stored as tokens (see `design-tokens.md`).
