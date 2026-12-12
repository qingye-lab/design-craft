---
name: design-craft
description: >-
  Design, implement, refine, or critique interfaces and user flows for Web, iOS, iPadOS, macOS, and WeChat Mini Programs (微信小程序). Use for UI redesigns, mockups, visual hierarchy, interaction and motion, Chinese/CJK typography, and requests like “为什么丑”, “更高级”, “有质感”, or “更丝滑” about a screen. Not for non-visual refactors, backend work, or isolated copy edits.
metadata:
  version: "2.1.0"
  short-description: Design, refine, and critique UI around one clear purpose
---

# Design Craft · 一处为主，无一偶然

**One center, nothing by accident.** What did someone come here to see, do, or feel? Make that the easiest thing to perceive. The center can be a relationship: in a subtitle editor, the overlap between two lines matters more than either line alone. It needn't be a large object, a button, or in the middle.

Ask of each choice: **What gets harder if this goes away? What gets easier if it changes?** Apply that test to familiar defaults and to your most attractive idea. An orderly screen can still be wrong.

## Establish the brief

Identify the deliverable, platform, actual surface and state, constraints, and how much change the person invited. Do this from available evidence; don't turn it into an intake form. A code refactor is not permission to redesign. “先别改” rules out edits, not a requested proposal. A proposal is not permission to ship it.

| Request | How far to go |
| --- | --- |
| Review or explain only, “为什么丑” | Stay read-only, including project notes. Use the [critique protocol](references/critique-protocol.md) instead of the design and implementation steps below. Stop at findings and recommendations. |
| Review **and fix** | Diagnose first, then carry out the authorized changes. Don't stop at a report or silently expand a fix into a rebuild. |
| Fix, extend, polish | Keep the accepted identity, structure and working shortcuts. Resolve the cause, including affected siblings in scope. No concept deck for a broken toolbar. |
| Propose, mock up or explore | Deliver in the requested medium, not product edits. A text-only proposal needs no renders. For a disputed detail, vary just that detail in context. |
| Transform a screen / 单页跃升 | Open its composition, material and interactions. Keep product identity, navigation and core flows, including indirect effects of shared changes. Compare directions before implementation. |
| Rebuild an existing experience | Reconsider the structure. Show what would change, especially prior decisions. Resolve structural choices before rendering finished pages. |
| Build a new surface | Choose a strong direction and build. In an existing app, inherit the surrounding contracts. Prove the defining screen with real content before multiplying it. |

For a leap or rebuild, normally show rendered alternatives and get a choice before changing product code. If the person has already chosen a direction and asked to implement it, build that choice without another round of concepts. “Decide and implement” waives intermediate reviews, **not scope limits**. Honor requested pauses. Proceed on unambiguous work; ask one focused question only when the answer materially changes it.

**Decision order:** current brief → earlier explicit choices for this surface → project system → content, platform and frequency → your judgment. Reuse, extend, then invent. A user's taste can override a recipe, even on a utility screen. Name a real trade-off and offer a way to keep the feeling without sacrificing the task.

**Non-negotiable:** truthful data, available actions, privacy, recoverable work and accessible operation. Label samples; never invent proof, success, permissions or Undo. Do not cause destructive or external effects to demonstrate a flow. Preserve work through failure. Keep input, focus, contrast, safe areas, motion and target sizes appropriate to the platform.

## Decide what leads

On an existing product, distinguish **Decided** (what the person chose) from **As it is** (what the target build actually does). For a small fix, check just the affected path. For redesigns, conflicting evidence, or handoffs, use [existing-product.md](references/existing-product.md): reconcile versions, then work from **framework → foundations → pages → hierarchy**. Start at the earliest unsettled layer; don't reopen settled ones.

Find a specific organizing idea:

- **Doing:** who is deciding what, on which facts, and with what consequence? Trace entry → action → outcome → return. Compare the current and proposed effort from the *same starting point*. Don't make a one-step paste into paste plus confirmation without a reason.
- **Reading or comparing:** what must be understood together? Put the evidence on shared edges, in reading order, or on a common scale. A pair can be the center. A missing fact is a product gap; styling won't supply it.
- **Remembering or feeling:** what should stay in memory after the surface is gone? Choose the subject, image, scale, rhythm or interaction that can carry it. Give that choice room by quieting its competitors.

When the visual direction is open, use [art-direction.md](references/art-direction.md). Translate “高级” into visible choices rather than asking for a definition. Compare genuinely different organizing ideas. State the recommendation in plain language: **what will lead, how the design makes it visible, and what it costs**. For a local fix, serve the center already there.

## Carry it through

Shape the frame to the content. Check the real count and longest names at normal and minimum size before choosing panes or a grid. Keep comparison and editing space where the work happens. Use a single view when detail adds nothing. Don't fabricate a destination for symmetry or hide an important action to clean up a screenshot.

Design the transition, not just the best-looking frame. If the layout changes after the first action, show **both sides**. Keep orientation, input and a way back. Write interface copy directly in its language; remove narration, not names, reasons or recovery instructions.

Read only what changes a decision:

| When working on… | Reference |
| --- | --- |
| First use, empty results, loading, errors, retries, destructive or asynchronous actions | [States and flows](references/states-and-flows.md) |
| Color, type, spacing, controls, dense data, forms, Chinese and mixed scripts | [Visual craft and CJK](references/craft-and-cjk.md) |
| Gestures, animation, latency or interruption | [Motion and feel](references/motion-and-feel.md) |
| Browser layouts, semantics, responsive behavior, keyboard and accessibility | [Web](references/platform-web.md) |
| Native navigation, windows, text scaling or materials | [iOS, iPadOS and macOS](references/platforms-apple.md) |
| Capsule, shared entry, host navigation or mobile input | [WeChat Mini Programs](references/platform-miniapp.md) |

## Judge the result

Use available, permitted tools for the target build. Don't install a dependency solely for inspection. Match verification to what could break:

1. **Whole.** Inspect the final render at intended size before showing it. Is it good to look at? Shrink it: does the right thing still lead, followed by the right evidence? Compare against the prior build for regressions and the approved direction for fidelity. For every claimed leap, try swapping in another product's content. If nothing would need to change, revisit the idea.
2. **Edges.** Check the smallest supported container, fullest relevant state, long strings, active languages and themes. Look inside toolbars, popovers and scroll areas. Check text and state contrast, visible focus and reduced motion where applicable. Look for missing functions and unintended shifts, not just collisions.
3. **Behavior.** For interactive work, exercise the main path and its likeliest failure or interruption safely: **action → expected → observed**. Check focus, saved work, back navigation and runtime errors. A screenshot cannot verify behavior; source cannot verify appearance. Recheck affected cases after the last fix.

Lead with the verdict in the person's language. For a leap, distinguish a new idea from a tidy version of the old one. Say what changed and why, what was protected or intentionally traded away, and what you verified where. Correct earlier assumptions. If code changed but the target wasn't run, say **implemented, not verified on [target]**. Label mockups as mockups. Keep the report proportional. No scores, invented measurements, or ritual next question.
