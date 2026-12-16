# States & Interactions

Load when designing post-click workflows, on-demand expansion, async writes, batch ops, live filters, forms, or failure/conflict recovery. Derive every layer from the user's actual work loop—not a feature checklist.

## 1. Arrival → Click → Loop Closure

1. **Arrival owns orientation and selection.** Never default-open a detail drawer or pre-select row 1 on arrival just to prove a detail view exists (keep two panes open at arrival only when side-by-side comparison of two objects *is* the entire job, such as a file diff viewer). Let the primary stream or workspace breathe cleanly in single-line rhythm.
2. **Post-click pairs cause and effect immediately.** When a user clicks an item to diagnose, edit, or decide, do **not** burn the top 150 px echoing list metadata (status, duration, size, protocol, timestamp, wrapped URL) as a multi-row billboard—the selected row in the list already carries identity. Use one compact single-line chrome bar (truncated single-line identifier + primary loop action + `•••` overflow for occasional utilities like `Copy cURL` / export + `×`), and immediately pair the **cause and effect** needed for the loop (e.g., Request and Response co-visible in a debugger rather than mutually exclusive tabs forcing back-and-forth memory).
3. **Never shatter list rhythm or pre-mount lecture boxes.** Never splice full-width warning banners or temporary status strips into an ordered list. Never pre-mount a giant colored `原因：… / 修法：…` tutorial box before the user acts; show raw domain failure evidence in place (response body, offending field highlight, or a concise 1-line inline status bar when an action fails).
4. **Overlay & scope hygiene:**
   - Choose the container by two questions: does the user still need to see what is underneath? (Yes → slide-over drawer, anchored popover, inline expand; No → modal sheet.) Must it block all other work? (Only then modal.)
   - Label handles with content + live state (`日志 · 1 条警告`), never vague `更多`. Restore focus, selection, and scroll on `Esc` or close.
   - **Batch vs. item scope:** When items are checked for a batch action, float a compact dock with exact count and scope (`重发所选 2 条` / `导出 HAR`) and quiet competing single-item commands.

## 2. Every State Has a Next Useful Step

| State | Design | Trap to avoid |
| --- | --- | --- |
| **First use** | Start with user material, a working entry, or realistic domain data | Welcome splash blocking entry |
| **New item in active work** | Keep context, ready defaults, and input focus | Replaying onboarding per tab |
| **No matches** | Keep query/filters visible with one-click relax or clear | Offering "Create new" when items are merely filtered out |
| **Loading / refreshing** | Separate unknown from zero; retain prior rows only for same account/query, marked stale | Blank flash, or stale query rows under a new title |
| **Missing access** | Explain the limit and what still works; ask at point of need and support refusal | Enabled-looking control that errors silently |
| **Failure / interruption** | Keep safe input, scroll/focus, and a quiet direct recovery path | Vanishing toast, spliced list banner, or bulky pre-mounted lecture box |
| **Finished** | Show updated object/outcome and natural next step | Replacing a completed queue with onboarding |

## 3. Async Truth & Five Race Traps

Acknowledge input within ~100 ms; guard pending actions against duplicates while unrelated work stays usable; never write on hover or pointer-down. Verify these five traps:

1. **Stale reply vs. newer edit:** Scope replies by object ID and revision—an older ACK must never mark a newer draft saved or clear another row's error.
2. **Unknown timeout:** Show `"结果待确认"`, reconcile the specific operation/revision before offering a retry that could duplicate writes, and keep uncertainty visible if checks fail.
3. **Item leaves live filter mid-edit:** Keep the open drawer/editor active and focused, note quietly in the drawer bar that the item left the active filter, and offer a direct link to show all.
4. **Partial batch failure:** Report exact counts (`1 通过 · 1 仍异常`) in a compact non-reflowing notice, let the user inspect each failing item's drawer for raw cause, and retry only failed items.
5. **CJK IME composition:** Pressing `Enter` while composing an IME candidate (`isComposing`) must never submit the form or trigger an action.

## 4. Contradictory Signals, Destructive Actions & Authentic Simulation

- **Independent dimensions:** Configured, available, and observed states are separate (selected row with failed run; saved setting with revoked access). Keep selection, focus, outcome, and availability visually distinct without turning rows into badge soup, and state why disabled controls cannot run.
- **Causal honesty:** If a run halts at step 3, mark steps 4–5 `"未运行"` with the stop rule. Test character and byte limits separately with mixed scripts.
- **Irreversible actions:** Name verb, object, scope, and consequence (`永久删除 3 个文件`). Offer Undo only when it truly restores prior state; keep recovery reachable after brief notices fade. Distinguish closing a view, stopping local work, and canceling a remote job.
- **Domain-authentic simulation, zero fake helpers:** Trigger demo failures naturally when the user clicks that action (e.g., replaying an invalid payload returns the server's real 422 JSON body)—never invent fake AI prose summaries or magic-fix buttons a real tool could not know, never pre-mount error cards on load, and never plant dashed developer checkboxes or demo disclaimers in product chrome.
- **Factual copy:** Write directly in the target language, keep domain terms/units, cut UI narration:

| Vague | Factual (when true) | Why |
| --- | --- | --- |
| `暂无数据` | `没有符合筛选条件的订单 · 清除筛选` | States cause + exit |
| `操作失败，请重试` | `第 4 行缺少结束引号` + `定位` | Concise location + action |
| `保存失败` *(timeout)* | `结果待确认 · 核对远端状态` | Honest unknown state |
| `确定` | `移到废纸篓` / `永久删除` | Names consequence |

Exercise the main path and highest-risk failure with harmless stubs—never trigger real writes, payments, or deletes to demo.
