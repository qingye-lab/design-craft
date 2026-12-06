# design-craft

Cross-platform UI/UX design craft skill for **Web, iOS / iPadOS, macOS, and WeChat Mini Programs (微信小程序)** — version `1.1.0`.

Balances disciplined utility craft (`Operate` / `Read`) with high-ceiling creative invention (`Persuade` / `Experience`) via task-aware routing, concept divergence, signature visual/interactive risk, an anti-default veto, tool-agnostic real-render verification, and a second-pass Distill critique — with native Chinese/CJK typography and copy mastery.

## Structure

```text
design-craft/
├── SKILL.md                     # Core 4-phase workflow, routing & precedence
├── agents/openai.yaml           # Agent metadata
└── references/                  # Loaded on demand (relevant files only)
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

## Release

- `v1.1.0` — Pure Markdown zero-dependency workflow: added task-aware routing & conflict precedence, replaced `scripts/audit_ui.mjs` with tool-agnostic real-render verification, hardened accessibility/iPadOS/macOS/Mini Program rules, and tightened second-pass Distill critique.
- `v1.0.0` — Initial standalone release (with `scripts/audit_ui.mjs`).
