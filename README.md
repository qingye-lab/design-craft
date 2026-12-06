# design-craft

Cross-platform UI/UX design craft skill for **Web, iOS 26, macOS, and WeChat Mini Programs (微信小程序)** — version `1.0.0`.

Balances disciplined utility craft (`Operate` / `Read`) with high-ceiling creative invention (`Persuade` / `Experience`) via concept divergence, signature visual/interactive risk, an anti-default veto, deterministic Playwright UI auditing, and an independent Distill critique pass, with native Chinese/CJK typography and copy mastery.

## Structure

```text
design-craft/
├── SKILL.md                     # Core 4-phase workflow & posture
├── agents/openai.yaml           # Agent metadata
├── references/                  # Loaded on demand (max 2 per task)
│   ├── craft-and-cjk.md         # Color physics, light/dark, CJK craft, controls, dense UI
│   ├── motion-and-feel.md       # Frequency gating, curves, springs, perceived speed
│   ├── platforms-apple.md       # iOS 26 (Liquid Glass, Dynamic Type) & macOS native
│   ├── platform-miniapp.md      # WeChat Mini Program capsule, rpx/px, cold-start
│   └── critique-protocol.md     # Read-only UI diagnosis ("为什么丑")
└── scripts/
    └── audit_ui.mjs             # Deterministic Playwright floor auditor
```

## Deterministic Audit Script

Requires Node.js and `playwright` installed in your project (or via `NODE_PATH`):

```bash
node scripts/audit_ui.mjs <url-or-html-path> --out <screenshot-dir>
```

Mechanically verifies across `1440px` Light & Dark and `390px` Mobile (`prefers-reduced-motion`):
- Zero console/page errors
- Per-element DOM WCAG 2.2 AA contrast (`4.5:1` normal / `3:1` large)
- Zero horizontal overflow
- `0px` shared-chrome shift across all `[role="tablist"]` interactions
- Zero stretched empty segmented control rails
- Zero wrapped desktop buttons/CTAs
- Zero CJK hanging-comma forced `<br>` in headings

## Release

- `v1.0.0` — Initial standalone release.
