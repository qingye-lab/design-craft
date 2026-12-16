# iOS, iPadOS & macOS

Load when targeting Apple platforms. Preserve action meaning across devices; choose presentation by **window space**, input, and frequency. Start from the real deployment target and framework (SwiftUI, UIKit, AppKit). **Prefer native components, semantic colors, and text styles**, deriving custom parts rather than redrawing system chrome.

## 1. Adapt to Window Space

| Task | Compact touch (iPhone / narrow split) | Larger or resizable (iPad / Mac) |
| --- | --- | --- |
| **Peer destinations** | Labeled tab bar keeping each destination's stack and scroll | iPad adapts tabs to sidebar; Mac uses persistent sidebar for frequent switching |
| **Collection + edit** | Drill down with native back gesture; keep selection and drafts | `NavigationSplitView` side-by-side when comparison matters, keeping source selection visible |
| **Bounded task** | Sheet with semantic Cancel/Done, active field and error above keyboard | Popover, sheet, or window depending on selection dependency |
| **Repeated edits** | Focused edit surface with clear return | Non-blocking inspector following selection; never dim the work |

Use `NavigationStack`, `NavigationSplitView`, and `TabView`. Let backgrounds bleed while controls honor safe areas, keyboards, and bars; never hardcode chrome heights.

**Mid-edit resize (iPadOS):** Narrow a split view mid-edit, then widen it—item identity, unsaved draft, keyboard focus, and path back must all survive. Fresh launches at each size miss this.

## 2. Dynamic Type & Targets

| Text style | iOS size / line (pt) | macOS size / line (pt) |
| --- | --- | --- |
| Large Title | 34 / 41 | 26 / 32 |
| Title 1 · 2 · 3 | 28 / 34 · 22 / 28 · 20 / 25 | 22 / 26 · 17 / 22 · 15 / 20 |
| Headline / Body | 17s / 22 · 17 / 22 | 13b / 16 · 13 / 16 |
| Callout / Subheadline | 16 / 21 · 15 / 20 | 12 / 15 · 11 / 14 |
| Footnote / Caption 1·2 | 13 / 18 · 12 / 16 · 11 / 13 | 10 / 13 · 10 / 13 |

Default Dynamic Type points. Use semantic text styles and scaled metrics—never fixed sizes; stack metadata under labels and let rows grow at accessibility sizes.

- **Targets** ([Apple HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)): **44 × 44 pt** on iOS/iPadOS (44 pt min list row, 16–20 pt margins); **28 × 28 pt** default on macOS (use `controlSize`, not hand-set heights).
- Provide visible, VoiceOver-accessible alternatives to swipe, drag, hover, and long press; verify edge gestures and attached iPad keyboards.

## 3. Materials, Liquid Glass & Identity

- Adopt semantic foregrounds/surfaces and native bar/sheet materials. Reserve Liquid Glass for a distinct floating control or navigation layer; group related controls and **never layer custom glass over native glass**. Verify API availability, bright media underneath, Increase Contrast, Reduce Transparency, and Reduce Motion. For custom surfaces, hold one depth model ([Visual Craft & Motion](visual-craft.md)) aligned to system light.
- Let identity live in the actual work (trace, take list, timeline), not a repeated masthead across devices.

## 4. macOS Windows, Commands & Hybrid Shells

- **Windows:** Separate window (`WindowGroup` / `DocumentGroup`) for independent work; Settings on `⌘,`. Derive minimum/initial sizes from toolbar, sidebar, editor, and essential actions. Check restored sizes (inspector open/closed), collapsed sidebars, resizable dividers, title-bar drag regions, traffic-light clearance, and quieter but discernible inactive selection.
- **Commands:** Menus, shortcuts, and toolbars must resolve the same active document/object and enabled state. Switch between two open documents while a sheet is up: `⌘W`, `Esc`, `Tab`, and text editing must target the right window. Prefer native tables for selection, sorting, and keyboard nav.
- **Hybrid shells (native + WebView):** Assign scroll, focus, shortcuts, accessibility, and unsaved drafts to one clear owner; one keystroke hits one handler (especially inside text fields), and focus moves cleanly into Web content and back.

## 5. Verification

Test sheet cancel with unsaved edits, selection change under an inspector, themes, Dynamic Type extremes, and VoiceOver names/values/traits/order. Report exact build, simulator, or device—browser imitations cannot verify native chrome, command routing, gestures, or VoiceOver.
