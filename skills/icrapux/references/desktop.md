# Desktop App UI

Read this when building or reviewing a desktop application — native (macOS/Windows/Linux) or web-tech (Electron, Tauri). Desktop inherits all the cross-cutting craft in this skill (type, color, hierarchy, states, motion, tokens, accessibility); this file covers what's *different* about desktop: pointer precision and density, window/chrome patterns, keyboard accelerators, and per-OS conventions. For in-window responsive breakpoints and the larger size classes, also see `web-grids.md` (they apply to resizable windows).

## 1. The core shift: pointer precision → density
A mouse/trackpad is far more precise than a finger, so desktop UIs are legitimately **denser** than touch UIs.
- **Target sizes relax** from the 44–48 touch minimum. Common desktop control heights are ~**28–36px**, menu/list rows ~**24–32px**. Keep the **WCAG 2.2 (2.5.8) 24×24 CSS px** floor, and bump anything also used on touch laptops back toward 40+.
- **More information per screen** is expected — denser tables, multi-pane layouts, toolbars. Don't just stretch a phone layout to fill a window.
- **Spacing scale still holds** — stay on the 8-point grid; desktop simply uses the smaller steps (4/8/12) more often for dense areas. Offer a **comfortable vs. compact** density mode for data-heavy apps.

## 2. Hover & cursor (desktop has these; touch doesn't)
- Desktop has a true **hover** state — use it for affordance (buttons lighten), tooltips, and reveal-on-hover controls (row actions). Don't *hide essential* actions behind hover (fails touch/keyboard), but progressive reveal of secondary ones is fine.
- Use **cursor changes** as affordance: pointer on clickables, text I-beam on editable text, resize cursors on drag handles, grab/grabbing on draggable items.

## 3. Window & layout patterns
Desktop apps are windows, not pages. Common structure:
- **Window chrome / title bar** — OS window controls (close/min/max). Decide native vs. custom chrome (see §6).
- **Menu bar** — full app menus (File/Edit/View…). On macOS this lives at the top of the *screen*; on Windows/Linux it's in the window or a hamburger/ribbon.
- **Toolbar** — frequent actions, icon+label, directly under the title bar.
- **Sidebar / navigation rail** — primary nav or source list, often collapsible.
- **Master–detail / split view** — list on the left, detail on the right; the desktop workhorse.
- **Inspector / properties panel** — contextual settings on the right.
- **Status bar** — persistent state at the bottom.
- **Tabs** and **multi-window** — let users open multiple documents/contexts.
- **Resizable windows** — design fluid layouts with sensible **minimum window sizes**; reflow panels (collapse the sidebar, stack panes) as the window narrows — the same responsive thinking as web, scoped to the window.

## 4. Desktop interaction patterns
- **Right-click context menus** — expected for object-specific actions; mirror them in the menu bar/toolbar too.
- **Drag-and-drop** — reordering, moving between panes, importing files from the OS; show clear drop targets and drag feedback.
- **Multi-select** — click, shift-click (range), ctrl/cmd-click (toggle); show selection count and bulk actions.
- **Keyboard accelerators** — first-class on desktop, not optional (see §5).
- **Double-click** to open/activate; **Enter** to confirm; **Esc** to cancel/close.

## 5. Keyboard accelerators (a desktop expectation, beyond the a11y floor)
- Support the **standard shortcuts** users already know: Save (Cmd/Ctrl+S), New (⌘/Ctrl+N), Copy/Paste/Cut, Undo/Redo (⌘/Ctrl+Z / Shift+Z or Ctrl+Y), Find (⌘/Ctrl+F), Select All, Quit/Close. Use **Cmd on macOS, Ctrl on Windows/Linux**.
- Show shortcuts **in the menus** next to their commands so they're discoverable.
- Make the whole app **navigable by keyboard** (Tab between controls, arrow keys within lists/menus/trees), with a **visible focus ring** — focus visibility matters on desktop too, not just for touch.
- Consider a **command palette** (⌘/Ctrl+K) for power users in complex apps.

## 6. Per-OS conventions
Match the platform users expect; an app that ignores OS conventions feels foreign.
- **macOS** — window controls (traffic lights) at **top-left**; global **menu bar** at the top of the screen; San Francisco font + SF Symbols; sheets for modal tasks; generous spacing; respect the system accent color and Light/Dark.
- **Windows (Fluent)** — window controls at **top-right**; menus/commands in-window (menu bar or ribbon/command bar); Segoe UI; Mica/acrylic materials; respect system accent, Light/Dark, and high-contrast themes.
- **Linux (GNOME/Adwaita)** — header-bar (client-side decoration) pattern combining title + actions; close button placement varies by desktop environment; system font (Cantarell/Adwaita); follow the toolkit (GTK/Qt) conventions.

## 7. Electron / Tauri (web-tech desktop)
- Decide how **native** to feel. If targeting one OS, match its conventions (window-control side, menu placement). If cross-platform with custom chrome, at least put window controls on the **OS-correct side** and support native menus where possible.
- Use **system fonts** and respect **OS dark mode + accent color** so it doesn't feel like a website in a window.
- Wire up real **native menus and global shortcuts** (Electron/Tauri APIs), not just in-page handlers.
- Mind **performance and window minimums**; handle resize fluidly; persist window size/position.

## 8. Accessibility on desktop
The floor still applies (`accessibility.md`), with desktop specifics:
- Full **keyboard operability** and visible focus across all panes, menus, and dialogs.
- Works with desktop **screen readers**: VoiceOver (macOS), Narrator/NVDA/JAWS (Windows), Orca (Linux) — use native controls or correct ARIA/accessibility roles in web-tech apps.
- Respect **OS settings**: reduce motion, increase/high contrast, text size, and accent color.

## Example — touch-sized vs. pointer-appropriate (and don't hide actions on hover)
```css
/* ✗ phone layout stretched into a window: huge rows, hover-only actions that vanish on keyboard/touch */
.row { min-height: 56px; }
.row .actions { display: none; }
.row:hover .actions { display: flex; }

/* ✓ denser for a precise pointer, actions reachable, focus honored */
.row { min-height: 32px; }                 /* still ≥24px WCAG floor */
.row .actions { visibility: hidden; }
.row:hover .actions,
.row:focus-within .actions { visibility: visible; }   /* keyboard reaches them too */
```

## Checklist
- [ ] Density suits a precise pointer (control heights ~28–36px), still ≥24×24 WCAG floor; on the 8-point grid; compact/comfortable mode for data-heavy views.
- [ ] Real hover affordances and cursor changes; essential actions never hover-only.
- [ ] Appropriate window structure (menu bar, toolbar, sidebar, master–detail, inspector, status bar); resizable with sensible min sizes and reflow.
- [ ] Right-click menus, drag-and-drop, multi-select, double-click/Enter/Esc behave as expected.
- [ ] Standard keyboard accelerators (correct Cmd/Ctrl per OS), shown in menus; full keyboard nav with visible focus; command palette for complex apps.
- [ ] OS conventions matched (window-control side, menu placement, system font, accent + dark mode).
- [ ] Electron/Tauri: native menus/shortcuts, system fonts, OS dark mode/accent, persisted window state.
- [ ] Desktop screen readers and OS accessibility settings respected.
