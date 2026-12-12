# Design Craft

**One center, nothing by accident. 一处为主，无一偶然。**

A design skill for agents working on Web, iOS, iPadOS, macOS and WeChat Mini Programs. Use it to critique a screen, explore a direction or implement a change without losing what already works.

![Illustrative subtitle timeline. The first cue runs from 12.00 to 14.40 seconds and the second from 14.00 to 16.00. The shared interval is highlighted: 0.40 seconds.](docs/cue-overlap.svg)

For a proofreader, put the dialogue in reading order. For an editor fixing timing, put the same lines on a shared axis. The editor can now see **where the cues overlap** without subtracting timestamps. That relationship is the center of this screen.

## Try it · 从一个具体问题开始

Give the agent a screen, route or screenshot and say what should stay. No special command syntax is required.

**Diagnose without editing**

> `$design-craft` 为什么这个页面看着很满，找东西却很慢？只看截图，先别改。

Expect a verdict on the composition, specific findings ordered by impact, and a distinction between what the screenshot shows and what needs a running build.

**Explore before committing**

> `$design-craft` 重做导入页，保留侧栏。给我看两个方向，连同导入成功和出错后的样子。先不写产品代码。

Expect comparable views using the same content, a recommendation, and an account of what moves, disappears or costs another step.

**Implement a chosen direction**

> `$design-craft` Implement the approved timeline. Keep the keyboard shortcuts. Check the narrowest window and what happens when a save fails.

Expect a scoped implementation checked against both the chosen design and the existing behavior, with unverified states called out.

## Install

Copy the following files together into a `design-craft/` directory in your agent's skill library, or link a clean checkout there. Keep relative paths intact.

```text
design-craft/
├── SKILL.md
├── agents/openai.yaml
└── references/*.md
```

The skill is plain Markdown with optional agent metadata. It has **no runtime dependencies**, hooks, bundled browser or required device tooling. The illustration belongs to this README; it is not required for installation. If working from a development checkout, leave local drafts and nested skill copies out of the installed directory.

## How it works

[SKILL.md](SKILL.md) establishes scope, finds the center and sets the verification bar. The agent reads the relevant field notes only when needed.

| Decision | Field notes |
| --- | --- |
| What should stay? Which version is the baseline? | [Existing products](references/existing-product.md) |
| Why does it feel wrong? What matters most? | [Critique](references/critique-protocol.md) |
| What could make this particular product distinctive? | [Art direction](references/art-direction.md) |
| What happens before, after and on failure? | [States and flows](references/states-and-flows.md) · [Motion](references/motion-and-feel.md) |
| How should the details read and feel? | [Visual craft and Chinese typography](references/craft-and-cjk.md) |
| What belongs to the platform? | [Web](references/platform-web.md) · [Apple](references/platforms-apple.md) · [微信小程序](references/platform-miniapp.md) |

A mockup can demonstrate composition. A running build can demonstrate behavior. Neither is evidence for a different platform. When a check isn't possible, the agent should say exactly what it couldn't verify.

## Versions

- **2.1.0** — Separates critique, exploration and implementation. Adds guidance for art direction, transitions between states and Web accessibility. Checks changes against both previous behavior and the approved direction.
- **2.0.0** — Introduced the center, decision precedence, layered redesign and matched comparisons.
- **1.2.0** — Added task-led layout, data fit and full-frame review.
- **1.1.0** — Moved to tool-independent verification and a pure Markdown skill.
- **1.0.0** — Initial standalone release.
