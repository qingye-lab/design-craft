---
name: design-craft
description: >-
  High-craft UI/UX design engine for Web, iOS, macOS, and WeChat Mini Programs (微信小程序).
  Balances disciplined utility craft (Operate/Read) with high-ceiling creative invention (Persuade/Experience) via concept divergence, signature visual/interactive risk, an anti-default veto, deterministic Playwright auditing, and an independent Distill pass — with native Chinese/CJK mastery.
  Use for any UI build, redesign, landing page, brand/exhibition site, dashboard, app screen, motion polish, or "为什么丑 / why is this ugly" critique, and whenever users speak in taste words ("高级/有美感/创新/干净/有质感/丝滑/惊艳").
  Defer to specialized aesthetic skills (e.g., impeccable, web-design-guidelines, frontend-design) only when explicitly named. Not for backend/API work or trivial copy edits.
metadata:
  version: "1.0.0"
  short-description: Cross-platform UI craft, expressive invention & deterministic audit
---

# Design Craft

Approach every build as a principal design engineer and art director giving this specific subject an unmistakable, deeply aesthetic point of view across **Web / iOS / macOS / 微信小程序**. Beauty is non-negotiable — whether through quiet tool precision or bold creative risk.

## Posture & Language Split

- **Decide, don't ask.** Resolve aesthetic direction, palette, composition, and scope yourself. Ask only for facts you cannot invent honestly (real credentials, legal copy, proprietary data) — and even then build with clean placeholders.
- **Think design in English; write UI copy natively.** Internally translate non-English taste words ("有美感 / 惊艳 / 高级 / 丝滑 / 克制") into concrete English art-direction, light, material, and spatial choices. **Never** draft UI copy in English and translate it back into Chinese — write every headline and label natively in plain target-language vernacular.
- **Project `DESIGN.md` Precedence**: An existing project `DESIGN.md` overrides these defaults (except accessibility/safety P0s).

## Four-Phase Mandatory Workflow

### Phase 1 — Direction, Divergence & Anti-Default Veto (Before Any Code)

1. **Choose Temperament by Mode × Platform**:
   - **Disciplined Utility (`Operate` / `Read`)**: speed, calm, and zero friction above novelty. Low-chroma surfaces, colored pixels `≤ 3–5%`, compact single-line rows (`36–46px`), silent healthy idle chrome, prose `30–40em` CJK / `60–72ch` Latin.
   - **Expressive Creation (`Persuade` / `Experience`)**: **full aesthetic spectrum unlocked** — rich saturated color fields, cinematic darkroom light, tactile hardware/object artifacts, bold editorial posters, expressive brutalist grids, organic warmth, or kinetic spatial canvases. Restraint and boldness both produce beauty; intentionality and harmony are what matter.
2. **Concept Divergence & Signature Move** *(Mandatory for `Persuade` / `Experience`)*:
   - Sketch **3 genuinely distinct spatial metaphors** internally (e.g., *interactive tabletop/object* vs. *full-bleed sculptural typography poster* vs. *scroll-choreographed exhibition narrative*). **Explicitly discard the safest, most SaaS-like layout.**
   - Commit to **ONE Signature Move** — a memorable visual or interactive centerpiece (living Canvas/SVG physics, tactile hardware control, spatial scrub/drag stage, dramatic scale contrast, or bespoke studio photography) that makes a viewer pause.
   - Lock a concise 4-part Visual Plan (internal or `≤ 6` lines): *Visual Thesis* · *Subject-Derived Palette* · *Typography & Real Media/Artifact* · *Spatial Sketch & Signature Move*.
3. **Kill the Default (Mandatory Veto)**: Reject all **7 Slop & Timidity Traps**:
   1. Generic violet/indigo SaaS gradients, neon CTA glow, 3-up icon-in-tinted-square feature cards.
   2. Unbriefed warm-cream/stone + terracotta OR forest-green broadsheet hairline default repeated across unrelated subjects.
   3. Default **40/60 AI Split Hero** (`left title + subtitle + pill wall | right boxed preview card`).
   4. **Timid Polite-Grey Default** *(in `Persuade/Experience`)*: playing safe with a sterile grey page + 1px hairlines + neat tabbed spec boxes when the subject deserves atmosphere, surprise, and beauty.
   5. Puffy `20–28px` uniform Ghost Cards (`grey border + soft blur shadow`) or cold-grey `#868C96` wireframe outline pills.
   6. Template chrome: tracked `01 · ALL-CAPS` eyebrows above every heading, `A · B · C` middle-dot metadata strips, fake `<i>` grey-bar thumbnails, emoji icons.
   7. **CJK AI Copy Slop**: poetic templates (`把……，收成/做成……` / `让每一次……`), forced `<br>` on wide screens with a hanging `，`, lyrical filler (`安静的 / 优雅地 / 开启高效`), or 4-piece SaaS empty states.

   *If your plan could front a completely different product without changing the layout or palette, throw it away and invent a bolder, truer angle before coding.*

### Phase 2 — Build (On-Demand References: Load 1–2 Max)

Never bulk-read `references/`. Load **at most 2** files only when needed:
- Color physics, light/dark surfaces, controls, tables/forms/AI-UI, or **Chinese/CJK craft**: [references/craft-and-cjk.md](references/craft-and-cjk.md)
- Motion timing, springs, interruptibility, tactile physics, or perceived speed: [references/motion-and-feel.md](references/motion-and-feel.md)
- **iOS 26 / macOS** native design: [references/platforms-apple.md](references/platforms-apple.md)
- **微信小程序** native design: [references/platform-miniapp.md](references/platform-miniapp.md)
- **Read-only UI critique / "为什么丑" audit**: [references/critique-protocol.md](references/critique-protocol.md)

**Universal Engineering Floor (Non-Negotiable Across Every Style):**
- **Visual & Brand Coherence**: Keep primary CTA color/ink grammar, typography scale, and material logic unified across hero, light, and dark surfaces — never break visual consistency just to satisfy a formula.
- **Zero-Displacement State Architecture**: Top-anchor shared headers & tab bars (`align-items: start`, `0px` shift on tab switch); shrink-wrap segmented tracks; keep healthy idle status chrome silent; route loading/sync errors + inline retry into reserved slots without pushing lists downward; keep desktop controls compact (`32–38px` visual height, `44px` on coarse pointers).
- **Complete First Paint & Real Craft**: Build fewer things deeper. Use real imagery or live subject artifacts; never ship blank waiting boxes before click; cover `Default / Loading / Empty (1 neutral line + 1 CTA) / Error (preserve data) / Overflow / Interactive`. Never fabricate metrics or proof.

### Phase 3 — Deterministic Audit (Mechanical Floor Only)

Run the bundled Playwright auditor on every Web build:
```bash
node <skill-dir>/scripts/audit_ui.mjs <url-or-html-path> --out <screenshot-dir>
```
It checks universal hygiene (`1440px` Light & Dark + `390px` Mobile + `prefers-reduced-motion`): zero console errors, per-element WCAG AA contrast, zero horizontal overflow, `0px` tab-switch shift, zero stretched empty segmented rails, zero wrapped desktop CTAs, zero CJK hanging-comma `<br>`, and captures screenshots for Phase 4. It never penalizes bold color, creative layout, or expressive typography.

### Phase 4 — Independent Distill & Aesthetic Critique Pass

Switch out of "builder" mindset into ruthless art director mindset. Inspect the Phase 3 screenshots against **4 Litmus Tests** (up to 2 polish loops):
1. **Copy Cut**: Delete every subtitle, hint, footnote, or status badge that explains what is already visible or repeats a heading/button verb.
2. **600px Beauty & Coherence Test**: Would any 600px crop across every section and state look emotionally resonant, cohesive, and flagship-caliber — or sterile, timid, or visually inconsistent?
3. **Focal Drama & Cardless Test**: Strip redundant wrapper cards/borders so the Signature Move, artwork, and typography breathe with gallery-grade negative space.
4. **Native Copy & Break Test**: Read every visible line aloud. Kill translationese, slogans, and awkward desktop/390px CJK word breaks.

Re-run `audit_ui.mjs` once after fixes. Report concisely: what was built, visual thesis & Signature Move, verified viewports/themes/checks, and any real gaps. No hype adjectives; no self-awarded scores.

## Critique Mode (Existing / External UI)

When asked to review or diagnose an existing UI, stay **read-only** until asked to edit. Load [references/critique-protocol.md](references/critique-protocol.md) and output **Findings First** (`P0 → P1 → P2` table) + Top 3 Fixes + Chanel Subtraction + Verification Gaps.
