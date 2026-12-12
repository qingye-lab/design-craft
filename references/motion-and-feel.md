# Motion, feedback and perceived speed

Start with the state change, not an easing curve. **What must the person notice or keep track of?** If nothing moves in their mental model, a direct update may feel better. Prefer native interaction and the product's existing motion language. These timings are starting points for custom motion.

## Separate response from completion

Respond on press; commit on the appropriate activation event. Aim for perceptible feedback within about 100ms, without waiting for a transition or request. Keep the control, selection and input stable. Showing “Saving…” is not the same as showing “Saved”.

- For a brief wait, keep useful content visible; avoid flashing a skeleton. For a longer unknown load, use geometry-matched placeholders only if the structure is known. For measurable work, show real progress. For background work give a reliable place to find the outcome.
- Refresh cached results only when they still belong to this user and query. Mark stale data where it affects a decision. Prefetch only safe, permitted reads with reasonable cost. Never trigger a write on hover or pointer-down just to feel fast.
- For payments, publication, access changes or externally visible actions, wait for confirmation before declaring success. Retry, cancellation and rollback must reflect real capabilities. See [states-and-flows.md](states-and-flows.md) for delayed or ambiguous outcomes.

## Spend time in proportion to value

| Use | Starting treatment | What to preserve |
| --- | --- | --- |
| Typing, focus, shortcuts, repeated navigation | Immediate, often 0ms | No queued reveals; the next input works immediately. |
| Hover, press, toggle, selection | Direct feedback or a 100–160ms change in tone or position | Distinguish hover from selection. Don't shrink small text or displace neighboring targets. |
| Menu, popover, drawer, sheet | About 125–200ms for a small layer, 200–300ms for larger travel | Originate near the trigger, leave along a comprehensible path. Try a shorter exit. |
| Direct manipulation | Follow the hand; settle on release | Preserve grab offset, boundaries, velocity and interruption. Provide an alternative to dragging. |
| A rare reveal or expressive moment | Choreograph the subject, not every sibling | Deliver a legible still composition immediately. Don't delay input or replay a first-run sequence on routine returns. |

## Tune the transition

- Map the object across states: where was it, where is it going, and what stays fixed? For an expanded row preserve its anchor. Keep shared headers in place during tab changes. A fade must not conceal a jump in target position.
- Try a quick deceleration for an entrance (`cubic-bezier(.22,1,.36,1)`), a curved acceleration and deceleration for visible travel, or a well-damped native spring to settle a release. Add overshoot only when it expresses weight or play. Don't transplant gesture thresholds between platforms.
- For reversible controls, animate from the current presentation, not from a hardcoded start. On the Web, transition named properties, usually `transform` and `opacity`. Use an interruptible implementation; profile paints and frame time before assuming blur, masks, large layers or continuous updates are cheap.
- Respect reduced motion. Remove nonessential travel, parallax, zoom, bounce and ambient loops. Keep feedback, orientation and final states clear without motion. Don't depend on an animation-end event to unlock an action or return focus.

Inspect at normal speed for feel and, if useful, at quarter speed for ghost frames or a wrong origin. Reverse a **safe** transition halfway, navigate away mid-load, repeat with reduced motion and try the least capable target available. Never stress-test real submissions by repeatedly triggering them.
