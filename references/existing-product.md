# Changing a product people already know

Use the current implementation to find out **what exists** and accepted work to find out **what to protect**. They can disagree. Scale these checks to the affected surface; the lists are working notes, not mandatory deliverables.

## Separate decisions from observations

**Decided.** Within the project and history available for this task, search by screen, component and the person's own terms (宽、丑、图标、对齐). Include earlier relevant decisions, not just the last few messages. Record the choice, source, date, platform, screen and state. A preference for no icons in the sidebar says nothing about launcher tiles. A selected layout doesn't ratify every incidental detail drawn beside it.

- Check later amendments, rejections and related handoffs, including work in parallel. Compare the time of the **decision**, accounting for time zones, not just file modification times. A newer proposal doesn't supersede an older choice.
- Keep accepted, provisional, rejected and proposed distinct. An agent's summary, a merge, silence or approval of a plan is not acceptance of the resulting screen. If evidence is missing, protect established identity, navigation and core workflows provisionally; don't attribute them to the person.
- Before presenting or applying a direction, refresh the relevant notes and check for concurrent changes. When documentation edits are in scope, maintain **one** project decision record: `date · platform/surface/state · decision · source · supersedes`. Link to it from handoffs. Don't overwrite concurrent work. Otherwise report the decision, without creating a log.

**As it is.** Pin the route or window, build/revision if known, viewport, theme, locale, permissions and data state. Inspect the rendered product alongside the code that owns it. Check whether a screenshot is the running version, an older accepted baseline, or an illustrative mockup. Resolve discrepancies before calling something removed or regressed.

For example, an old capture lacks a tab that exists in source. Check the target release, feature flags, permissions and selected mode. Keep the tab in the proposed inventory until accounted for. If you cannot run that build, name the uncertainty instead of silently losing the tab.

Trace entry points, shortcuts, action counts, side effects and return paths. If selecting an environment also activates it and resets other tabs, a new list must not imply harmless browsing. Preserve behaviors absent from screenshots, including paste, context menus and keyboard shortcuts.

Note names, icon placement, control sizes, grouping, dividers, selection and focus. Identify the shared component or native host responsible. A Web style fix won't reach a native title bar. Conversely, a global token can change a protected sidebar. Scope the change and recheck that protected surfaces still look and behave as before.

## Work at the layer that owns the problem

Map each complaint to a cause or a hypothesis. For a staged redesign, settle each open layer with the person before investing in the next. For delegated implementation, check these dependencies yourself. For review only, diagnose across layers without requiring approvals or producing redesigns.

| Layer | Decision | Useful evidence |
| --- | --- | --- |
| Framework | Does each entry, mode, pane or window earn its cost? Do routes, search and navigation agree about peers? | Plain wireframes of affected top-level states and routes in and out. They settle structure, not finish. |
| Foundations | Which controls set values, change views, toggle state or perform actions? How are grouping, size steps, selection, overlays and surfaces shared? | Apply the system to the screens that exposed the problem, including the tightest one. A component board alone cannot show fit. |
| Pages | What leads in this state, and what changes on the next action? | Matched directions beside the current screen. Show the busiest relevant page, not just the shortest tab. |
| Hierarchy | What reads first, what stays available, what owns focus and what covers what? | Chosen composition with full content, long labels, open layers, dismissal and return. |

## Make comparisons honest

- Take names, counts, icons, tokens and content from the product's own sources. Use safe representative samples if needed, label them and mask private values. Identify proxies for unavailable native assets or behavior.
- Match content, state, viewport, theme and zoom across alternatives. Compare each to the same baseline. Keep a readable full-size view; a contact sheet only tests the big idea.
- Account for each affected element as kept, moved, merged, conditionally hidden or removed. Check spatial separations as well as controls. Where did a moved action go? Can someone still reach it by keyboard? What costs another step?
- Show the minimum supported size and the hardest relevant state. If an empty or temporary frame changes the shell, pair it with the next frame in **each** direction. Include the recoverable failure when it changes the choice.
- Beside the work, name the recommendation, costs, decisions it would reverse, proposed capabilities that don't exist yet, and unchecked differences from the real build. Ask only for the unresolved choice.
