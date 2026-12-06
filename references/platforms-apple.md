# Apple Native Platforms (iOS 26 / iPadOS & macOS)

Load ONLY when target = **iOS / iPadOS** or **macOS**. Coordinate with `swiftui-expert-skill` when writing deep SwiftUI code; keep brand tokens unified while strictly diverging navigation, density, and hardware chrome.

## 1. iOS 26 & iPadOS

- **Thumb Ergonomics & Safe Areas**: Touch floor **`44×44pt`** (`48pt+` rec, gap `≥ 8pt`); margins `16pt` iPhone / `20pt+` iPad (`8pt` grid). Place primary full-screen actions & Tab Bar in bottom thumb arc; place modal sheet `Cancel` top-left (`.cancellationAction`) and `Done/Save` top-right (`.confirmationAction`). Bleed backgrounds edge-to-edge while keeping all interactive controls inside Dynamic Island / Home Indicator safe areas. Never hardcode `UIScreen.main.bounds`; adapt to `horizontalSizeClass`.
- **Navigation & Lists**:
  - `3–5` top destinations → native **Tab Bar** (`49pt` / `83pt` w/ Home Indicator, always-visible labels, independent nav stacks per tab). Never use a hamburger menu or break left-edge interactive swipe-back.
  - Drill-down → `NavigationStack` (`34pt Bold` Large Title collapsing on scroll). Self-contained tasks → model-driven `.sheet(item:)` with detents + grabber. Lists → `.insetGrouped`, `ContentUnavailableView` for empty states, `Button` (never `.onTapGesture`) for VoiceOver parity, visible menu/button fallback for every swipe gesture.
- **Dynamic Type & Semantic Colors**: Never hardcode font sizes (`Body 17pt`, `Large Title 34pt`, `@ScaledMetric` for icons/padding; test up to accessibility sizes). Use Apple semantic tokens (`.label`, `.systemBackground` Dark `#000000` → `#1C1C1E` → `#2C2C2E`, never Material `#121212`). Shift accent luminance in dark mode.
- **Liquid Glass (iOS 26+)**:
  - Gate with `if #available(iOS 26, *)` + `.ultraThinMaterial` fallback; respect Reduce Transparency & Increase Contrast.
  - **Chrome only** (floating bars, tabs, controls) over solid underlying content — **never stack glass on glass**. Wrap adjacent glass controls in `GlassEffectContainer(spacing:)`; apply `.glassEffect()` last; apply `.interactive()` only to tappable controls; keep toolbar icons monochrome except key CTAs.

## 2. macOS

- **Desktop Posture & Density**: Default native Body is **`13pt` Regular** (`1.4–1.5` LH); traffic lights stay strictly **top-left**. **Inactive Window Desaturation**: background/unfocused windows MUST recede accent selections & controls to neutral grey so they never compete with the active window.
- **Native Scenes & Window Bounds**:
  - Primary workspaces → `WindowGroup` / `DocumentGroup`; Preferences → dedicated **`Settings` (`⌘,`)** scene (never bury Settings in the sidebar); floating non-blocking tools → `UtilityWindow` (macOS 15+) or trailing **`.inspector(isPresented:)`** (`200–400pt`, **zero dimming scrim**).
  - Always set the **Window Sizing Triad**: `.frame(minWidth: 600, minHeight: 400)` + `.windowResizability(.contentMinSize)` + `.defaultSize(width: 900, height: 600)`.
- **Shell, Menus & Tables**:
  - Primary navigation → **`NavigationSplitView`** (`180–300pt` translucent vibrancy sidebar; reserve `HSplitView` strictly for equal IDE panes).
  - Multi-column data → native **`Table`** (`.bordered(alternatesRowBackgrounds: true)` is the native macOS exemption to the Web zebra-table ban).
  - Expose every repeatable action in Menu Bar `.commands` with `.keyboardShortcut(...)` + `@FocusedValue`; match right-click context menu verbs/order. Pair sandboxed file URLs with `startAccessingSecurityScopedResource()` + `defer { stop... }`.

## 3. Instant-Reject Cross-Platform Contamination

- Porting iPhone bottom Tab Bar to macOS, or hamburger menus / hover-only controls to iOS.
- Glass-on-glass on iOS 26; dimming modals for macOS Inspectors; bright custom accents staying lit in unfocused macOS windows; missing `Settings (⌘,)` or Menu Bar commands; hardcoded font sizes breaking Dynamic Type.
