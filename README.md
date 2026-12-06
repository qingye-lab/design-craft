# design-craft

Cross-platform UI/UX design craft skill for **Web, iOS / iPadOS, macOS, and WeChat Mini Programs (微信小程序)** — version `1.2.0`.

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

## Roadmap (Optional Future)

`design-craft` will remain **Pure Skill first** (`SKILL.md` + `references/`, zero runtime dependencies, cross-client portable). If distribution or isolated-review needs grow, a future optional **Thin Plugin Wrapper** may be added without changing the core skill contract:

- **Bundle / Marketplace Manifest** (e.g., plugin or marketplace manifest) so plugin-capable hosts and skill managers can install `SKILL.md`, `references/*.md`, and `agents/openai.yaml` as one intact bundle while staying 100% compatible with plain skill directories.
- **Optional Read-Only Reviewer Subagent** (dedicated `design-reviewer` agent definition) for hosts that support custom subagents, enabling context-isolated Phase 4 Distill critiques on major releases.
- **Explicit Non-Goals**: No intrusive edit-blocking hooks (`PreToolUse` / `PostToolUse`), no hardcoded browser or runtime dependencies, and no degradation for plain `SKILL.md`-only agents.

## Release

- `v1.2.0` — Constructive `Operate / Read` craft & anti-over-stripping update: decision-led layout & data-fit framing, source-backed color policy (monochrome as first-class choice), target-viewport validation for multi-screen redesigns, action→expected→observed verification rigor, full-frame task critique, and composition-verdict-first read-only reviews.
- `v1.1.0` — Pure Markdown zero-dependency workflow: added task-aware routing & conflict precedence, replaced `scripts/audit_ui.mjs` with tool-agnostic real-render verification, hardened accessibility/iPadOS/macOS/Mini Program rules, and tightened second-pass Distill critique.
- `v1.0.0` — Initial standalone release (with `scripts/audit_ui.mjs`).
