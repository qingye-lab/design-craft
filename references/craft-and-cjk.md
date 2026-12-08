# Visual Craft, CJK Mastery, Controls & Dense UI

Load ONLY when designing visual systems, CJK typography/copy, interactive controls, tables, forms, charts, or AI-native UI.

Every number and recipe here is a starting default. What the person asked for and the project's own system override it.

## 1. Color Physics & Surface Craft

- **OKLCH Hue Shifting**: Never build tints/shades by lightness alone (light yellows turn muddy; light greens turn grey). Shift lighter tints slightly toward **yellow/cyan** and deeper shades toward **blue/violet**.
- **Hue Source & Chroma** (what to propose by default; when the person asks for something richer or louder, follow the ask):
  - *Tools and reading, absent other direction*: **hue must earn a source** (existing brand, explicit user intent, or semantic status) — otherwise stay neutral (achromatic monochrome is a first-class choice; never invent an accent color from a project name). As situational heuristics, keep near-white grounds (`L 0.96–0.99`) and dark grounds (`L 0.11–0.19`) at `C ≤ 0.015`, and keep peak chroma accents restrained (`~3–5%` of pixels).
  - *Marketing and showcase, or any surface where it is asked for*: **saturated color-field grounds, rich film/lacquer darkrooms, and bold color blocking are fully unlocked** whenever color harmony and WCAG AA contrast hold.
- **Coherent Dual-Theme Craft**:
  - Separate small accent *text*, focus rings, and carets (which must lift in dark mode for AA readability / `≥ 3:1` non-text visibility) from solid brand and destructive *CTA fills* so primary and danger buttons pass AA across light, dark, and hero surfaces.
  - *Light surfaces*: Ban muddy Ghost Cards (`grey border + wide soft blur`). Separate layers via tonal steps, architectural `1px` hairlines, dramatic color blocks, or crisp optical micro-edges (`0 0 0 1px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)`). By default keep layered drop shadows for floating overlays.
  - *Dark surfaces*: Elevate with lighter surface steps + subtle **1px top specular rim** (`inset 0 1px 0 rgba(255,255,255,0.07)`) and off-white ink (`#E6E8E6–#EEF0F2`, never raw `#FFF` on `#000` on Web; on iOS follow Apple semantic tokens). Add `inset 0 0 0 1px rgba(0,0,0,0.08)` on light-edge media.
- **Shape & Radius Lock**: Commit to ONE coherent geometry system per project (editorial sharp `0–4px`, precision tools `6–12px`, tactile/playful `14–24px`, or sculptural pills). Nested corners obey `innerRadius = max(0, outerRadius - padding)`.

## 2. Chinese / CJK Typography & Native Copy Craft

- **Weight & Metric Discipline**: Use **`400 Regular` / `500 Medium` / `600 Semibold`** for Hanzi (avoid `300` hairline fracture and `900` solid ink blotches). CJK prose needs **`1.65–1.85` line-height** (`1.75–1.85` long-form; `1.35–1.5` UI chrome) and **`30–40em` measure** on desktop (`560–640px` @16px). Never `text-align: justify` or `word-break: keep-all` on Chinese; use `overflow-wrap: break-word` on prose and reserve `text-wrap: balance` for short headings/display lines.
- **CJK-Latin Pairing & Optical Craft**: Pair CJK sans/serif (`PingFang SC / HarmonyOS Sans SC / Noto Sans SC / Songti SC / Noto Serif SC`) with a matched-proportion Latin display/text face, and set `font-variant-numeric: tabular-nums` on every number, date, and metric. Pull oversized display `O/C/A/T/W` left `-0.04em`; nudge `▶` right `+1–2px`; trim button padding `2–4px` on the icon side.
- **Anti-Slop Chinese Copy Laws**:
  - **No forced `<br>` poetic splits on wide display headlines**: Let headlines sit on 1 line when space permits. When manually splitting a CJK display headline, **never end line 1 with a hanging comma (`，`) before `<br>`** — use the line break or whitespace for pause. Keep key compound nouns intact on narrow mobile screens.
  - **Kill AI slogans & lyrical filler**: Ban `把……，收成/做成……`, `让每一次……，都……`, `一句……进去，一页……出来`, and hollow mood adjectives (`安静的 / 优雅地 / 沉浸式 / 赋能 / 开启高效`). Write concrete, evocative native Chinese.
  - **Zero narration**: Never place subtitles or helper captions explaining what the user can already see or what the adjacent button already states.

## 3. Tactile Controls & Zero-Displacement State Containers

- **4-Tier Button Grammar**: `Primary` (solid brand fill, max 1 per view/region) · `Secondary` (hue-matched soft tonal fill or raised surface; avoid reusing cold-grey form-input outlines unless hairline borders are the product's chosen style) · `Ghost` (text + hover tint) · `Destructive` (red text/ghost in lists & settings; solid red ONLY inside final L4 confirmation dialog).
- **Control Sizing & Segmented Tracks**: Use the project's control heights; only where none exist, start around **`28–38px`** on desktop (`≥ 44px` on `@media (pointer: coarse)`). Shrink-wrap segmented tracks (`display: inline-flex; width: max-content; max-width: 100%`) with zero empty trailing rail.
- **State Stability & Quiet Idle Defaults**:
  - Top-anchor shared headers & tab bars (`align-items: start`); keep per-tab controls inside the tab's stage; headers own their `border-bottom` permanently.
  - **Quiet idle state**: Avoid decorative "all systems normal" noise — leave status slots quiet unless operational status is genuinely needed, loading is active, unresolved errors need action (in a reserved slot with `0px` list displacement), or a brief self-clearing recovery confirmation applies.
  - **Empty State**: **`1` concise neutral line; add `1` CTA only when a real action is available and permitted** (avoid barren void without stretching empty containers).
- **Settings & Dialog Rows**: one item per row, name on the left, its control or actions on the right; no title, description, or footer that restates what the rows already say. A dense tool takes its sizes from what it already uses, merged into a few steps.
- **Data-Fit Layout Selection**: Choose single-column open view, inline expansion, progressive disclosure, or list + detail by task frequency, typical record count, and whether detail adds real decision value beyond the row. Never duplicate the same counts across multiple zones just to fill canvas space.
- **L0–L4 Overlay Ladder**: `L0 Inline/Reserved Slot` → `L1 Global Top Banner (outside lists)` → `L2 Toast (5s Undo) / Drawer` → `L3 Form Dialog` → `L4 AlertDialog` (irreversible only). Prefer **Undo over Confirm** (only when state/API genuinely supports reversible undo).

## 4. Tables, Forms, Data Viz & AI-Native UI

- **Tables**: Left-align text, **right-align numbers/dates/currencies** (`tabular-nums`), matching header alignment. Keep concise tags in a dedicated single-line column (typical compact row height `36–46px`) and anchor repeated timestamps/statuses on shared column edges so variable-width badges never misalign columns. Remove empty trailing action columns so the final column sits **flush right**. No heavy Web zebra striping (`1px` horizontal rules only).
- **Forms**: Single-column (`max-width: 640–740px`), labels above inputs, WCAG 1.4.11 `≥ 3:1` input boundaries + `:focus-visible`. Validate on blur/submit, clear errors on input, never wipe user input on failure. Mark only the minority (`选填`).
- **Data Viz**: Max 1 lead KPI (`≥ 1.3×` siblings), `≤ 4` hues (Small Multiples for `5+` series), direct labels over distant legends, bars from `Y = 0`, avoid smooth cubic splines on discrete analytical data and pie/donut charts `> 4` slices.
- **AI-Native UI**: Pause auto-scroll on upward scroll + `回到底部`; collapse tool calls into 1 expandable user-verb line; cite verified tool outputs separately from inference; provide direct follow-up actions (`应用` / `复制` / `重试`) and 3–4 realistic starter prompts.
- **Web Resilience**: Native `<dialog>` (`Esc` + focus return + `overscroll-behavior: contain`), `⌘K` at `0ms`, `@container` where panels adapt, `@media (hover: hover) and (pointer: fine)` for hover-only effects, `min-width: 0` on flex/grid children, `color-scheme` + `theme-color`, `@media print` light tokens.
