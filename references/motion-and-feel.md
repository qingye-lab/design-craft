# Motion, Tactile Feel & Perceived Speed

Load ONLY when designing, tuning, or auditing animations, transitions, gestures, or perceived speed. Philosophy grounded in Emil Kowalski & Rauno Freiberg's interaction engineering.

## 1. Perceived Speed Before Motion

- **Thresholds**: `< 100ms` (press `< 50ms`) feels direct · `< 400ms` sustains flow · `1–10s` needs geometry-matched Skeleton Screen (zero CLS) or determinate progress · `> 10s` runs async with cancel.
- **Zero-Wait Mechanics**: Use **Optimistic UI** (`0ms` local reflection, clean rollback on failure), **SWR** (cached paint at `0ms` + background refresh), **Prefetch on Intent** (`80ms` hover dwell or `pointerdown`), and **Animate the Result, Not the Wait**.

## 2. Frequency-Gating Matrix (Check Before Animating Anything)

| Daily Frequency | Surfaces | Rule |
| --- | --- | --- |
| **100+ / day** | Shortcuts, `⌘K` palette, core nav, theme toggle, focus jumps | **`0ms` — no animation by default** |
| **Tens / day** | Hover states, list nav, toggles, consecutive warm tooltips | **None or micro-only** (`100–160ms`; warm tooltips `[data-instant]` = `0ms`) |
| **Occasional** | Modals, drawers, toasts, popovers, accordions | **Tweens `< 300ms`** (rare calm toast/sheet up to `350–400ms`; springs `0.3–0.4s`) |
| **Rare / First-run** | Single choreographed hero entrance, completion peak | **Delight budget** (`≤ 600ms` total; never blocks input) |

## 3. Curves, Physics & Hard Bans

- **Custom Easing Tokens** (never leave weak CSS defaults):
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` — entrances & exits
  - `--ease-expo: cubic-bezier(0.16, 1, 0.3, 1)` — larger editorial reveals
  - `--ease-in-out: cubic-bezier(0.76, 0, 0.24, 1)` — on-screen A → B travel
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` — drawers & sheets
  - `linear` — constant motion ONLY (progress bars, spinners, hold-to-confirm fill).
- **Duration & Asymmetry**: Press feedback `100–160ms` (`:active { transform: scale(0.97) }`, range `0.95–0.98`); popovers `125–200ms`; drawers/toasts `200–300ms`. **Exit = `60–70%` of enter.** Stagger `30–80ms` (max 4 steps, never blocks clickability).
- **Springs & Expressive Physics**: Default critically damped (`SwiftUI .spring(duration: 0.35, bounce: 0)` / Web Motion `{ type: "spring", visualDuration: 0.35, bounce: 0 }`) for **utility UI**. On expressive surfaces (tactile objects, interactive canvases, playful controls, momentum flicks), or any surface where the person asks for that character, lively spring bounce (`0.12–0.28`), pointer-reactive parallax/lighting, or real-time physics canvases are encouraged — as long as motion stays interruptible, GPU-smooth, and `prefers-reduced-motion` gated. Swipe-to-dismiss requires velocity threshold (`> 110 px/s`) + boundary rubber-banding.
- **Hard Bans**:
  - **Ban `ease-in`** on interactive UI (feels sluggish at start).
  - **Ban `scale(0)`** on popovers/menus (start from `scale(0.94–0.97)` + `opacity: 0`, `transform-origin` anchored to trigger; exit along entry edge).
  - **Ban `transition: all`** and **ban `@keyframes` on reversible interactive toggles** (restarts from 0 mid-flight instead of reversing cleanly — use CSS `transition`, WAAPI, or springs; continuous ambient loops like shimmer/spinners exempt when reduced-motion gated).
  - Animate GPU-composited props only (`transform`, `opacity`, `clip-path`). Never mutate inherited CSS vars on a container during drag (set `element.style.transform` directly). Keep `filter: blur() ≤ 20px`. Give nested hover submenus `80–180ms` safe-triangle grace.
  - Under `prefers-reduced-motion: reduce`, remove travel/zoom and keep subtle opacity (`160–200ms linear`).

## 4. Feel Verification

Scrub at **10%–25% speed** (e.g., DevTools Animations panel, iOS Simulator Slow Animations, or a slow-mo toggle) to catch crossfade ghosts and wrong origins; spam-click mid-flight to verify smooth reversal; verify `prefers-reduced-motion` and `@media (hover: hover)` touch hygiene.
