# design-craft

Cross-platform UI/UX design judgment skill for **Web, iOS / iPadOS, macOS, and WeChat Mini Programs (微信小程序)** — version `2.0.0`.

Built on one idea: **one center, nothing by accident (一处为主，无一偶然)**. It keeps what the person has already decided, settles framework and foundations before pages, turns taste words into choices shown side by side, and judges honest renders — with native Chinese/CJK typography and copy craft.

## Structure

```text
design-craft/
├── SKILL.md                     # Judgment: decisions, kinds of change, layers, center, render checks, handover
├── agents/openai.yaml           # Agent metadata
└── references/                  # Loaded on demand (relevant files only)
    ├── existing-product.md      # Decided / as-it-is lists, layer deliverables, honest mockups
    ├── craft-and-cjk.md         # Color physics, light/dark, CJK craft, controls, dense UI
    ├── motion-and-feel.md       # Frequency gating, curves, springs, perceived speed
    ├── platforms-apple.md       # iOS / iPadOS (Liquid Glass, Dynamic Type) & macOS native
    ├── platform-miniapp.md      # WeChat Mini Program capsule, rpx/px, cold-start
    └── critique-protocol.md     # Read-only UI diagnosis ("为什么丑")
```

## Verification Philosophy

`design-craft` has **zero runtime dependencies** and does not hardcode Playwright or any specific browser/device tool. The agent chooses whichever verification tools best fit the target platform and current environment (browser preview/automation, Xcode Preview / Simulator, real device, or WeChat DevTools) without installing extra dependencies just to verify, and reports any unchecked viewports, themes, states, or native runtimes plainly.

## Usage

Symlink or copy this directory into your agent's skills directory (for example `~/.claude/skills/design-craft`, `~/.codex/skills/design-craft`, or your skill manager's source directory), then invoke `$design-craft` or describe your UI design/critique task naturally.

## Roadmap (Optional Future)

`design-craft` will remain **Pure Skill first** (`SKILL.md` + `references/`, zero runtime dependencies, cross-client portable). If distribution or isolated-review needs grow, a future optional **Thin Plugin Wrapper** may be added without changing the core skill contract:

- **Bundle / Marketplace Manifest** (e.g., plugin or marketplace manifest) so plugin-capable hosts and skill managers can install `SKILL.md`, `references/*.md`, and `agents/openai.yaml` as one intact bundle while staying 100% compatible with plain skill directories.
- **Optional Read-Only Reviewer Subagent** (dedicated `design-reviewer` agent definition) for hosts that support custom subagents, enabling context-isolated render reviews on major releases.
- **Explicit Non-Goals**: No intrusive edit-blocking hooks (`PreToolUse` / `PostToolUse`), no hardcoded browser or runtime dependencies, and no degradation for plain `SKILL.md`-only agents.

## Release

- `v2.0.0` — Rewritten around "one center, nothing by accident": decision precedence, Decided and As-it-is lists before drawing, framework → foundations → pages → hierarchy, bar-before-leap, side-by-side picks for disputed details, honest-mockup checks, verdict-first handover. Replaces the mode routing, signature-move, and four-phase workflow of 1.x; adds `references/existing-product.md`.
- `v1.2.0` — Constructive `Operate / Read` craft & anti-over-stripping update: decision-led layout & data-fit framing, source-backed color policy (monochrome as first-class choice), target-viewport validation for multi-screen redesigns, action→expected→observed verification rigor, full-frame task critique, and composition-verdict-first read-only reviews.
- `v1.1.0` — Pure Markdown zero-dependency workflow: added task-aware routing & conflict precedence, replaced `scripts/audit_ui.mjs` with tool-agnostic real-render verification, hardened accessibility/iPadOS/macOS/Mini Program rules, and tightened second-pass Distill critique.
- `v1.0.0` — Initial standalone release (with `scripts/audit_ui.mjs`).
