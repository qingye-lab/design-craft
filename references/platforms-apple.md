# Apple Native Platforms (iOS / iPadOS & macOS)

Load ONLY when target = **iOS / iPadOS** or **macOS**. Keep brand tokens unified while strictly diverging navigation, density, and hardware chrome. These are platform defaults; an explicit choice by the person overrides one, with its cost stated.

## 1. iOS & iPadOS

- **Thumb Ergonomics & Safe Areas**: Touch floor **`44×44pt`** (`48pt+` rec, gap `≥ 8pt`); margins `16pt` iPhone / `20pt+` iPad (`8pt` grid). On **iPhone**, place primary full-screen actions and Tab Bar in the bottom thumb arc; place modal sheet `Cancel` top-left (`.cancellationAction`) and `Done/Save` top-right (`.confirmationAction`). Bleed backgrounds edge-to-edge while keeping all interactive controls inside Dynamic Island / Home Indicator safe areas. Never hardcode `UIScreen.main.bounds`; adapt to `horizontalSizeClass`.
- **Navigation & Lists (iPhone vs. iPadOS)**:
  - `3–5` top destinations → native **`TabView`** (independent nav stacks per tab, clear labels, system-managed chrome & safe areas — **never hardcode legacy `49pt / 83pt` tab bar heights**).
  - **iPhone (compact)**: bottom `TabView` (supporting floating/minimizing system chrome on iOS 26+). **iPadOS (regular)**: top-anchored `TabView` with `.tabViewStyle(.sidebarAdaptable)` or **`NavigationSplitView`** so navigation scales to wider screens and converts to a sidebar. Never use a hamburger menu or break left-edge interactive swipe-back.
  - Drill-down → `NavigationStack` (`34pt Bold` Large Title collapsing on scroll). Self-contained tasks → model-driven `.sheet(item:)` with detents + grabber. Lists → `.insetGrouped`, `ContentUnavailableView` for empty states, `Button` (never `.onTapGesture`) for VoiceOver parity, visible menu/button fallback for every swipe gesture.
- **Dynamic Type & Semantic Colors**: Never hardcode font sizes (`Body 17pt`, `Large Title 34pt`, `@ScaledMetric` for icons/padding; test up to accessibility sizes). Use Apple's semantic surface hierarchy (`.label`, `.systemBackground` → `.secondarySystemBackground` → `.tertiarySystemBackground`, never Material `#121212`). Shift accent luminance in dark mode.
- **Liquid Glass (iOS / iPadOS 26+)**:
  - Gate with `if #available(iOS 26, *)` + `.ultraThinMaterial` fallback; respect Reduce Transparency & Increase Contrast.
  - **Chrome only** (floating bars, tabs, controls) over solid underlying content — **never stack glass on glass**. Wrap adjacent glass controls in `GlassEffectContainer(spacing:)`; apply `.glassEffect()` last; apply `.interactive()` only to tappable controls; keep toolbar icons monochrome except key CTAs.

## 2. macOS

- **Desktop Posture & Density**: Default native Body is **`13pt` Regular** (`1.4–1.5` LH); traffic lights stay strictly **top-left**. **Inactive Window Desaturation**: background/unfocused windows MUST recede accent selections & controls to neutral grey so they never compete with the active window. On macOS 26+, gate Liquid Glass toolbar/sidebar/floating chrome with `if #available(macOS 26, *)` + material fallback, respecting Reduce Transparency and never stacking glass on glass.
- **Native Scenes & Window Bounds**:
  - Primary workspaces → `WindowGroup` / `DocumentGroup`; Preferences → by default a dedicated **`Settings` (`⌘,`)** scene (do not bury Settings in the sidebar); if the person or product wants settings shown inside the window, do that and keep `⌘,`; floating non-blocking tools → `UtilityWindow` (macOS 15+) or trailing **`.inspector(isPresented:)`** (`200–400pt`, **zero dimming scrim**).
  - For **primary workspace windows**, set the **Window Sizing Triad**: `.frame(minWidth: 600, minHeight: 400)` + `.windowResizability(.contentMinSize)` + `.defaultSize(width: 900, height: 600)` (size `Settings`, `UtilityWindow`, and `MenuBarExtra` proportionally to their content).
- **Shell, Menus & Tables**:
  - Primary navigation → **`NavigationSplitView`** (`180–300pt` translucent vibrancy sidebar; reserve `HSplitView` strictly for equal IDE panes).
  - Multi-column data → native **`Table`** (`.bordered(alternatesRowBackgrounds: true)` is the native macOS exemption to the Web zebra-table ban).
  - Expose every repeatable action in Menu Bar `.commands` with `.keyboardShortcut(...)` + `@FocusedValue`; match right-click context menu verbs/order. Pair sandboxed file URLs with `startAccessingSecurityScopedResource()` + `defer { stop... }`.

## 3. Instant-Reject Cross-Platform Contamination

- Porting iPhone bottom Tab Bar to macOS or forcing it onto iPadOS regular widths; hardcoding fixed tab bar heights; porting hamburger menus or hover-only controls to iOS.
- Glass-on-glass on iOS/iPadOS/macOS 26+; dimming modals for macOS Inspectors; bright custom accents staying lit in unfocused macOS windows; no `⌘,` path to settings, or missing Menu Bar commands; hardcoded font sizes breaking Dynamic Type.

## 4. Native Verification

- Verify with native builds/previews, Simulator, or a real device when available: iPhone compact vs. iPadOS regular navigation, Light & Dark appearance, Dynamic Type accessibility sizes, Reduce Transparency & Reduce Motion, hardware safe areas, and on macOS: inactive window desaturation, `⌘,` Settings, Menu Bar shortcuts, and keyboard focus.
- Reading SwiftUI/UIKit source or inspecting a Web mockup is **not** native verification — disclose explicitly if Simulator, Xcode Preview, or device checks were not run.
