# Design Craft

Design and build a website from a brief, improve a product people already use, or review a screen without changing its code. The skill supports Web, iOS, iPadOS, macOS and WeChat Mini Programs.

给开发智能体用的设计技能。新站从访客要做的事、能拿出的内容和品牌气质开始。老站先复现一个具体问题，找出原因，带着原来的链接、数据和操作习惯验证改版。只要求评审时，保留项目原样。

[![Design Craft with an adjustable fan of printed swatches and links to four interactive studies.](assets/study-graphic.jpg)](docs/index.html)

## Try it · 用法

Give the agent your brief, route, files or screenshot. Say what must stay. Include `$design-craft` to request this skill explicitly.

| | Example |
| --- | --- |
| Build · 新站 | `$design-craft` 给陶艺工作室做一个展览网站。用目录里的作品和展讯，让人能看清器物的尺寸和釉色，也能查到开放时间。直接做，手机和电脑都要好用。 |
| Redesign · 老站 | `$design-craft` 选纸要反复点进详情才知道克重和库存。重做目录和手机选样流程，保留品牌、收藏链接和已存的纸样。用相同条件改前改后各试一次。 |
| Refine · 精修 | `$design-craft` 只改这个浮层。保留全部动作，解决中文断行和按钮太重的问题，检查放大文字后的效果。 |
| Review · 评审 | `$design-craft` 只看截图。为什么这个页面看着很满，找东西却很慢？先别改。 |
| Compare · 方案 | `$design-craft` 先给我两版导入界面的效果图，保留侧栏。两版都用这份表格，展示成功和解析失败。 |

## Interactive studies · 界面样本

Open [docs/index.html](docs/index.html) from a local checkout. Drag the cover or use the slider. Focus or hover a link to preview its colors. Use **使用技能** to copy a starting prompt. The demos run offline with fictional data. Reload to reset.

| Try the page | What to look for | Render |
| --- | --- | --- |
| [组队报名 · Relay](docs/turn-relay.html) | Choose a start time. When that heat fills, the team name survives. On a phone the baton changes position relative to the form. | [Photo and form](assets/study-light.jpg) |
| [诗稿对读 · Poetry](docs/poem-variants.html) | Select a line in 甲 and compare the matching words in 乙. Choose a working draft. The first save fails so you can try recovery. | [Two settings of 回潮](assets/study-type.jpg) |
| [交片检查 · Film delivery](docs/delivery-checks.html) | Select both files under 待重检. Edit a note during the check. Its file can leave the filter while the note stays open. | [Selection and inspector](assets/study-density.jpg) |
| [字幕调时 · Subtitle timing](docs/cue-overlap.html) | Align the first cue with the second, then step back 0.01 seconds. The gap is legible even when narrower than a pixel. | [Timeline and controls](docs/cue-overlap.jpg) |

[Image production notes](docs/media/README.md) · [参考项目与采用的设计判断](docs/sources.md)

## Install

Extract a built ZIP into your agent's skills directory, or copy the following files together. Keep exactly one `design-craft/` folder at the chosen location.

```text
design-craft/
├── SKILL.md
├── agents/openai.yaml
├── assets/mark.svg
└── references/*.md
```

For [Codex](https://developers.openai.com/codex/skills/), use `.agents/skills/` in a repository or `~/.agents/skills/` for your account. Check the skill list for **Design Craft**. A registered skill can still be skipped on an ambiguous request.

The package includes pure Markdown, interface metadata, and a vector mark. **No runtime dependencies.** The interactive sites, study images, tests, build tools and drafts stay outside the installable package.

## How it works

[SKILL.md](SKILL.md) derives every screen from four first-principles questions (why the user opens it, who they are, what they need at rest vs. immediately after clicking, and how they close the loop), classifies tasks across three axes, runs a two-level pass for whole projects vs. single screens, enforces five render-falsifiable craft rules, and loads only the reference notes that change a decision.

| Decision | Reference note |
| --- | --- |
| How should taste cues, typography/CJK, color/dark mode, and custom motion work for this product? | [Visual Craft & Motion](references/visual-craft.md) |
| What earns resting canvas vs. off-canvas, and how do async states, filters, and failures behave? | [States & Interactions](references/states-and-interactions.md) |
| Which prior human decisions are binding, and how do lifts and full rebuilds roll out safely? | [Existing Product](references/existing-product.md) |
| Why does a screen look flat, noisy, or generic, and what is the smallest root-cause fix? | [Review & Diagnosis](references/review.md) |
| What belongs to the platform? | [Web](references/platform-web.md) · [iOS, iPadOS & macOS](references/platforms-apple.md) · [WeChat Mini Programs](references/platform-miniapp.md) |

## Check and package a checkout

Maintainers can use Python 3.10+ in a virtual environment. From the repository root, run the following commands.

```sh
python3 -m pip install -r tools/requirements.txt
python3 tools/bundle.py
python3 -B -m unittest discover -s tests
python3 tools/bundle.py --build
python3 tools/bundle.py --verify .tmp/design-craft-3.2.0.zip
```

The build uses the version in `SKILL.md`, verifies the ZIP against the source files and prints its SHA-256. Check the actual design behavior separately with the [field cases](tests/field-cases.md) and the [blind comparison](tests/blind/README.md).

For an optional browser regression check, use an environment with [Playwright for Python](https://playwright.dev/python/docs/intro) and its Chromium browser. Run `python3 tools/check_examples.py`. To select a compatible local Chromium, append `--executable /path/to/chromium`. The check uses a temporary profile offline. It exercises the examples and some layout constraints. It cannot tell you whether a fresh design is good.

## Versions

- **3.2.0** — Deduplicates repeated visual bans across `SKILL.md` and references, explicitly separates the non-negotiable §1 Floor from overridable §4 form defaults (yield to rendered evidence without trading away clarity), and turns §3.2 exploration into real structural divergence (including timeline/calendar/inline alternatives rather than pre-eliminating against a checklist). Keeps all 3.1.0 fixes intact; verified across three model families on tool, creative, and 3D WebGL tasks (not yet formally blind-tested).
- **3.1.0** (local build) — Small revision of 3.0.0. The version you liked and arrangements you approved outrank the skill's own defaults; rebuild comparisons include one direction that preserves the decisions that still apply; differing advice is shown beside your request when it matters. Replaces rules written for one debugging tool with general ones, and tightens stacked blocking layers, pending-button sizing, and redundant row stripes. A 4.0.0 rewrite was tried and dropped after losing its [blind comparisons](tests/blind/README.md); 3.1.0 itself has not been blind-tested.
- **3.0.0** — Ground-up architecture refactor (~52% smaller than 2.7.2: `SKILL.md` + 7 orthogonal references). Centers the entire workflow on four first-principles questions (why the user opens it, who they are, resting view vs. post-click cause-and-effect view, and loop closure), 3-axis task classification, co-evolving structure & art direction, explicit rebuild gates with 2–3 distinct direction previews, contextual taste translation, quiet de-boxed controls with ~90% achromatic tool restraint and zero UI narration, 5 render-falsifiable 1-to-N craft rules, and live loop rework.
- **2.7.2** (local build) — Preserves action hierarchy when space changes. Traces the visible shape through its layout parent and checks the effect of repetition. See the [layout inspection](tests/transfer/README.md#控件为什么变宽).
- **2.7.1** (local build) — Checks the usable space left to each part of a control group before repeating it. Includes a [read-only inspection of neighboring text](tests/transfer/README.md#相邻文字是否互相遮挡) for testing.
- **2.7.0** (local build) — Guides the relationship between a decision, its evidence and the resulting change. Separates visual emphasis from input area and checks meaning across reflow. Includes [transfer tests](tests/transfer/README.md) with independent judgments for controls and overall design.
- **2.6.1** (local build) — Checks how emphasis changes before a choice, when ready and after completion. Traces generic fills and stretching back to the shared rule. Adds [two follow-up briefs](tests/first-take/README.md#补充题).
- **2.6.0** (local build) — Puts the working controls before the page shell. Adds a source check for later states and [matched first-delivery tests](tests/first-take/README.md). The interactive studies remain at 2.5.0.
- **2.5.0** (local build) — Adds separate paths for new and existing sites, a component workshop and [four independent website briefs](tests/sites/CHECKS.md).
- **2.4.0** (local build) — Adds rendered visual studies and a second review of composition, materials, typography and motion.
- **2.3.0** (local build) — Connects product structure, art direction, shared components and interaction. Adds two new working examples and an offline browser check.
- **2.2.0** (local build) — Added composition under pressure, two interactive case studies, cross-platform editing checks and reproducible packaging.
- **2.1.0** — Separated critique, exploration and implementation. Added art direction, state transitions and Web accessibility.
- **2.0.0** — Introduced the center, decision precedence, layered redesign and matched comparisons.
- **1.2.0** — Added task-led layout, data fit and full-frame review.
- **1.1.0** — Moved to tool-independent verification and a pure Markdown skill.
- **1.0.0** — Initial standalone release.
