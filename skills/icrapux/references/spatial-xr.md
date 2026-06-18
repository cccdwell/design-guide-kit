# Spatial & XR — VR / AR / Mixed Reality UI

Read this when building or reviewing UI for headsets and spatial computing: Apple visionOS (Vision Pro), Meta Horizon OS (Quest), Android XR, WebXR, or engine-based (Unity/Unreal) experiences. Spatial UI breaks several flat-screen assumptions — this file covers the standards and the durable principles. XR conventions evolve quickly; favor the principles over any one platform's current specifics, and verify platform docs for exact values.

## 1. The core mental shift: angular size, not pixels
On a screen you size in px/dp/pt. In space, **what matters is how large something appears to the eye — its angular size (degrees of visual angle)** — because the user can stand near or far. Think of it as responsive design where the variable is *distance*, not viewport width. Many platforms (e.g. visionOS **dynamic scale**) auto-scale windows with distance so apparent size stays constant; design so content stays legible and tappable across the distances it'll actually be viewed at.

## 2. Placement & comfort zones (design within the body's limits)
Poor placement causes neck strain and fatigue — a real UX failure, not a nitpick.
- **Forward field of view:** without moving the head, the comfortable FoV is roughly **60° total (~±30° from center)**. Keep primary content here.
- **Vertical is more restrictive than horizontal** — people turn their heads sideways far more comfortably than up/down. Keep primary content near eye level, within about **±30° vertically**; a common seated working envelope is roughly **~94° horizontal × ~32° vertical** for the main UI.
- **Center primary content ahead at eye level.** Content placed in the periphery forces repeated head/neck motion.
- **Curve or tilt** panels toward the user (arrange along a cylinder centered near the head) so everything faces them and stays equidistant.
- Beyond the comfortable cone, content needs head movement — use it for secondary/ambient elements only.

## 3. Distance & depth
- Place interactive UI at roughly **arm's length, ~0.5–1.5 m**. Minimum comfortable distance is about **0.5 m** — closer induces eye strain and vergence–accommodation discomfort.
- Stereoscopic depth perception fades past ~**10–20 m**; don't rely on 3D depth cues for far content.
- Use **distance, occlusion, shadow, and lighting** as grounding cues so elements feel placed in space, not floating arbitrarily.

## 4. Sizing & targets
- **Interactive targets should subtend at least ~2–3° of visual angle.** Meta's rough anchor is ~**22 × 22 mm** in virtual space at a typical distance.
- **visionOS:** the visible element can be ~**44 pt**, but give it a **≥60 pt target/selection area**, with **8–16 pt** spacing around elements (small controls like a disclosure button ~28 pt visual inside a ~60 pt hit area). This is the spatial cousin of the touch-target rule in `mobile-app-grids.md`.
- The flat-screen principle still holds: **generous hit areas and spacing**, sized by angle here rather than pixels.

## 5. Input models
Design for the platform's input(s), and prefer ones that let hands rest:
- **Gaze + pinch** (visionOS): the user looks at a target and pinches. Targets must be big enough to gaze-select reliably, and need clear **hover/focus** feedback as the eyes land on them.
- **Hand tracking / direct touch** for near content; **controller ray** for far content; **voice** as an accelerator.
- Support **indirect** interaction (hands at rest) as well as direct; don't force users to hold their arms up ("gorilla arm").

## 6. Legibility
- **Bolder, larger type than on screens** — thin weights disappear in space. Increase weight (regular→medium for body, semibold→bold for titles is a common visionOS adjustment) and test at multiple distances/window scales.
- **High contrast against an unpredictable background.** On see-through/glass surfaces, white text is the safe default; apply vibrancy/legibility treatments. Don't trust a fixed text color over passthrough or a real-world scene.
- Keep material/transparency hierarchies **flat and simple** — stacking translucent layers destroys contrast.

## 7. Comfort & safety (the XR equivalent of "don't break the UX")
- **Don't head-lock content.** Anchor UI in the user's *space*, not rigidly to their head/camera — head-locked content feels confining and reduces the stable frame of reference (a nausea trigger). Let people look around.
- **Keep a stable frame of reference** and **show the real world at the periphery** (passthrough edges) during movement — it grounds the inner ear and reduces sickness.
- **Avoid jarring or fast motion**, forced acceleration, and unexpected camera movement. For locomotion, offer **teleport** and comfort options (vignette/tunneling on motion).
- Aim for **high, stable frame rates** (judder causes discomfort) and respect **IPD**.
- Provide **seated and standing** modes; never require movement a user in a small or shared space can't safely perform.

**Example — head-locked vs. anchored in space** (the XR equivalent of off-scale spacing — it *feels* wrong):
```swift
// ✗ pinned to the head/camera — moves with every glance, feels confining, triggers nausea
panel.anchoring = .head            // content follows the user's view
// ✓ placed in the world at a comfortable distance — user can look around naturally
panel.anchoring = .world(position: SIMD3(x: 0, y: 1.2, z: -1.0))   // ~1 m ahead, eye level
```

## 8. AR / passthrough specifics
- **Anchor to the real world** (surfaces, planes) and respect **occlusion** so virtual objects sit believably among real ones.
- The background is **uncontrolled** — ensure contrast and legibility against whatever is behind the content (scrims, backplates, adaptive color).
- Don't obscure large amounts of passthrough with opaque UI; keep the user aware of their surroundings.

## 9. Accessibility in XR
- **Captions:** place ~1 m away, near the top or bottom of the field of view, synced to audio, and **let users reposition** them; don't attach them to head-locked UI.
- Offer **motion-sensitivity options** (reduce/disable smooth locomotion, vignetting), alternatives to gestures (for limited mobility), adjustable text size, and seated play.
- The flat-world rules still apply: sufficient contrast, clear focus/selection states, don't encode meaning by color alone (`accessibility.md`).

## 10. Platforms & standards (and trend awareness)
- **Apple visionOS** (Vision Pro): gaze+pinch, glass materials, dynamic scale, SwiftUI/RealityKit.
- **Meta Horizon OS** (Quest): hands/controllers, passthrough MR, Horizon OS design guidelines.
- **Android XR** (Google/Samsung): emerging headset platform — check current docs for specifics.
- **WebXR** (browser-based XR) and **OpenXR** (cross-runtime standard) for portable/engine work.
The field is trending toward full-color **passthrough mixed reality**, **eye tracking** as a primary input, and convergence on spatial conventions. Treat specifics as moving targets; the comfort/angular/input principles above are the stable core.

## Checklist
- [ ] Sized by **angular size** for the viewing distance, not raw pixels; legible across distances/scales.
- [ ] Primary content centered, near eye level, within the ~60° comfortable FoV; vertical kept tight.
- [ ] UI at ~0.5–1.5 m (never < 0.5 m); panels curved/tilted toward the user.
- [ ] Targets ≥ ~2–3° / visionOS ≥60 pt hit area with 8–16 pt spacing; clear hover/focus for gaze.
- [ ] Type bolder/larger; high contrast against glass/passthrough; flat material hierarchy.
- [ ] Content anchored in space (not head-locked); stable frame of reference; periphery grounding; comfort/locomotion options.
- [ ] AR: real-world anchoring, occlusion, contrast against uncontrolled backgrounds, passthrough preserved.
- [ ] Captions repositionable ~1 m; motion-sensitivity and gesture alternatives; seated mode.
