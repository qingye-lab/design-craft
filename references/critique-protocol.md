# UI Critique & "Why It Looks Ugly" Diagnosis Protocol

Load ONLY when critiquing, auditing, or diagnosing an existing UI. **Stay READ-ONLY and non-destructive on someone else's or an existing UI until asked to edit** (never modify files or trigger state-mutating submits/deletes on live apps without permission).

## 1. 10-Second Gut-Feeling → Exact Root-Cause Matrix

| Gut Feeling | Real Root Causes to Inspect First |
| --- | --- |
| **Dirty / Heavy (看着脏/重)** | Muddy static Ghost Cards (`border + wide blur shadow`), card-per-row lists, doubled borders + dividers, pure-black shadows on light paper |
| **Scattered / Messy (看着散/乱)** | `> 3` vertical left anchor lines, inverted proximity, empty trailing ghost column leaving right-side numbers unaligned with panel edge, short tags wasted on a 2nd subtitle line, mixed corner radii |
| **Flat / Wireframe-y (看着平/像原型)** | Avoidance/Compliance Aesthetic: puffy `20px` beige/white boxes, cold-grey wireframe pill outlines on buttons/chips, stretched empty segmented-control tails, blank-before-click panels, barren Panel Void from oversized split panes or over-stripped bare-HTML layouts |
| **Cheap / AI Slop (看着土/AI 味)** | Default 40/60 AI split hero (left copy+tag wall / right boxed card), violet gradients, repeated cream+terracotta or broadsheet hairline template, `01 · ALL-CAPS` eyebrows, `A · B · C` middle-dot chrome, fake `<i>` grey-bar icons, CJK poetic slogans (`把…收成…`) with forced `<br>` + hanging `，`, 4-piece SaaS empty states, cross-platform contamination |
| **Cramped / Tiring (看着闷/累眼)** | Tight CJK leading (`< 1.65`), over-wide prose (`> 40em` CJK / `> 75ch` Latin), pure `#FFF` on `#000` Web halation (on iOS follow Apple semantic tokens), inconsistent spacing off `4px` rhythm |
| **Clumsy / Jumpy (用着别扭)** | Tab switches vertically shifting shared header/tab bar, status/error banners injected into a list pushing rows downward, `L4` confirm modals on reversible actions, `ease-in`/`scale(0)`/sluggish tweens, missing `0ms` on `⌘K`, errors wiping inputs |

## 2. Ordered Structural Audit (Structure Before Skin)

Inspect in order (honor user scope, project `DESIGN.md` / actual component system, and accessibility/safety P0s):
1. **Center, Decision Evidence & Platform Fit**: Shrink or blur the screen — is what survives what the person came for? Can users make the primary decision with the facts shown (not merely click buttons lacking context)? Does the frame fit the data density and native idioms? Distinguish **new regressions**, **pre-existing data/backend gaps**, and **deliberate trade-offs**.
2. **Spatial Stability & Safety**: Zero page or inner-container horizontal overflow, **`0px` tab-switch chrome shift**, **`0px` list shift on error/expand**, hardware safe areas, no ghost trailing columns, and no barren Panel Void (**void is a symptom** — merge panes or change layout; stretching a container only moves the void).
3. **Copy & Labeling Discipline**: Cut duplicate counts and narration repeating headings/CTAs while keeping group/field labels and required error/privacy/permission/accessibility cues; flag AI slogans, hanging `，` display headline breaks, and fabricated metrics.
4. **IA, Overlays & States**: Clear wayfinding, L0–L4 ladder (Undo over Confirm only when truly reversible), relevant states covered without wiping user input, and overlays cleaned up across viewport resizes.
5. **Contrast, Dual-Theme & Optical Craft**: Inspect rendered light/dark themes, active locales, and target viewports with available non-destructive tools when possible; verify AA contrast (`4.5:1` normal / `3:1` large `≥ 24px` or `≥ 18.67px` bold — including gradients, media, inputs/placeholders, focus rings, solid danger buttons, and secondary states), unified control heights/radii, single-line table columns, and shared column-edge alignment. Treat automated scripts as leads to verify, not blanket proof.
6. **Motion & Keyboard Safety**: `0ms` high-freq actions, `< 300ms` ease-out / interruptible transitions, `:focus-visible`, verified post-key DOM state changes (`Arrow`/`Tab`/`Esc` + focus return), `prefers-reduced-motion`.

## 3. Mandatory Critique Output Contract

Open with a **one-sentence composition verdict**: keep this composition or restart it, and why.

Then output **Findings First**, sorted **`P0 → P1 → P2`** by real user impact (do not mechanically mark isolated minor truncation or a single missing `<h1>` as `P0` when core tasks and navigation remain usable): `P0` broken core task / keyboard blocker / data loss / severe contrast or clipping / unsafe / fabricated proof · `P1` major IA/hierarchy/slop/shift/void/state flaw · `P2` optical/micro polish:

| Severity | Symptom & Location | Root Cause & Term | User Impact | Exact Fix | Verification & Evidence |
| --- | --- | --- | --- | --- | --- |
| `P0/P1/P2` | Concrete defect | Exact craft/eng term | Consequence | Specific structural/CSS fix | Non-destructive render/state check (distinguish observed vs. source-inferred) |

Finish with:
1. **Top 3 Highest-Leverage Fixes** (`Safety & Task Completion → Composition & Data-Fit Layout → Platform & States → Copy & Labeling → Surface/Controls → Motion`).
2. **Optional Trim or Regroup** (`0–2` items): Cut duplicate counts/narration first, or restore missing labels/visual anchors when an over-stripped screen lost structure (never cut required error recovery, privacy, permission, or accessibility cues).
3. **Verification Gaps**: Disclose explicitly if live renders, dark theme, active locales, narrow viewports, native runtime, keyboard flow, or interactive states were not inspected.
