# Visual Craft & Motion

Load when translating taste cues, refining component finish, de-boxing interfaces, calming tool palettes, setting CJK/mixed type, calibrating dark mode, or building custom motion.

## 1. Contextual Taste Translation & Escaping Category Clichés

Never map taste words ("高级", "有质感", "大气", "克制", "更丝滑", "大胆") to a fixed CSS recipe. Even for one brand—a print studio asking for "refined"—the **exhibition opening** may enlarge two crossing woodcut wings until the white slit cuts diagonally across the frame, while the **edition shop** must show all four paper margins at matched scale so buyers can compare sheet sizes.

Decode cues through **Product Drive** onto concrete levers (tonal layering, chrome quietness, component finish, type, motion), state a **Stop Line**, and on expressive surfaces explicitly break the category's first visual reflex (e.g., instead of defaulting every craft/editorial page to the same beige-paper + red-line + boxed-pricing layout, test stark high-contrast monochrome, dramatic scale bleeds, or open gallery pacing):

| Cue | **Operate** (tools, debuggers, queues) | **Read / Compare** (docs, editorial, catalogs) | **Persuade / Experience** (launches, portfolios) |
| --- | --- | --- | --- |
| **"有质感"** | Subtle tonal surface layering (tinted app chrome framing a crisp workspace, never sterile flat `#FFF` grids), 90% achromatic palette, syntax-colored domain data, tabular numerals, 0 ms key feel. *Stop:* zero glossy bevels, rainbow status soup, or wallpaper. | Clean neutral ground, crisp type contrast, honest imagery. *Stop:* no floating glass or card cages around prose. | Confident spatial silence, bespoke unboxed controls, strong scale tension, calibrated depth. *Stop:* one signature language, not five stacked effects. |
| **"高级"** | Resting screen owns the core stream; de-box repeated rows; whisper-quiet ghost/icon utilities; tight proportions; accent ≤ 10% area. | 3–4× display-to-body jump, disciplined measure, generous margins, zero helper prose. | Full-bleed focal mass, asymmetric rhythm, real subject craft, invisible controls, zero narrating copy. |
| **"大胆 / 创新"** | Rethink interaction economy: direct inline controls, clean slide-over drawers, immediate domain visuals, zero wasted chrome. | Unconventional layout grammar (marginalia, shared axis, typographic index) keeping legibility. | Break hero+3-cards and category stereotypes: monumental typography, dramatic contrast shifts, choreographed motion with still-frame integrity. |

Lock concrete knobs before coding (density, tonal surface tiers, chrome quietness, typographic voice, accent budget, depth model); reverse-translate them in plain words on delivery.

## 2. Crafted Controls, De-Boxing & Zero Narration

The fastest way an AI interface looks "cheap" or "prototype-like" is heavy, loud chrome repeated across the screen (treat these as strong defaults—override when rendered evidence proves a better fit for the domain):
- **De-box repeated rows & calm routine status:** In lists and tables, avoid wrapping every row's status (`成功`, `挂起`), type, or tag in a bordered/filled pill box—18 boxed badges turn a clean view into visual static. Keep routine/healthy status chrome in **quiet neutral graphite** (or a faint muted dot) so genuine exceptions (muted amber or crimson) stand out effortlessly without rainbow clutter. Authentic domain identity (brand marks, media, meaningful card/data cues) is welcome when it aids recognition without competing with anomalies. Skip colored left stripes that merely repeat an already visible status text.
- **No giant colored alert / tutorial boxes:** Avoid bulky pink/yellow bordered callout cards with multi-line cause-and-fix prose above a workspace. Communicate failure concisely at the exact point of failure: a crisp 1-line inline bar with a compact action, a highlight on the offending field, or clean diagnostic detail where the result appears.
- **Action weight ladder:** Give **one** primary commit action per surface/panel a solid fill (prefer crisp ink/charcoal or a refined brand tone over generic `#2563EB` default blue). Keep utility actions (`复制`, `格式化`, `清空`, `重置`) as **borderless ghost or icon buttons** with generous hit area (≥ 28–32 px desktop, ≥ 44 px touch), placing primary, secondary, and destructive actions where frequency and device ergonomics warrant (inline, bottom bar, or overflow) rather than forcing everything into a top menu.
- **Crafted inputs over wireframe HTML:** Replace raw browser `<input type="range">`, stiff 1 px rectangular tab cages, bordered `<textarea>` boxes for editorial canvases, and dashed developer checkboxes:
  - *Sliders:* 1–2 px hairline track + understated 10–12 px thumb; click track, press arrow keys, or click the numeric readout to type/step.
  - *Tabs & toggles:* crisp underline indicators, bare typographic weight shifts, or subtle borderless fills over hard rectangular cages.
  - *Editing & code surfaces:* keep specimen/writing canvases open and unboxed; give code/JSON payloads real semantic syntax coloring and clean monospace formatting, never plain monochrome `<textarea>` dumps.
- **Cut decorative narration:** Skip habitual `01 / ENGLISH EYEBROW` stacks, unrequested "how-to-use" side paragraphs, and boilerplate footer disclaimers (enforcing §1's Floor).
- **Control proportions & optical alignment:** Starting proportions: compact desktop controls ~28–30 px tall, 9–12 px horizontal padding, 13 px text; 40–44 px for touch or singular primary commits. Keep siblings on one height and baseline (deduct border width from padding), optically nudge asymmetric glyphs (triangles, arrows, icons beside Han), match icon stroke (~1.5 px at 16 px) to text ink, and keep nested radii concentric (`inner = max(2px, outer − inset)`).

## 3. Typography, CJK & Color Craft

- **Han + Latin balance:** Inspect real mixed strings (`同步至 iCloud，剩余 12 个文件`) in the *actual* painted fallback font. Match visible stroke weight across Han, Latin, and icons; on Windows, `Microsoft YaHei` lacks weight `500` (collapses to `400`).
- **Chinese reading rhythm:** Sustained prose: **30–40 full-width chars/line**, **1.65–1.85 line-height** (~1.7 default); UI labels 1.35–1.5; body `letter-spacing: 0`. Follow [CLREQ](https://www.w3.org/TR/clreq/): no opening punctuation at line end, no closing marks at line start, paired ellipses/dashes, no stranded single chars, units attached to numbers; full-width punctuation in Chinese prose, half-width in code/numbers.
- **Display & numbers:** Break display titles on meaning; in bilingual titles ("弦外 / Overtone"), size down or omit a tall slash that overpowers lowercase Latin. Use `font-variant-numeric: tabular-nums` on every live, summed, or column-aligned number (`09:59 → 10:00`, `−9.8 → 100.0`); reserve monospace for code, paths, and IDs.
- **Perceptual color & tonal layering:** Reason in OKLCH; emit hex where required (e.g., WeChat WebViews). Slightly hue-tint neutrals; on desktop tools separate app shell / recessed toolbar (`#F5F5F4` / `#F6F6F7`) from crisp primary canvas (`#FFFFFF`) and floating drawer surfaces instead of painting everything flat `#FFFFFF` with harsh grid lines. Watch muted gray: `#777` on `#FFF` is **4.48:1 (fails AA)** and **4.18:1** on `#F7F7F7` (`#6C6C6C` reaches 4.90:1). Measure on the *composited* surface; never round up. Brand accent **≤ 10% area**; verify hierarchy in grayscale.
- **Dark mode & depth:** Step raised dark tiers +3–4% lightness with faint top hairlines (6–10% white), trimming accent chroma slightly. Hold one depth model per product: `line` (1 px hairlines + tonal steps; soft tinted shadows reserved for floating overlays/drawers), `soft` (delicate ink ring + low-spread tinted shadows), or `material` (`soft` + directional top highlight + subtle press). Tint shadows with dark neutral ink, never `#000`.

## 4. Frequency-Aware, Interruptible Motion

Prefer native host motion and the project's motion language. For custom transitions:
- **Frequency Rule:** Typing, focus, instant search, `⌘K`, and list arrow traversal get **0 ms** delay.
- **Timing & curves:** Press ≤ 90–100 ms; hover/toggle 120–160 ms; menus/popovers 160–200 ms (exit ~65%); sheets/drawers 220–320 ms; direct manipulation tracks 1:1 with spring release (response ≈ 0.35 s, damping 0.8–0.9); rare expressive reveal ≤ 600 ms with legible still frame and immediate input. Use `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.65, 0, .35, 1)`; animate `transform` and `opacity`.
- **Continuity & interruption:** Originate overlays from trigger or edge. Update changing numbers directly rather than crossfading ghosts. Reversing a drawer at 50% turns back cleanly without stale callbacks hiding a reopened layer. Pointer hover never steals keyboard selection. Under `prefers-reduced-motion: reduce`, remove travel/parallax/bounce/loops while keeping state and focus independent of animation-end events.
