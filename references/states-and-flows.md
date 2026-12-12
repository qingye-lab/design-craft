# Design the moment after the click

Follow one real object through a task. For each consequential transition, identify **what triggered it, what changed, what stayed put, and how someone can recover**. An empty canvas, a new document and a failed load can all contain zero rows; they need different interfaces.

## Find the real starting point

| State | What the person needs | Common mistake |
| --- | --- | --- |
| First use, no objects | Start with the material they have. Offer the shortest working entry and an alternative when needed. A labeled example can demonstrate the transformation. | A welcome page that must be dismissed before work starts. |
| New item in a populated workspace | Ready-to-use defaults, predictable focus, current context and a way back. | Replaying onboarding on every new tab. |
| Search or filter has no matches | Keep the query and selected facets visible. Let the person relax the relevant constraint or clear it. | Suggesting creation as if the collection were empty. |
| Loading or refreshing | Distinguish “not yet known” from zero. Keep usable prior results during refresh if safe; mark stale or partial data. | Flashing an empty state or silently showing results for a previous query. |
| Missing permission or unavailable capability | Explain the boundary and what remains possible. Ask at the point of need and support refusal. | A blank screen, a misleading retry, or controls that only look enabled. |
| Failure or interrupted work | Keep safe input, location and context. State what did and didn't happen, and offer the next effective action. | A vanishing toast, clearing the form, or claiming failure when the outcome is unknown. |
| Successfully finished or nothing left | Show the result or the new state of the object. Make the natural next step available. | An unrelated onboarding prompt when the last task is completed. |

## Compare sequences, not posters

**Example: importing a command into an editor.** A generic drop zone and an annotated example might look equally clean. The example earns its space if it makes the transformation intelligible and that relationship helps with errors.

- **Entry:** show a labeled sample alongside the fields it becomes. On a narrow screen, keep each source fragment with its field rather than shrinking two columns. Provide an ordinary keyboard/touch path alongside drag and drop.
- **Success:** show the populated editor next to the entry frame in the proposal. Indicate where the value landed and where focus went. Pasting prepares a draft; it does not execute it. Don't hijack paste in an existing input or read the clipboard in the background.
- **Failure:** retain the editable source, point to the offending line, explain the repair and let the person retry. Mask sensitive values in logs, examples and captures. If the parser only reports a generic failure, don't invent a line number.
- **Return:** opening another blank item in a busy session may only need a focused field. Preserve the familiar shortcut. Count the old and proposed steps through the same completed outcome, not just to the first impressive frame.

## Make failure survivable

Keep feedback as close as possible to the affected object. Use a field message for a wrong value, a persistent page notice for a blocked workspace, and a brief status for a result still visible elsewhere. Use a modal when a decision truly blocks further work. Leave the target under the pointer stable; intentional expansion can move content if orientation survives.

- Reflect a press immediately; distinguish **pending**, **confirmed** and **outcome unknown**. Use optimistic updates only for safe, reversible work with a reconciliation path. If a save times out, check the real outcome before offering a retry that could duplicate it.
- Prevent duplicate submission without freezing unrelated work. Try double activation, changing selection mid-request and a late response after leaving. An old result must not overwrite a newer edit. For partial success, show which items failed and retry only those when supported.
- Name consequential actions with verb and object. Show scope and impact before an irreversible commitment. Offer Undo only if the prior state can actually be restored. Don't put the only recovery path in a timed message.
- Preserve drafts through correctable errors and navigation where appropriate, not secrets in persistent storage. Distinguish closing a view, stopping local progress and canceling a server operation. On return, restore the relevant object, scroll and focus or explain why it is gone.

Test a normal pass and the failure most likely to lose trust. For handoff, a useful statement is “Invalid import → expect the original text and edit focus → text retained, focus moved to the page header.” A proposed fix is not an observed result.
