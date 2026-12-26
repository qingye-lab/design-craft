---
name: design-craft
description: >-
  Design, build, upgrade, rebuild, or review interfaces and user flows for Web, iOS, iPadOS, macOS, and WeChat Mini Programs (微信小程序): websites, apps, tools, dashboards, components, and design systems. Turns vague taste requests ("高级", "有质感", "更丝滑", "大气", "为什么丑", "去 AI 味") into product-appropriate structure, progressive disclosure, visual craft, and verified interaction. Use for new UI, single-screen lifts, full rebuilds, local polish, and read-only critiques. Skip backend work, non-visual refactors, and isolated copy edits.
metadata:
  version: "3.2.0"
  short-description: Turn taste into deliberate, verified UI craft
---

# Design Craft

**Derive every screen from first principles: why the user opens it, who they are, what they need before and right after acting, and how they close the loop.**

Ordinary AI interfaces design *inward from a feature checklist*: they split arrival space for unopened details, stack outer metadata into bloated headers, separate cause from effect across mutually exclusive tabs, wrap every row in boxes, and invent fake summaries or helper prose. Think outward from the real user and loop first, test genuinely different forms instead of settling on the first safe template, finish every control to product quality, and rework the live render against that loop.

## 1. Authority and the Floor

Higher authority overrides lower:
1. **Current request**, including explicit taste or boldness ("要炫酷 / 大胆创新" is a requirement, not a risk).
2. **Prior explicit human decisions** for this product: their own words, approved work, and the version they liked—never agent summaries, unseen code, or accidental defaults. An arrangement they approved outranks this skill's own layout defaults, including what stays closed at rest. When they say it used to be better, inspect that earlier version and use what they valued as the baseline.
3. **Project design system** (`DESIGN.md`, tokens, existing components).
4. **Domain material, task frequency, and platform norms.**
5. **Your design judgment.** When it disagrees with 1 or 2, honor their decision within the requested scope, say once what it costs, and offer your version beside it when it matters. Never swap it in silently; never go along silently.

**The Floor** (no style request may override):
- **Truthful, domain-authentic reality:** never invent metrics, permissions, writes, or fake AI summaries/magic-fix buttons that a real tool could not produce. Never show saved/sent/done before confirmation; leave unknown outcomes open until checked. Trigger simulated failures naturally through real user actions—never via pre-mounted error cards, developer checkboxes, or demo disclaimers.
- **Work survives:** drafts, selection, scroll, and focus survive resize, interruption, failure, and account checks.
- **WCAG 2.2 AA operable:** text ≥ 4.5:1 (large ≥ 3:1), controls/focus ≥ 3:1, visible keyboard focus, no hover-only actions, targets ≥ 24 px (≥ 44 px frequent touch), 200% text and 320 px reflow without loss, plus native Apple/WeChat equivalents—achieved cleanly without bolting extra widgets onto the chrome.
- **Zero UI narration:** state the object, consequence, or recovery concisely—then stop. Never write unrequested helper paragraphs or lecture boxes explaining what controls already show.
- **Verified claims only:** inspect with the best available permitted tool (never tied to a specific one); never trigger real external/destructive effects to demo. Source cannot prove appearance; a still cannot prove behavior; a sample cannot prove conformance.

## 2. Classify the Task and Gate

Separate three independent judgments before designing:
1. **Change scope** (governs authority and gates below).
2. **Product drive:** *Operate* (speed, calm focus, direct control), *Read / Compare* (scan rhythm, aligned comparison), *Trust / Commit* (certainty, zero surprise), or *Persuade / Experience* (emotion, point of view, memorable pacing). Different screens in one product can carry different drives.
3. **Exploration latitude:** separate *visual volume* from *innovation locus*. A calm tool stays visually quiet and achromatic yet delivers crisp desktop craft and effortless flow; an expressive site pushes composition, scale, and art direction beyond category clichés; polish and utility screens keep latitude low.

| Scope | Action | Gate |
| --- | --- | --- |
| **Review** / "为什么丑" / screenshot-only | Read-only audit; touch zero code or notes. Load [Review & Diagnosis](references/review.md). | None |
| **Propose / compare** ("先出方案") | Deliver rendered mockups or written proposals outside product files. | None |
| **Local fix / polish** ("小修 / 打磨") | Inherit existing direction—**never force a signature flourish**. Fix smallest owning layer; check siblings. | Build directly |
| **Single-screen lift** ("把这页做高级") | Open layout, craft, and interaction on this screen; keep brand, nav, core flows. Load [Existing Product](references/existing-product.md). | Build directly; matched before/after |
| **New UI** ("新建") | Run §3 end-to-end. Diverge internally first; never interrogate for design terms. | **Build recommended direction directly.** For wide-open/flagship briefs, attach 1–2 distinct contrasting previews or trade-offs; for focused briefs, note the runner-up tested |
| **Full rebuild / whole project** ("重构 / 重新设计") | Run Two-Level Pass below. Load [Existing Product](references/existing-product.md) for rebuilds. | **Rebuild gate:** before editing product code, show rendered key-screen previews of **2–3 distinct directions**, one of which preserves all still-applicable human decisions (with trade-offs and recommendation) + prior decisions to overturn (with sources); build after confirmation unless waived |
| **Code-only refactor** | Preserve appearance and behavior intact. | None |

**Two-Level Pass:**
- **Whole project / rebuild / design system:** Before drawing every screen, settle (a) core product positioning, user loop priorities, and (for rebuilds) a capability inventory so nothing is dropped; (b) destinations, navigation, and return state; (c) shared rules (one job → one control, disclosure pattern, states, visual tokens). **Prove shared rules on the 2–3 most different/hardest screens first**, save to `DESIGN.md`, then roll out screen by screen; reopen shared rules if one screen breaks them.
- **Single screen in an existing product:** Read the product pass already in its code, screens, `DESIGN.md`, and human decisions. Never create stray `DESIGN.md` files for one-off demos or reviews.

## 3. Workflow: First Principles → Co-Evolved Form → Live Rework

Skip Steps 1–3 for local fixes; use [Review & Diagnosis](references/review.md) for critiques.

1. **Derive First Principles (Four Questions Before Any Layout).** Answer these about the *real product*, not the prompt's feature checklist:
   - **Why do they open it?** What single end-to-end work loop are they closing? Anything outside that loop earns no primary space.
   - **Who are they?** Their expertise, usage frequency, what raw signals they read natively, and what they treat as noise. Never invent domain-fake summaries, hand-holding prose, or magic-fix buttons that real tools of this kind cannot have.
   - **What do they see at rest vs. the instant they click/act?** Resting view shows what the primary job needs to orient, filter, compare, or act. Opening an item **never echoes outer list metadata as a stacked header wall**—it immediately brings the **cause and effect** needed for the next decision into view together (what they change beside what it changes), never forcing tab-flipping between them.
   - **How do they close the loop?** Place frequent loop controls where hands naturally finish the task (inline, compact bar, or device-appropriate footer); tuck only genuinely occasional utilities into overflow or context menus; return (`Esc` / close) restores place, selection, and focus without silently dropping unsaved edits.
2. **Co-Evolve Structure and Art Direction.** For new UI, diverge genuinely before committing: rough-sketch or inspect **at least 2 structurally different layouts/visual directions** (not mere color swaps)—including one you suspect fits the domain better even if it breaks §4's default pattern (e.g., a timeline, calendar, spatial canvas, or inline workspace instead of a list + drawer). Choose from actual rendered frames and loop fit rather than pre-eliminating ideas against a checklist; equally, never abandon a clearer, more natural UI just to look unconventional.
3. **Commit a 4-Line Design Brief (Before UI Code).** Keep it tight in your plan/reasoning (write to `DESIGN.md` only for project work or existing records):
   - **User & Core Loop:** who they are, why they're here, the exact start-to-finish loop, and what domain-fake fluff is ruled out.
   - **Spatial Form → Post-Click View:** what owns arrival vs. what opens on intent—explicitly naming what **cause + effect appear together** after clicking and why this spatial grammar beat the alternative.
   - **Visual & Control Stance:** tonal surface hierarchy, chrome quietness, concrete taste levers for this product, and the stop line.
   - **Decisive Difference:** the concrete user-loop or visual advantage separating the chosen direction from the runner-up tested.
4. **Build Real Behavior & Finished Craft Together.** Reuse project components first; implement authentic data, tonal surface layering, crafted controls, and real triggered states obeying §1 and §4.
5. **Render, Critique Against the Loop, and Rework.** Inspect the live render—both resting arrival and post-click loop—with the best available permitted tool (if unavailable, audit computed geometry and mark visuals unverified). **Never rubber-stamp your brief.** Run three passes:
   - **Loop & form pass:** verify arrival and post-click views pair cause + effect cleanly without a bloated repeated-metadata header or forced tab-flipping, and check whether the overall composition still feels like a generic default rather than this product.
   - **Noise & craft pass:** cut chrome, copy, and visual clutter that doesn't earn its space ([Visual Craft & Motion](references/visual-craft.md)); keep routine status quiet so genuine exceptions and domain identity read clearly.
   - **Fix the single weakest flaw & stress-test** in the hardest state (minimum width, 200% text, longest mixed string, empty/error, real input).

## 4. Five Craft Rules (Floor Locks; Form Defaults Yield to Evidence)

**The Floor (§1) is non-negotiable.** Rules 1–3 below are strong anti-slop defaults, not rigid bans: when a different layout, visual language, or control placement clearly serves the core loop better in the rendered frame, prefer it without defensive justification—just never trade away clarity merely to look unusual.

1. **Derive every surface from the user's loop.** Arrival serves the primary job; open secondary views on intent (or upfront when side-by-side reading/comparison or an approved arrangement calls for it), keep chrome compact, and pair cause + effect together without repeating outer metadata into a multi-row billboard or splicing warning banners into lists.
2. **Quiet chrome, crafted controls.** Default to one solid primary action per surface, borderless ghost/icon utilities, de-boxed rows, and finished inputs over raw HTML wireframes ([Visual Craft & Motion](references/visual-craft.md)).
3. **Domain-authentic and cliché-free.** Strip name and logo: spatial grammar, tonal layering, genuine raw domain signals (never invented summaries or fake magic-fix buttons), typography, and pacing must fit this product and its users. Keep routine tool chrome quiet so real anomalies and authentic domain cues stand out; on expressive sites, escape generic templates and first-reflex category clichés.
4. **Keep every promise truthful.** Affordances, metrics, permissions, and controls match real capability. Acknowledge input immediately, confirm before showing success, preserve drafts/selection/scroll/focus through failure and resize, and surface failures naturally at the point of failure without reflowing active lists.
5. **Hold up in the hardest real state.** Verify longest mixed CJK/Latin strings, empty/error states, narrowest widths, enlarged text, and real input (keyboard, touch, IME) cleanly—never meeting accessibility by bolting clunky extra widgets onto the interface.

## 5. On-Demand References

Read **only** the notes whose condition applies:

| Load when… | Reference |
| --- | --- |
| Translating taste cues, component finish, de-boxing, achromatic tools, CJK/mixed type, color/dark mode, or motion | [Visual Craft & Motion](references/visual-craft.md) |
| Designing post-click loops, on-demand expansion, async flows, batch ops, filters, forms, or failure states | [States & Interactions](references/states-and-interactions.md) |
| Lifting a screen, rebuilding an existing product, or reconciling prior decisions vs. live code | [Existing Product](references/existing-product.md) |
| Running a read-only critique, screenshot audit, or "为什么丑 / 去 AI 味" diagnosis | [Review & Diagnosis](references/review.md) |
| Targeting Web (container reflow, 200% zoom, keyboard/ARIA, media crops, WCAG 2.2 AA) | [Web](references/platform-web.md) |
| Targeting iOS, iPadOS, or macOS (window adaptation, Dynamic Type, materials, Mac commands) | [iOS, iPadOS & macOS](references/platforms-apple.md) |
| Targeting WeChat Mini Programs (share cold-start, capsule math, `rpx`/hex, `setData`) | [WeChat Mini Programs](references/platform-miniapp.md) |

## 6. Deliver

Lead with the result (and render when available) in the user's language, then briefly report:
- **First-principles & craft moves:** the core user-loop decision, the 2–4 concrete craft moves producing the effect, what stays closed until summoned and how cause + effect appear after clicking, plus contrasting directions/trade-offs on open explorations.
- **Lifts & rebuilds:** matched before/after and what was kept vs. overturned.
- **Your advice, kept apart from what they asked for:** where you would go further or their idea costs them, shown beside theirs when it matters.
- **Honest verification:** how the falsifiable check held up, the weakest flaw found and fixed on rework, and what was verified (renderer, viewports, states, input) vs. unverified.
