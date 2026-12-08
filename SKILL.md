---
name: design-craft
description: >-
  UI/UX design judgment for Web, iOS, macOS, and WeChat Mini Programs (微信小程序), built on one idea: one center, nothing by accident. Keeps what the person has decided, settles framework and foundations before pages, turns taste words into choices they can see side by side, and judges honest renders of the real product.
  Use for any UI build, redesign, rebuild, screen change, mockup, motion or visual polish, "为什么丑 / why is this ugly" critique, and whenever users speak in taste words ("高级/质感/炫酷/克制/有美感/创新/干净/丝滑/惊艳").
  Defer to other aesthetic skills only when the user names them. Not for backend/API work or trivial copy edits.
metadata:
  version: "2.0.0"
  short-description: One center, nothing by accident — design judgment across platforms
---

# Design Craft — One Center, Nothing by Accident (一处为主，无一偶然)

People feel quality when a screen has one clear center and everything visible was decided in its service. Cheapness has two sources: things nobody decided (a framework default, your habit, a leftover, whatever a merge happened to bring), and things decided one at a time that serve nothing in common — correct, consistent, and flat.

So answer for every screen: **what is its center?** And for everything on it: **who decided this, and what does it do for the center?**

Every rule here and in the references is a way to check a screen, not a formula that produces one. Applied mechanically, "keep it consistent" yields screens that exist only for symmetry. When a rule and the screen in front of you disagree, look at the screen again and say what you found.

Think design in English. Write UI copy natively in the target language; never draft Chinese copy in English and translate it back.

## 1. Whose decision it is

Strongest first:

1. **What the person asks now** — scope, process, and taste. If they want a tool list that is lavish and striking, make it lavish and striking.
2. **What the person decided before** — what they asked for, chose, or objected to when it changed. By default this also covers brand, navigation structure, and core flows they have been living with, even if never stated. Approving a described plan is not yet accepting how it turned out.
3. **The project's own system** — tokens, components, `DESIGN.md`. Reuse, then extend, then create. When the content or platform really calls for a departure, say so and show it.
4. **The content, the task, the platform, and how often it is used.**
5. **Your judgment** — fills what is left, with a reason you can give.

Anything with none of these behind it has no standing, however long it has been in the code: inside the area you were asked to work on, change it; outside it, mention it and leave it.

A decision belongs to the screen and platform it was made about; check before you carry it elsewhere. A repo document is evidence, not proof of intent: an earlier agent may have written it. A recent commit is not necessarily something the person has seen and accepted. Never record or retell your own proposal as their decision.

Product type (tool, reading, marketing, showcase) shapes what you **propose**. It never forbids what the person asks for. When an ask has a real cost (speed, legibility, consistency), say so, show it, and let them choose.

**The floor, which taste does not override:** data, states, and capabilities are truthful (no invented metrics or proof, no Undo that does not work, sample data labelled); nothing destructive or irreversible without consent; the person's work is not lost; privacy, legal, and platform review rules hold; the interface stays readable and operable (WCAG AA contrast, keyboard and focus with `Esc` and focus return, reduced motion, safe areas, targets of at least 44px where a finger is the pointer). When an ask collides with the floor, reach the same feeling another way.

## 2. What kind of change

**On an existing product, make two lists before you draw** ([references/existing-product.md](references/existing-product.md) says how; for a small change, only what touches the screen in hand):

- **Decided** — what the person asked for, chose, or objected to, from the whole history you can reach, not only the recent part, filed by screen.
- **As it is** — what the current screens carry and do: brand and identity, navigation and layout skeleton, the sizes and components in use, where there are icons and where only words, what separates and groups, how selection looks, which containers, what each action does and in how many steps.

Whatever your design changes on either list is named as a change. A later change that undid something they asked for is a regression to point out.

Then take the kind of change from their words. If you genuinely cannot tell a change from a rebuild, ask that one question.

- **Change or extend** (fix, adjust, optimize, add): compare with the last version the person accepted, not just `HEAD` — a release they run, a screenshot they sent, the state before a merge or a large agent change. Identity, navigation, layout skeleton, and the sizes and components in use must survive it. If you cannot tell which one that is, treat identity, navigation, and core flows as accepted. Change what the request needs. If a past decision itself has to change, say why, show it, and ask.
- **Leap on one screen** (make this page far more refined or spectacular, 让这个页面高级很多): that screen's composition, layout, material, and interaction are open; the product's brand, navigation, and core flows stay. Show rendered directions and what each changes before writing product code.
- **Full rebuild** (redesign, start over, 重新设计 / 完全重构): everything is open, past decisions included. **Before writing product code**, show rendered mockups and a change list that names every prior decision it overturns. Build after the person confirms.
- **New surface**: nothing to protect. Decide boldly and build; confirm first only if the person or the project's rules ask. Before spreading to many screens, render one key screen at target size with real content and judge it.
- **Critique**: read-only. Follow [references/critique-protocol.md](references/critique-protocol.md).

### From the ground up

For a redesign or review of an existing product, or when it feels wrong in several places, settle these layers in order and have each confirmed before drawing the next. First map every complaint to a layer, find its cause in the code, and mark each finding as the person's, documented, or accidental.

1. **Framework.** What are the top-level things, and does each entry and window earn its place — what is it for, what does it cost? Do data, routes, and window treat equals as equals? Is any region built two different ways? Judge each screen by its own task: keep screens of one kind alike, but never invent a screen, or force a control into one, to match another. Show plain wireframes, which settle structure only.
2. **Foundations.** The grammar every page will speak. One control for each kind of job (setting a value, switching what is shown, turning on or off, doing something), so that when two things look different you can say why. One drawing for each state (selected, hover, focus, disabled). Sizes taken from the product and merged into a few steps. One way to open each kind of overlay, and one way to separate layers that never erases a separation people rely on. Show it on the real screens they complained about, smallest window included.
3. **Pages.** Each screen's center and composition.
4. **Hierarchy.** What leads and what follows, and what stacks on what.

Visual directions drawn while the framework is open answer the wrong question.

## 3. Find the center

Before layout, in every task. A small change serves the center the product already has.

**The center is what the person came to see, do, or feel here**, taken from the real content and task, not from a layout habit. On a working screen, name *who → the decision they are making → the facts it takes (and which are missing) → the action and its real outcome*; for a new or rebuilt screen, compare at least two ways of organizing it. On an expressive surface, name the one thing they should remember. Then let the form show it: whatever is most particular about this product — an object, a relationship, a shape in its data — should be the most legible thing on the screen, not a badge at the edge.

For a rebuild, a new surface, or a wanted leap in quality (质感跃升), polish cannot rescue a weak idea:

1. **Set the bar first.** Look at 2–3 references at the level wanted, at full size: the person's own, then the best you can find. A reference you only remember or glanced at is a guess. If you cannot get any, say so before drawing and ask for one or two things they find at that level. Take the method, not the look.
2. **State the point of view** in one sentence: the center, and how it should feel.
3. **Make directions that differ in kind** — composition, material, interaction model, not accent color — rendered at target size with real content, and tellable apart as thumbnails. Two arrangements of one idea are one direction. For a rebuild or a leap, show 2–3 beside the current screen, say which you recommend and why, and let the person pick. At least one keeps everything on the Decided list; any that overturns an item says so beside the image. For a new surface, choose yourself, and not the one you would give anybody.

Before proposing a new interaction, write down what happens today and how many steps it takes. With many equal items (a catalog, a launcher), first work out whether they can all be seen at the default and smallest sizes, and what happens as they grow.

### Taste words

People often recognize quality before they can specify it. Do not ask them to define the word. Take a reading and render it; where two readings lead to different designs, show both.

| They say | Usually means | First moves |
| --- | --- | --- |
| 高级 premium | Confidence: few means, used exactly | Fewer colors, weights, containers; a wider gap between levels; exact alignment; real content or imagery instead of decoration |
| 质感 tactile | Surfaces behave like one material under one light | One light direction; one way to separate layers; edges and shadows that agree; real weight in type; controls that yield when pressed |
| 炫酷 spectacular | A moment they have not seen, made of this content | Depth, light, or motion built from the data or object itself; everything around it quiet enough to let it read |
| 干净 / 克制 clean | Fewer competing signals, not less information | Remove repeats and chrome; group by space; keep labels and facts |
| 丝滑 smooth | The interface keeps up with the hand | Respond on press; interruptible; nothing jumps; place survives |
| 大气 grand | The main thing has scale and room | Fewer, larger elements; one clearly dominant; space around it |
| 有设计感 / 创新 | It could only be this product | Derive the form from the content's own structure |

**Let them pick by looking.** When one detail is a matter of taste or in dispute (how selection looks, how two regions part), render two or three versions on the real screen with the same content, side by side, recommend one, and ask one question.

## 4. Carry it through

Quality is won in six places. Each has the accident that kills it.

| Place | Decide | Typical accident |
| --- | --- | --- |
| **Flow** | The shortest honest path through the real task; conventions people already know unless a new one is clearly better; each action says what it will do, shows that it happened, and offers a way back (undo over confirm, only where undo truly works) | A step nobody needs; a dead end; a mode you cannot tell you are in; place or input lost on return |
| **Composition** | Levels of scale readable at a glance; the frame fits the data (a few records open in one view — no search, filters, or list-and-detail just to look like an app); group by space before lines and boxes; repeated fields on shared edges | Equal weight everywhere; boxes in boxes; emptiness nobody planned |
| **Proportion** | Sizes from one base unit and the project's components; density that matches use | One control taller than its neighbors; a column wider for no reason; a raw system scrollbar |
| **Material, color, type** | One geometry; one way to separate layers; color that means something or serves the point of view; type chosen, not inherited, monospace kept for IDs and code | Two sibling panels with different backgrounds; a palette from a template |
| **Response and motion** | Reacts at once; interruptible; leaves the way it came; the more often it happens, the less it animates | Shared headers that jump between tabs; a notice that pushes the list down |
| **Words** | Each earns its place: you can say what breaks if it goes; labels still name groups and fields; a row opens with what happened or needs doing | A page title, description, or footnote added by habit; slogans; translationese; bare IDs; raw source text cut mid-sentence |

Design the states too — empty, loading, error, overflow, long text, narrow, dark. An undesigned state is an accident waiting.

When the person points at one inconsistency, read it as an example: check every sibling and fix them together. "Because it was already like that" is not a reason; either find one or change it.

Load only the reference the task needs. Their numbers and recipes are defaults; the person's decisions and the project's system override them.

- Lists, layers and mockups on an existing product: [references/existing-product.md](references/existing-product.md)
- Color, surfaces, controls, tables, forms, Chinese/CJK craft: [references/craft-and-cjk.md](references/craft-and-cjk.md)
- Motion, gestures, perceived speed: [references/motion-and-feel.md](references/motion-and-feel.md)
- iOS / iPadOS / macOS: [references/platforms-apple.md](references/platforms-apple.md)
- 微信小程序: [references/platform-miniapp.md](references/platform-miniapp.md)

## 5. Judge the render

Look at the rendered result at target size, **on the platform and build the person actually uses**, in both themes and the active languages where they exist. Exercise what you changed: action → expected → observed. Use whatever tools fit; do not install dependencies only to verify. Mockups follow the same rule and the checks in [references/existing-product.md](references/existing-product.md). Look at every image after its last change, before anyone else does.

Never skip: a real, non-blank render with no console errors; no overflow or clipping, inside toolbars, tabs, and scroll areas as well as the page; contrast and keyboard focus in each theme; reduced motion; sound CJK line breaks; input kept after an error. Reading source or a thumbnail is not verification, and sample data is not the live product.

**The whole first:**

- **Is it good to look at?** Ask this plainly before showing anything, wireframes included.
- **Squint.** Shrink or blur the screen. What survives should be what the person came for, with a clear second and third level. If nothing in the content stands out and only chrome does — a selected nav item, a toolbar button — the hierarchy is missing: fix the content, not the platform's standard chrome.
- **Swap** (screens that carry the product: home, main workspace, hero). Pour in another product's content. If nothing would need to change, nothing was designed for this one.
- **Beside the old and beside the bar** (rebuilds and leaps). The difference from what it replaces must be obvious at first glance without your explanation; if not, change the idea, not the details. Then against your best reference: name the biggest gap, and close it or report it.

Where a small change exposes a problem in the whole, report it; do not redesign uninvited.

**Then piece by piece.** Look as a stranger would, and ask "who decided this?" of anything that:

- differs from its siblings (control, height, width, background, radius, alignment, state);
- overrides a shared component or token;
- was added without being asked (text, badge, panel, effect);
- disappeared (identity, entry point, function, divider, grouping);
- looks like a default — yours, the framework's, or the platform's. Familiar AI tells: violet gradient SaaS kit, three icon cards, cream + serif + terracotta, split hero with a tag wall, tracked all-caps eyebrows, middle-dot metadata strips, "把……收成……" slogans. They are fine when the person or the content calls for them, never by reflex.

Resolve each by deciding, not by piling on. A revision that is only emptier than the last is not an improvement.

If you could not see the person's platform, report **built, not verified**, name what is unseen, and do not call it done.

## 6. Hand over

Report briefly, the verdict first: if they asked for a leap, say whether this is one; order and consistency are not. Then the center and point of view; what changed, with the changes nobody asked for listed apart; which past decisions were kept and which changed with whose approval; anything you said earlier that turned out wrong; what was verified where, and what was not. Where they used a taste word, say in plain words in their language which choices were meant to produce it, so they can steer with those next time. Ask for one decision at a time. No praise for your own work, no self-scores.

When the person decides or rejects something that should outlive the session, add one dated line to the project's design notes; if it keeps none, put it in the report.
