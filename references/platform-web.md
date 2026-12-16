# Web: Layout, Input & Verification

Load when targeting Web. Design for the actual browsers, containing panes, and input modes. **Preserve the task across input changes cleanly:** give drag/slider controls a clickable track, click-to-edit numeric readout, or arrow keys rather than bolting clunky `[-]`/`[+]` boxes onto both ends; never strand touch users behind shortcuts.

## 1. Baseline Defaults

```css
:root { color-scheme: light dark; }
html { -webkit-text-size-adjust: 100%; }
body { text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; }
h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.app { min-height: 100dvh; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

Set breakpoints from content failure points, not device names. Use `scrollbar-gutter: stable` on scrollers so scrollbars never shift targets, and `touch-action: manipulation` on controls to drop tap delay.

## 2. Container-First Reflow & Space Math

- **Measure the actual containing pane.** 18 rem split into two equal columns + 1 rem gap leaves 8.5 rem each; a 7 rem label + 1 rem horizontal padding needs 9 rem and collides while page overflow reads zero. Use content-sized tracks, wrap whole label+action units, or switch layout at the break point.
- **Container queries over media queries at zoom.** [Media queries use initial font metrics](https://www.w3.org/TR/mediaqueries-5/#units): at 1000 px with 150%–200% text, a table and inspector can overlap while viewport queries stay silent. Use [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) and intrinsic wrapping; inspect just above and below the first bad wrap.
- **Guard flexible tracks & stretching.** Apply `min-width: 0` / `minmax(0, 1fr)` only where content adapts cleanly, with meaningful lower bounds. Trace unexpected button stretching through the layout parent (grid stretch, flex grow, width rules). Avoid nested interactive controls.
- **2D regions & mobile keyboards.** Timelines or 2D canvases may scroll in their own discoverable area while surrounding controls reflow independently. With a software keyboard open, keep the active field, error, and submit reachable; watch sticky bars, nested scrollers, safe areas, and orphaned popovers. Reserve media geometry against layout shift.

## 3. Painted Media & Missing Layers

- **Crop & resolution:** Test widest-short and narrowest-tall openings (e.g., 390 × 488 CSS px at 2× needs 1464 × 976 for a 3:2 landscape raster; a portrait asset can preserve the subject and bytes).
- **Text on images:** Hide text to inspect background contrast extremes behind each line; reframe, add a solid/scrim backing, or move words off the image.
- **Missing layers:** Hide or fail the hero image, video, or canvas—essential controls, fallbacks, and accessible equivalents must remain intact.

## 4. Input Equivalence & Focus

- Native links for destinations (Back, Forward, open-in-new-tab), `<button>` for actions; semantic headings, landmarks, tables, labels; visible labels inside accessible names; zero hover-only actions.
- Compare painted order vs. `Tab` / `Shift+Tab` order after reflow (grid placement, flex `order`, and transforms can desync visual vs. DOM order). Reserve arrow keys for widgets that expect them.
- **Modals vs. non-modal drawers:** Modals need an accessible name, initial focus, inert background, focus containment, and `Esc` dismiss preserving work while restoring focus to the invoker/successor. Non-modal drawers let focus leave.
- **Validation & IME:** Bind errors to fields, preserve input, announce status updates without stealing focus, and ensure committing a CJK IME candidate with `Enter` never submits the form.

## 5. WCAG 2.2 AA & Honest Reporting

Apply [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) (including criterion exceptions; a sample is not conformance):

| Check | Requirement |
| --- | --- |
| **Text (1.4.3)** | ≥ **4.5:1** normal, ≥ **3:1** large (18 pt / 14 pt bold) on actual composited surface; never round up |
| **Non-text (1.4.11)** | ≥ **3:1** against adjacent colors for essential graphics, control boundaries, state cues, focus rings |
| **Resize & reflow (1.4.4, 1.4.10)** | **200% text** and **320 CSS px** vertical width (256 px horizontal); no two-axis scroll unless 2D is essential |
| **Focus (2.4.7, 2.4.11)** | Visible focus; author chrome must never fully hide a focused element |
| **Dragging (2.5.7)** | Single-pointer alternative for every drag |
| **Targets (2.5.8)** | ≥ **24 × 24 CSS px** (or 24 px spacing exception); **≥ 44 × 44** frequent touch, separated near destructive actions |

Report exact browser, viewports, zoom, input mode, and outcomes. A narrow desktop browser cannot verify a mobile keyboard, touch physics, or a native WebView.
