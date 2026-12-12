# Web: verify the actual interaction

Use the project's browser targets and input modes. A desktop viewport shrunk to phone width does not exercise a mobile keyboard, touch behavior or a native WebView.

## Fit the containing space

- Find the width where content first fails, including in sidebars, split panes and dialogs. Reflow there rather than assuming a device class. Consider container queries for reusable regions, `min-width: 0` for shrinking flex children and `minmax(0, 1fr)` for flexible grid tracks. Don't hide a layout bug with page-wide `overflow: hidden`.
- Try the longest translated label, an uninterrupted identifier, zoom, a tall error and the smallest supported viewport. For normally vertical pages, test reflow at 320 CSS px or its zoom equivalent. Keep essential two-dimensional content such as a data grid in its own discoverable scroll area. Retain row and column context.
- Check sticky UI, open menus, nested scrollers and the last field with the software keyboard open. Let content scroll past fixed bars. Account for safe areas and changing viewport height; don't disable user zoom. Close or reposition orphaned overlays on resize.
- Reserve image and media geometry. Check the layout before and after fonts load, when a scrollbar appears and when a result replaces a placeholder. Inspect active light and dark themes, including browser controls, autofill, selection and forced colors when supported.

## Make input paths agree

1. Start with native links, buttons, labels, headings, landmarks and tables. Expose accessible names, current state and descriptions. Visible labels should be part of accessible names. Don't put the only action on hover, a gesture or a color change.
2. Follow the task with `Tab` and `Shift+Tab`. Check activation, visible focus and reading order after responsive reordering. Use arrow keys **within widgets that expect them**, not for ordinary links. Don't let fixed UI cover focus. Test an input method editor: Enter to commit Chinese text must not also submit the form.
3. Open each changed layer from a keyboard. A modal needs a name, sensible initial focus, an inert background, contained focus, an accessible dismissal path and logical focus restoration. Prefer native dialog behavior where appropriate. `Esc` should dismiss the top dismissible layer without losing work. A nonmodal inspector must not trap focus.
4. Exercise form failure. Associate messages with inputs, expose relevant status changes without unexpected focus jumps and avoid announcing every streaming token. Verify the resulting accessible name, role and state, not just the existence of ARIA attributes. Inspect actual keyboard and assistive technology behavior where available.

## Measure the right thing

Selected WCAG 2.2 AA checks, not a conformance audit:

| Check | Evaluate |
| --- | --- |
| Text (1.4.3) | At least **4.5:1** for normal text, including meaningful placeholders; **3:1** for large text (18pt, or 14pt bold, approximately 24 or 18.7 CSS px). Check the weakest background under the text, including imagery and alpha. |
| Non-text (1.4.11) | **3:1** against adjacent colors for visual information needed to identify a control or state and understand essential graphics, subject to the criterion's exceptions. Not every decorative divider is a control boundary. Check authored focus indicators on each surface. |
| Resize, reflow and focus (1.4.4, 1.4.10, 2.4.7, 2.4.11) | Test 200% text enlargement separately from reflow. Check that focused elements are visible and usable across scroll regions. |
| Pointer targets (2.5.8) | Test the actual hit area, not the icon. AA starts at **24×24 CSS px** with defined exceptions for spacing, equivalent controls, inline content, user-agent controls and essential presentation. Aim for **44×44 CSS px** or larger for touch comfort; avoid overlapping hit areas. |

Record the browser, viewport, theme, input path and actual result relevant to the change. A clean automated scan is not evidence that the task can be completed.
