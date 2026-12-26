# Review & Diagnosis

Load for read-only critiques, screenshot audits, and "为什么丑 / 没有高级感 / 太 AI 味 / 看着乱" diagnoses, or to deepen Step 5 rework.

## 1. Read-Only Boundary & Evidence Discipline

- On a **review alone**, leave code, `DESIGN.md`, notes, and live data untouched; respect screenshot-only or source-only limits. On **review and repair**, order fixes from the earliest root cause downward.
- **Never overclaim:** source alone cannot prove rendered appearance; a static screenshot cannot prove missing features, motion feel, or which CSS rule caused a wrap. Keep direct **observation** strictly separate from **inference**.

## 2. Five Diagnostic Tests

Start by naming **who the user is, why they opened this product, and what loop they are closing**. Inspect both the arrival frame and the post-click working state before zooming in:

1. **Loop & Cause-Effect Check:** Does arrival serve the primary job (orientation, selection, comparison, or schedule overview) without opening unrelated detail? After clicking an item, does the user immediately see the cause and effect needed for the next move—or do they hit a bloated repeated-metadata header and mutually exclusive tabs?
2. **Squint / Desaturate:** Thumbnail or grayscale—if weight looks flat or repeated boxes, pills, rainbow statuses, or heavy utility buttons shout louder than the core content, strip excess chrome and restore peak contrast to the primary job.
3. **Swap the Subject:** Replace copy/data with an unrelated product—if the layout survives untouched (generic template), leans on a first-reflex category cliché, or invents domain-fake summaries/magic buttons, rethink from real domain material.
4. **Hardest State:** Longest mixed CJK/Latin string, empty/error state, failed load, narrowest width, 200% text, and keyboard focus.
5. **Close Up:** Actual reading size—component finish (buttons, sliders, tabs, code highlighting), tonal layering vs. sterile flat white, mixed Han/Latin weight balance, optical edges, icon stroke vs. text ink, and list rhythm.

## 3. Symptoms → Structural Root Causes

Trace surface complaints to the **earliest owning layer** before prescribing overrides:

| Reaction | Likely root causes | Check first |
| --- | --- | --- |
| **交互断层 / 顶栏堆砌** | Multi-row drawer header echoing list metadata; identifiers broken mid-word; separating cause & effect into mutually exclusive tabs; pinning rare exports in the header | Shrink header to 1 compact chrome row; pair cause + effect in view together; move rare utilities into `•••` / context menu |
| **偏离中心 / 功能平铺** | Opening a side pane or pre-selecting row 1 without a task or prior decision to justify it; pre-mounting failure banners; inventing domain-fake summaries or magic-fix buttons | Derive arrival vs. post-click strictly from user loop and real domain capability |
| **组件丑 / 原型感** | Boxed status pills on every row; heavy bordered utility buttons; giant colored alert boxes; raw sliders; unhighlighted code `<textarea>`; admin-form cages on editorial pages | De-box statuses and utilities; replace alert boxes with inline evidence at the point of failure; refine slider/tab/input craft |
| **太花 / 像普通后台** | Flat `#FFF` grid with harsh lines; a different color for every routine status or type; default `#2563EB` buttons | Shift to subtle tonal surface tiers and quiet routine chrome; reserve status color for true anomalies |
| **啰嗦 / 废话多** | Habitual `01 / EYEBROW` stacks, section-side "how-to-use" paragraphs, spliced inline warning banners, boilerplate demo disclaimers | Delete every sentence explaining what a control already names |
| **套模板 / AI 味** | Generic cards, centered hero + 3 cards, first-reflex category cliché, literal puns | Run Swap the Subject; test an authentically different visual grammar |
| **别扭 / awkward** | Detour steps, dishonest feedback, shifting targets, hidden modes, lost focus | Walk arrival → click → loop closure → return |

A taste preference alone is not a regression or accessibility failure—label subjective trade-offs clearly.

## 4. Weakness-First Report Format

- **Lead with the verdict.** If a design is sound, say so.
- **Order by cost:** **P0** (blocks core loop, excludes users, loses work, materially misleads); **P1** (breaks cause-effect loop, bloats chrome, hides decision evidence, poor component craft); **P2** (local polish).
- **Each consequential finding states:** condition and observed symptom (cite frame/viewport/route/line), impact, likely cause (separate from observation), smallest root-cause remedy (grouped by shared cause), and a falsification check.
- **Close with** the highest-leverage next move and explicit verification gaps. **Never** output arbitrary self-scores (`8.5/10`) or invented measurements.
