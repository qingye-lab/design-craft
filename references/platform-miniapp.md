# WeChat Mini Program (微信小程序) Native Spec

Load ONLY when target = **微信小程序**. Combines WeChat Official Design Guidelines with host runtime hardware invariants.

## 1. Host Container & Review-Blocking Invariants (P0)

1. **Top-Right Capsule Clearance (`~87×32px`)**:
   - Under `navigationStyle: "default"`, top-right nav belongs to WeChat — put page actions in-page or in a bottom bar.
   - Under `navigationStyle: "custom"`, **never hardcode nav height**. Compute dynamically:
     `sys = wx.getWindowInfo()`, `menu = wx.getMenuButtonBoundingClientRect()`, `navHeight = menu.bottom + (menu.top - sys.statusBarHeight)`.
     Vertically align back/title to `[menu.top, menu.bottom]` and reserve `sys.windowWidth - menu.left + 8px` (`~96–104px`) on the right.
2. **Bottom Safe Area**: Every fixed/sticky bottom CTA, bar, sheet footer, or custom TabBar MUST apply `padding-bottom: env(safe-area-inset-bottom);` (with `constant(...)` fallback).
3. **`px` vs `rpx` Precision**: Use **`px`** for system chrome, touch floors (`≥ 44px`), text floors, and `0.5px` / `scaleY(0.5)` hairlines (`1rpx` blurs across DPRs). Use **`rpx`** for fluid cards, horizontal grids, and media ratios.
4. **10-Page Stack & Cold Shared-Card Entry**: Cap depth with `redirectTo` / `switchTab` / `reLaunch`. When `getCurrentPages().length === 1` on a **non-home, non-tabBar page** (cold entry from a chat share card), custom nav **MUST render a visible `回首页` button** (`switchTab` / `reLaunch`) instead of a dead Back button — never show `回首页` on the home page or TabBar root pages.
5. **No Screen-1 Login Wall & Bundle Hygiene**: Deliver browse/utility value immediately; defer `wx.login` and privacy auth (`wx.onNeedPrivacyAuthorization`) to write/personal actions. Pick **ONE** component library (`WeUI` / `TDesign MiniProgram` / `Vant Weapp` + `"lazyCodeLoading": "requiredComponents"`, main package `< 2MB`). Strip default `<button>::after` grey border; use native `<button open-type="share|contact|chooseAvatar|getPhoneNumber">`.

## 2. Chinese Mobile Type Scale, Surfaces & Runtime Craft

- **Type & Big-Font Resilience**: System sans only (never bundle multi-MB CJK fonts). Baseline: `H1 20/28 (600)` · **`List/Primary 17/24 (500–600)`** · `Body 14–16/22–26 (400)` · `Small 12/18` · `Micro 11/16` floor · `tabular-nums` on numbers. Use `min-height` (never fixed `height` + `overflow: hidden`) so WeChat Care/Big-Font mode never clips.
- **Surfaces & Dark Mode**: Utility baseline uses neutral high-contrast ink (`#111` / `#444` / `#666`, avoiding `#777` which fails AA on `#F7F7F7`), a single brand accent, and `1px` `#EAEAEA` hairlines (no card-per-row shadows). Enable `"darkmode": true` + `"themeLocation": "theme.json"` only when dark WXSS and `theme.json` tokens are actually implemented.
- **Feedback & WeChat APIs**:
  - `wx.showToast` (`1500–2000ms`): `icon: 'success'` truncates past ~7 Hanzi — use `icon: 'none'` for longer copy.
  - Filters & contextual menus → bottom half-screen sheet / `wx.showActionSheet` (`≤ 2` facet levels, sticky `重置/确定` with safe area). `wx.showModal` → irreversible destructive confirmations ONLY.
  - Performance: path-based `setData` (`items[0].done`) + stable `wx:key`; under Skyline use `<list-view>` / `<sticky-section>`. Always call `wx.stopPullDownRefresh()` in `finally`.
  - Share Card (`onShareAppMessage`): **`5:4`** aspect ratio cover readable at chat-thumbnail size.

## 3. Instant-Reject Mini Program Anti-Patterns

- Hardcoded nav colliding with capsule; bottom CTA clipped by Home Indicator; dead Back button on cold share-card entry (or redundant `回首页` on home/TabBar pages); Screen-1 forced login wall; unstripped `<button>::after` border; Web hover-dependent UI; multi-row filter walls; truncated `wx.showToast`.

## 4. Mini Program Verification

- Verify in WeChat DevTools or on a real device when available: custom nav capsule clearance, bottom `safe-area-inset-bottom` clearance, cold share-card entry on a deep page (`回首页` present) vs. home/TabBar pages (`回首页` absent), WeChat Big-Font/Care mode non-clipping, dark mode `theme.json`, and `wx.showToast` copy length.
- Reading WXML/WXSS or previewing a Web approximation is **not** WeChat runtime verification — state unchecked runtime items plainly.
