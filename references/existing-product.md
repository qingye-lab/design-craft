# Existing Product: Protect Decisions, Replace Accidents

Load when lifting a screen, rebuilding an existing product, or reconciling requests with live code and history. Replacing accidental defaults is cheap; silently overturning a human decision is not.

## 1. Separate Two Baselines

**Decided (binding until revised by the person).** Search project history, docs, and notes by surface, component, and the person's own words (e.g., 宽、丑、图标、对齐、布局), including amendments and rejected options.
- Only the person's words and approved work establish a decision (verify timestamps and time zones). Agent summaries, merges, silence, or modified dates are **not** acceptance; approving a layout does not bind incidental details.
- Scope each decision to its platform, screen, and state. Code nobody has seen running is not yet a decision.
- **"以前的版本更好" names a baseline.** The current code may be the very change they dislike. Inspect the likely earlier versions in a separate checkout, show dated candidates if unclear, and ask once which qualities to keep; when implementation is in scope, bring back that look and arrangement from the real code while preserving features, fixes, and data formats added since. What looks like a flaw to you may be what they love; ask before removing it.
- When evidence is thin, provisionally protect identity, navigation, and core workflows, marking assumptions clearly.

**As-Is (replaceable when broken or dated).** Inspect the live build beside source: route/window, revision, viewport, theme, locale, permissions, and data state. Identify which layer owns each behavior (especially native shells hosting WebViews). Something in source missing from a capture may be build variant, flags, or permissions—verify before concluding.

## 2. Scope & Two-Level Rollout

If scope is ambiguous, default to the smaller change and say so, or ask one concrete question.

- **Local fix / polish:** Preserve visual direction, structure, and tokens; fix smallest owning layer and check siblings.
- **Single-screen lift:** Open layout, craft, and interaction on this screen while keeping brand, navigation, and core flows; build directly with matched before/after.
- **Full rebuild / multi-screen redesign:** Before editing product code (unless waived), deliver: (1) a **capability inventory** so nothing is dropped; (2) **rendered previews of 2–3 genuinely distinct directions** on the 2–3 hardest/most different screens, one preserving all still-applicable human decisions, with trade-offs and a recommendation; (3) an **overturned-decision list** citing each revised human decision's source.

**Rollout ground up:**
1. **Task & data:** confirm the product actually supplies every fact/capability a control implies; flag missing data first.
2. **Structure:** confirm every destination, navigation path, and return state earns its cost; verify whether selection also activates or clears results before changing browse-vs-activate behavior.
3. **Shared foundation:** prove shared control roles, disclosure patterns, states, and tokens on the **2–3 most different screens** first, then record them in `DESIGN.md` (with date and rationale).
4. **Screen by screen:** execute remaining screens against `DESIGN.md`; reopen shared rules if one screen breaks them.

## 3. Matched Comparisons & Ripple Checks

- **Compare like with like:** Hold real names, counts, icons, selection, permissions, theme, viewport, and zoom constant across before/after; mask private values; note any variable that had to differ.
- **Account for moved elements:** Trace every moved, merged, folded, or removed control—check its new path, shortcut, and step cost.
- **Check callers:** Shared token or component changes can alter protected siblings; Web CSS cannot fix native chrome. Inspect at least one affected sibling and one protected surface.

Close lifts and rebuilds with: what was kept, what was overturned and why, what is new, what became harder, and updated `DESIGN.md` (never write notes on a read-only review).
