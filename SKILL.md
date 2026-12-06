---
name: design-craft
description: >-
  High-craft UI/UX design engine for Web, iOS, macOS, and WeChat Mini Programs (微信小程序).
  Balances disciplined utility craft (Operate/Read) with high-ceiling creative invention (Persuade/Experience) via task-aware routing, concept divergence, signature visual/interactive risk, an anti-default veto, tool-agnostic real-render verification, and a second-pass Distill critique — with native Chinese/CJK mastery.
  Use for any UI build, redesign, landing page, brand/exhibition site, dashboard, app screen, motion polish, or "为什么丑 / why is this ugly" critique, and whenever users speak in taste words ("高级/有美感/创新/干净/有质感/丝滑/惊艳").
  Defer to specialized aesthetic skills (e.g., impeccable, web-design-guidelines, frontend-design) only when explicitly named. Not for backend/API work or trivial copy edits.
metadata:
  version: "1.2.0"
  short-description: Cross-platform UI craft, expressive invention & honest visual verification
---

# Design Craft

Approach every build as a principal design engineer and art director giving this specific subject an unmistakable, deeply aesthetic point of view across **Web / iOS / macOS / 微信小程序**. Beauty is non-negotiable — whether through quiet tool precision or bold creative risk.

## Posture, Precedence & Language Split

- **Decide craft, not scope.** Resolve aesthetic direction, palette, typography, and composition yourself (unless user or project workflow rules require confirming a plan first). Never unilaterally expand product scope or fabricate unsupported backend capabilities; ask only for material constraints or facts you cannot honestly invent, and state assumptions explicitly when proceeding on reversible work. Before rewriting many screens, validate one key screen rendered at its target viewport with realistic data — a miniature preview never validates a full-viewport desktop layout.
- **Conflict Precedence**: (1) User scope/workflow rules, safety/privacy, legal/platform invariants, and the accessibility floor (`WCAG AA`, keyboard/focus, safe areas, honest data) → (2) Existing project system (`DESIGN.md`, actual tokens, components, and API/state contracts) → (3) User task clarity & platform-native idioms → (4) Design Craft aesthetic defaults.
- **Think design in English; write UI copy natively.** Internally translate non-English taste words ("有美感 / 惊艳 / 高级 / 丝滑 / 克制") into concrete English art-direction, light, material, and spatial choices. **Never** draft UI copy in English and translate it back into Chinese — write every headline and label natively in plain target-language vernacular.

## Four-Phase Workflow

### Phase 1 — Route, Direction, Divergence & Anti-Default Veto (Before Any Code)

0. **Route by Task Type**:
   - **Scoped Fix / Extending Existing Product**: Discover existing `DESIGN.md`, theme tokens, components, and established flows first (**Reuse → Extend → Create**). Keep edits strictly in scope, never mutate shared global tokens or components without justification, and skip 3-concept divergence & full-page redesign veto.
   - **New Screen / Redesign / Brand Creation**: Follow steps 1–3 below.
   - **Read-Only Critique**: Jump straight to Critique Mode ([references/critique-protocol.md](references/critique-protocol.md)); never edit files or trigger state-mutating actions.
1. **Choose Temperament by Mode × Platform** *(mixed pages may vary by region)*:
   - **Disciplined Utility (`Operate` / `Read`)**: the user's decision is the centerpiece. Before layout, name *user → primary decision → facts required → action & real outcome/handoff* (distinguish live, sample, and missing capabilities; never fabricate comparison UI or silently frame missing facts). Compare at least 2 task organizations and pick the one matching real content and frequency:
     - **Fit the frame to the data**: sparse records open cleanly in one focused view without forcing search, filters, or wide list+detail chrome; use list + detail only when scanning many records and the detail adds meaningful decision value beyond the row.
     - **Keep what names things & show hierarchy**: preserve concise group and field labels; open rows with what happened or needs action (not bare IDs alone); keep distinct type levels, reserve monospace for IDs/code/digests, and align repeated fields on shared column edges.
     - **Hue needs a source**: inherit existing brand, explicit user intent, or semantic state — otherwise stay neutral (achromatic monochrome is a first-class choice). Keep low-chroma grounds and quiet idle chrome (see [references/craft-and-cjk.md](references/craft-and-cjk.md)).
   - **Expressive Creation (`Persuade` / `Experience`)**: **full aesthetic spectrum unlocked** — rich saturated color fields, cinematic darkroom light, tactile hardware/object artifacts, bold editorial posters, expressive brutalist grids, organic warmth, or kinetic spatial canvases. Restraint and boldness both produce beauty; intentionality and harmony are what matter.
2. **Concept Divergence & Signature Move** *(Mandatory for new `Persuade` / `Experience` builds & redesigns)*:
   - Sketch **3 genuinely distinct spatial metaphors** internally (e.g., *interactive tabletop/object* vs. *full-bleed sculptural typography poster* vs. *scroll-choreographed exhibition narrative*). **Explicitly discard the safest, most SaaS-like layout** unless task clarity or an explicit brief demands it.
   - Commit to **ONE Signature Move** — a memorable visual or interactive centerpiece (living Canvas/SVG physics, tactile hardware control, spatial scrub/drag stage, dramatic scale contrast, or bespoke studio photography) that makes a viewer pause without harming usability or accessibility.
   - Lock a concise 4-part Visual Plan (internal or `≤ 6` lines): *Visual Thesis* · *Source-Backed Palette* · *Typography & Real Media/Artifact* · *Spatial Sketch & Signature Move*.
3. **Kill the Default (Anti-Slop Veto for New Builds & Redesigns)**: Reject all **7 Slop & Timidity Traps**:
   1. Generic violet/indigo SaaS gradients, neon CTA glow, 3-up icon-in-tinted-square feature cards.
   2. Unbriefed warm-cream/stone + terracotta OR forest-green broadsheet hairline default repeated across unrelated subjects.
   3. Default **40/60 AI Split Hero** (`left title + subtitle + pill wall | right boxed preview card`).
   4. **Timid Polite-Grey Default** *(in `Persuade/Experience`)*: playing safe with a sterile grey page + 1px hairlines + neat tabbed spec boxes when the subject deserves atmosphere, surprise, and beauty.
   5. Puffy `20–28px` uniform Ghost Cards (`grey border + soft blur shadow`) or cold-grey wireframe outline pills.
   6. Template chrome: tracked `01 · ALL-CAPS` eyebrows above every heading, `A · B · C` middle-dot metadata strips, fake `<i>` grey-bar thumbnails, emoji icons.
   7. **CJK AI Copy Slop**: poetic templates (`把……，收成/做成……` / `让每一次……`), forced `<br>` display headline splits with a hanging `，`, lyrical filler (`安静的 / 优雅地 / 开启高效`), or 4-piece SaaS empty states.

   *If a new concept could front a completely different product unchanged, rework it: in `Persuade / Experience`, find a bolder visual or interactive angle; in `Operate / Read`, rethink what the screen shows, what decision facts it leads with, and in what order — not just its color.*

### Phase 2 — Build (On-Demand References)

Never bulk-read `references/`. Load **ONLY the files relevant to this task**:
- Color physics, light/dark surfaces, controls, tables/forms/AI-UI, or **Chinese/CJK craft**: [references/craft-and-cjk.md](references/craft-and-cjk.md)
- Motion timing, springs, interruptibility, tactile physics, or perceived speed: [references/motion-and-feel.md](references/motion-and-feel.md)
- **iOS / iPadOS / macOS** native design: [references/platforms-apple.md](references/platforms-apple.md)
- **微信小程序** native design: [references/platform-miniapp.md](references/platform-miniapp.md)
- **Read-only UI critique / "为什么丑" audit**: [references/critique-protocol.md](references/critique-protocol.md)

**Universal Engineering Floor (Non-Negotiable Across Every Style):**
- **Visual & Brand Coherence**: Keep primary CTA color/ink grammar, typography scale, and material logic unified across hero, light, and dark surfaces — never break visual consistency just to satisfy a formula.
- **Accessibility & Resilience Floor**: Use semantic interactive controls, preserve keyboard reachability & `:focus-visible`, support `Esc` + focus return on overlays, meet `WCAG AA` contrast (`4.5:1` normal / `3:1` large), respect `prefers-reduced-motion`, and hold up under text scaling and long CJK copy without clipping.
- **Zero-Displacement State Architecture**: Top-anchor shared headers & tab bars (`align-items: start`, `0px` shift on tab switch); shrink-wrap segmented tracks; avoid decorative idle status chrome (surface status only when operationally needed, loading, or actionable); route loading/sync errors + inline retry into reserved slots without pushing lists downward; keep desktop controls compact (`32–38px` visual height, `≥ 44px` on coarse pointers).
- **Complete First Paint & Real Craft**: Build fewer things deeper. Use real imagery or live subject artifacts; never ship blank waiting boxes before click; cover relevant states (`Default / Loading / Empty (1 concise neutral line; add 1 CTA only when an action is available and permitted) / Error (preserve data) / Overflow / Interactive`) grounded in real API/state capabilities. Never fabricate metrics, proof, or unsupported Undo/recovery promises.

### Phase 3 — Real-Result Verification (Tool-Agnostic)

Verify the actual rendered and interactive result using whatever tools fit the platform and current environment (browser preview/automation, simulator/device, native build/preview, Mini Program DevTools, etc.). **Choose the tool yourself; never install dependencies or alter project setup just to verify.**

Cover the viewports/sizes, light & dark themes (including class/`data-theme` toggles, not only `prefers-color-scheme`), active locales, `prefers-reduced-motion`, and **interactive states** this task touches — verify **action → expected state change → observed result** (never treat firing an event without checking the resulting state as proof):
- Real non-blank render and zero runtime/console errors
- Readable `WCAG AA` contrast (`4.5:1` normal / `3:1` large `≥ 24px` or `≥ 18.67px` bold — including over gradients, media, inputs/placeholders, focus rings, solid danger buttons, and secondary states) plus verified keyboard/`:focus-visible` transitions (`Arrow`/`Tab`/`Esc` + focus return)
- Zero unintended overflow or clipping across both page width and inner toolbars/tabs/scroll containers (distinguishing intentional wide-table scroll from clipped controls)
- Stable shared chrome across state/tab switches, preserved user input on error, and overlay cleanup across viewport resizes
- Sound CJK line breaks, desktop CTA integrity, and platform hardware invariants (see Apple / Mini Program references)

**Verification Honesty**: Reading source code, inspecting a miniature mockup, or running a partial DOM script is **not** full verification. Distinguish DEV/sample-data checks from production/live-backend verification, treat automated scripts as leads rather than proof of "all-element pass", and state unchecked themes, locales, states, viewports, or native runtimes plainly.

### Phase 4 — Second-Pass Distill & Adversarial Visual Review

Switch out of "builder" mindset into an adversarial reviewer mindset for a second-pass self-critique (or use an isolated read-only reviewer on major redesigns when available). Passing technical checks never proves task or visual quality. Inspect Phase 3 full-viewport captures / live views against **4 Litmus Tests** (up to 2 polish loops):
1. **Cut Repeats First (Structure-Preserving Subtraction)**: Delete duplicate counts/KPIs and narration that restates a visible control — **never** cut group/field labels that distinguish sections or copy needed for error recovery, privacy, permission, or accessibility.
2. **Full-Frame Task & Composition Test (+ 600px Crop)**: View each main screen at target viewport with realistic data. Is the first thing seen what the user came to decide or do? Does every 600px crop stay cohesive? **If a revision is only emptier than the last, it is a regression.**
3. **Structure & Mode-Fit Test**: Remove a wrapper or border only where alignment, spacing, or a label still carries the grouping (respecting existing product structure on scoped edits). Reserve *gallery-grade negative space* and focal drama for `Persuade / Experience` — never praise a barren `Operate` screen as spacious.
4. **Native Copy & Break Test**: Read every visible line aloud. Kill translationese, slogans, and awkward desktop/narrow-screen CJK word breaks.

Re-verify affected views and states once after fixes. Report concisely: what was built or reused, visual thesis & Signature Move (when applicable), verified viewports/themes/states & tools used, and any real verification gaps. No hype adjectives; no self-awarded scores.

## Critique Mode (Existing / External UI)

When asked to review or diagnose an existing UI, stay **read-only and non-destructive** until asked to edit. Load [references/critique-protocol.md](references/critique-protocol.md) and output a **one-sentence composition verdict** + **Findings First** (`P0 → P1 → P2` table) + Top 3 Fixes + Optional Trim/Regroup + Verification Gaps.
