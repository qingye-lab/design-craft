# WeChat Mini Programs · 微信小程序

Load when targeting WeChat Mini Programs. WeChat can cold-start a deep page from a share card, interrupt edits for chat, or resume an old stack. Check base library, renderer (WebView vs. Skyline), and supported clients first; prefer native navigation and host components (`open-type` buttons) where they fit.

## 1. Entry, Return & Permissions

| Arrival | Required behavior |
| --- | --- |
| **From a list** | Back restores scroll and selection; never reset a useful stack |
| **Cold start from share / QR** | Validate route, object, and access. With custom nav and `getCurrentPages().length === 1` on a non-home, non-tab page, provide a real exit (e.g., `回首页`); handle expired/revoked links safely |
| **Warm return / canceled auth** | Revalidate account, permissions, and revision before restoring drafts; hide protected content if access changed; keep safe drafts scoped to the right account |

- Test a shared card opening an editor: edit a field, switch to chat, return after an access or data change—revalidate before restoring drafts and never claim saved on refresh.
- [`wx.switchTab`](https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.switchTab.html) requires a tab path without query params and closes non-tab pages—guard unsaved edits first. Reserve `wx.reLaunch` for intentional stack resets.
- Keep private data out of share titles, cover images, and route params. Separate login, privacy consent, and device permissions; request at point of need and support refusal.

## 2. Host Capsule & Safe-Area Geometry

With custom navigation, keep the system capsule clear:
1. Read [`wx.getWindowInfo()`](https://developers.weixin.qq.com/miniprogram/dev/api/base/system/wx.getWindowInfo.html) and [`wx.getMenuButtonBoundingClientRect()`](https://developers.weixin.qq.com/miniprogram/dev/api/ui/menu/wx.getMenuButtonBoundingClientRect.html). Capsule coordinates use the **screen** origin—confirm window origin before combining values, with a verified fallback keeping actions inside page flow if readings fail.
2. For a full-screen window sharing that origin: symmetric header height (including status bar) = `menu.bottom + (menu.top − statusBarHeight)`; reserve `windowWidth − menu.left` + gap on the right; vertically align custom controls to the capsule center; test the longest title between left actions and capsule.
3. Recompute on resize. Apply the bottom safe-area inset **once** across fixed footers, custom tabs, and sheets (account for host padding before `env(safe-area-inset-bottom)`). With keyboard up, keep the last field, error, and submit reachable.

## 3. Units, Color, Lists & Share Continuity

- **Units (`rpx` vs. `px`):** `rpx` scales across 750 rpx—use for fluid proportions, **never** to shrink text or targets. Keep host math in `px`, body ~16–17 px, frequent targets ≥ 44 px, and test iOS/Android CJK fonts and large-text mode.
- **Color (`oklch`):** Many mini-program WebViews cannot parse `oklch()`; emit hex values preserving contrast roles ([Visual Craft & Motion](visual-craft.md)). Verify dark mode across host bars, `theme.json`, and WXSS together.
- **Lists & feedback:** Use brief `wx.showToast` only when the result stays visible; anchor errors/recovery on the page. Use stable `wx:key` and targeted path `setData` (never resend full lists per keystroke); call `wx.stopPullDownRefresh()` on both success and failure.
- **Share cover → landing:** Carry the cover's recognition anchor into a shallower crop on entry with the next action in thumb reach; keep essential copy in the page itself.

Report tested entry paths, renderer, and clients. Distinguish DevTools from real WeChat clients for capsule alignment, keyboard push, permissions, share return, and performance.
