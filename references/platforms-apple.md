# iOS, iPadOS and macOS

Share the brand, data and action semantics. Let each platform own density, window behavior, navigation and input. Start with the project's actual deployment target and frameworks. SwiftUI names below illustrate roles; don't rewrite a UIKit or AppKit surface just to use them.

## Adapt the task, not a screenshot

| Task | Compact touch layout | Larger or resizable layout |
| --- | --- | --- |
| Move between peer destinations | Use a small, labeled set of tabs where appropriate. Preserve each destination's navigation and scroll position. | Let iPadOS adapt tabs to a sidebar where supported, or use a split view when the hierarchy needs it. On Mac, prefer persistent navigation when people switch often. |
| Browse a collection and edit one item | Drill down with native back behavior. Preserve interactive swipe-back, selection and drafts. | Keep list and detail together while useful. Preserve the selected object when the split collapses and expands. Don't fill a second pane just because it fits. |
| Complete a bounded task | A sheet can keep context. Put Cancel and Done in their semantic placements, and keep the active field and validation above the keyboard. | Choose an attached popover, sheet or separate window by whether the task depends on the current selection or needs independent work. |
| Adjust properties repeatedly | Offer a focused edit surface with a clear return. | Prefer a nonblocking inspector that follows selection. Don't dim or disable the work it is meant to adjust. |

Use the available **window**, not the physical device, to choose the layout. `NavigationStack`, `NavigationSplitView` and `TabView` solve different problems. Don't hardcode the height or location of system chrome. Let backgrounds extend as intended while controls respect changing safe areas, keyboards and bars.

## Touch, text and material

- Start with a comfortable 44×44pt hit area on iPhone and iPad, even for a smaller glyph. Inspect neighboring targets and edge gestures. Use semantic controls with accessible names, values and traits. Provide a visible alternative to swipe, drag, hover and long press. Check hardware keyboard operation on iPad too.
- Use text styles, Dynamic Type and scaled metrics for associated content. At accessibility sizes, let button labels wrap and switch rows to vertical layouts before reducing type. Check localized titles with VoiceOver in actual reading order, including errors and dismissal.
- Use semantic foregrounds and surfaces. Let standard bars, controls and sheets adopt the system appearance. On systems with Liquid Glass, avoid piling custom glass on top of native material or putting the effect on every content tile. Group related custom glass elements where needed, use availability checks for newer APIs and provide a readable fallback. Inspect bright media behind controls, Increase Contrast, Reduce Transparency and Reduce Motion.

## Mac-specific decisions

- **Window purpose.** Choose `WindowGroup` or `DocumentGroup` according to what reopening and creating a window mean. Keep settings discoverable through `⌘,` whether the accepted design uses a `Settings` scene or an in-window panel. An independent window should enable independent work, not just duplicate a route.
- **Geometry.** Derive minimum and initial sizes from the real toolbar, sidebar, editor and essential actions. Check restored windows, collapsed sidebars, title-bar drag regions and traffic-light clearance. Let native controls respond to inactive windows; custom selection should remain identifiable without competing with the active window.
- **Commands.** Bind menus, shortcuts, toolbar and contextual actions to the same enabled state and focused selection. Test `⌘W`, `Esc`, tab navigation and switching windows with a sheet open. Don't let a shortcut act on the wrong document or override text editing. Use native tables where selection, sorting and keyboard navigation matter.
- **Hybrid shells.** Identify which layer owns scrolling, focus, shortcuts, accessibility and unsaved changes. Don't implement a second toolbar or a second responder in embedded Web content. Check focus moving both ways across the boundary.

## Verify on the right surface

Distinguish a layout preview from a running build. Check the affected compact and regular widths, minimum Mac window, relevant themes, text sizes and assistive settings. Try canceling a sheet with unsaved work, changing selection under an inspector, and restoring a window where applicable. A Web approximation cannot verify native chrome, shortcut routing, gestures or VoiceOver. Name the build and the checks you could not run.
