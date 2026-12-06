# UI Critique & "Why It Looks Ugly" Diagnosis Protocol

Load ONLY when critiquing, auditing, or diagnosing an existing UI. **Stay READ-ONLY on someone else's or an existing UI until asked to edit.**

## 1. 10-Second Gut-Feeling → Exact Root-Cause Matrix

| Gut Feeling | Real Root Causes to Inspect First |
| --- | --- |
| **Dirty / Heavy (看着脏/重)** | Muddy static Ghost Cards (`border + wide blur shadow`), card-per-row lists, doubled borders + dividers, pure-black shadows on light paper |
| **Scattered / Messy (看着散/乱)** | `> 3` vertical left anchor lines, inverted proximity, empty trailing ghost column leaving right-side numbers unaligned with panel edge, short tags wasted on a 2nd subtitle line, mixed corner radii |
| **Flat / Wireframe-y (看着平/像原型)** | Avoidance/Compliance Aesthetic: puffy `20px` beige/white boxes, cold `#868C96` wireframe pill outlines on buttons/chips, stretched empty segmented-control tails, blank-before-click panels, `Panel Void > 40%` inside Empty/Error states |
| **Cheap / AI Slop (看着土/AI 味)** | Default 40/60 AI split hero (left copy+tag wall / right boxed card), violet gradients, repeated cream+terracotta or broadsheet hairline template, `01 · ALL-CAPS` eyebrows, `A · B · C` middle-dot chrome, fake `<i>` grey-bar icons, CJK poetic slogans (`把…收成…`) with forced `<br>` + hanging `，`, 4-piece SaaS empty states, cross-platform contamination |
| **Cramped / Tiring (看着闷/累眼)** | Tight CJK leading (`< 1.65`), over-wide prose (`> 40em` CJK / `> 75ch` Latin), pure `#FFF` on `#000` halation, inconsistent spacing off `4px` rhythm |
| **Clumsy / Jumpy (用着别扭)** | Tab switches vertically shifting shared header/tab bar, status/error banners injected into a list pushing rows downward, `L4` confirm modals on reversible actions, `ease-in`/`scale(0)`/sluggish tweens, missing `0ms` on `⌘K`, errors wiping inputs |

## 2. Ordered Structural Audit (Structure Before Skin)

Inspect in order (honor project `DESIGN.md` except accessibility/safety P0s):
1. **Mode × Platform Fit**: Matches screen mode & native idioms? Any cross-platform leakage?
2. **Spatial Stability & Safety**: Zero horizontal overflow, **`0px` tab-switch chrome shift**, **`0px` list shift on sync error**, hardware safe areas, no Panel Void (`> 40%`) or ghost trailing columns.
3. **Copy & Distill Discipline**: Cut every subtitle/hint/empty-state paragraph that repeats a heading or CTA; flag AI slogans, hanging `，` breaks, and fabricated metrics.
4. **IA, Overlays & 6 States**: Clear wayfinding, L0–L4 ladder (Undo over Confirm), all 6 states covered without wiping user data/inputs.
5. **Contrast, Dual-Theme & Optical Craft**: Run `scripts/audit_ui.mjs` when possible; verify AA contrast in both themes, unified control heights/radii, single-line table columns, flush-right alignment.
6. **Motion & Keyboard Safety**: `0ms` high-freq actions, `< 300ms` ease-out / interruptible transitions, `:focus-visible`, `Esc` + focus return, `prefers-reduced-motion`.

## 3. Mandatory Critique Output Contract

Output **Findings First**, sorted **`P0 → P1 → P2`** (`P0` blocker/contrast/clipped/unsafe/fabricated proof · `P1` major hierarchy/slop/shift/void/state flaw · `P2` optical/micro polish):

| Severity | Symptom & Location | Root Cause & Term | User Impact | Exact Fix | Verification |
| --- | --- | --- | --- | --- | --- |
| `P0/P1/P2` | Concrete defect | Exact craft/eng term | Consequence | Specific structural/CSS fix | Script/viewport check |

Finish with:
1. **Top 3 Highest-Leverage Fixes** (`Mode/Platform → Composition → Copy Distill → Hierarchy → Surface/Controls → States → Motion`).
2. **Chanel Subtraction**: 1–3 superfluous elements or sentences to delete outright.
3. **Verification Gaps**: Disclose explicitly if real renders, dark theme, mobile (`390px`), or interactive states were not inspected.
