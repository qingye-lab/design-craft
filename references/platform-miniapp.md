# WeChat Mini Programs · 微信小程序

Design for entry from a chat, a device with a host-owned navigation area, and a user who may return after interruption. Check the project's base library, renderer and supported clients. Treat styling choices and runtime constraints separately.

## Entry and return

- Trace ordinary navigation, a cold start from a shared card or QR code, and a warm return. Confirm the destination, route parameters, account and access rights. An expired or inaccessible share needs an explanation and a safe destination, not an endless login loop. Don't put sensitive content in a share title, preview or route.
- In custom navigation, if `getCurrentPages().length === 1` on a non-home, non-tab page, Back has nowhere to go. Offer a real route such as `回首页`. Use `wx.switchTab` for a configured tab destination; consider `wx.reLaunch` for a non-tab root when resetting the stack is intended. Don't show redundant Home on a root or wipe a useful stack to simulate Back.
- Respect the existing navigation depth and tab model. Replace an intermediate step only when returning to it would be wrong. Test repeated drill-down, cancel and return from authorization. Reconcile visible state when a previously open page becomes active again.
- Offer public value before login when possible. For protected tasks, explain why access is needed, request only the relevant permission and handle refusal without discarding safe work. Authentication, privacy consent and device permissions are different decisions.

## Host geometry

Prefer host navigation when it serves the task. Under `navigationStyle: "default"`, keep page actions out of the system capsule. For custom navigation:

1. Read the available window and status bar with `wx.getWindowInfo()` and capsule geometry with `wx.getMenuButtonBoundingClientRect()` where supported. Check for missing, zero or inconsistent values. Use the project's verified fallback and keep actions in-page if safe clearance cannot be established.
2. In a common coordinate space, align Back and title to the capsule's vertical center. A symmetric starting estimate for the **total header including status bar** is `menu.bottom + (menu.top - statusBarHeight)`. Reserve at least `windowWidth - menu.left` plus a gap on the right. Don't add the status bar twice. Check title centering against both left actions and the capsule.
3. Recompute after a relevant window change. Reserve space once for fixed footers, sheets and custom tabs, including `env(safe-area-inset-bottom)` where supported. Check that the host hasn't already inset the content. Open the keyboard at the last field and confirm the submit action, focused line and final list row remain reachable.

## Typography, feedback and cost

- Keep system measurements in `px`; use `rpx` for fluid proportions where useful. Don't let a fluid scale shrink readable text or touch targets. Prefer system CJK fonts. Check long names, multi-line buttons, caregiver/large-font modes, nested heights and actual line breaks on both major mobile platforms.
- Use native button semantics and supported `open-type` actions where appropriate. A short `wx.showToast` can acknowledge completion. Keep errors, recovery and important information in the page. Verify the actual host rendering rather than relying on a fixed character limit.
- Match the project's existing component library. Align host navigation, tab and page colors when enabling dark mode; check `theme.json` and WXSS together. Inspect pressed, selected, loading, disabled and authorization-denied states.
- Use stable `wx:key` values and targeted `setData` paths for changed items. Avoid sending a whole collection on each keystroke. Check long lists on the configured renderer. When handling pull-to-refresh, call `wx.stopPullDownRefresh()` on every exit, including failure, for example in `finally`.

Verify the affected routes in WeChat DevTools and, where available, a real client. Disclose which client, renderer and entry paths were tested. Browser approximations don't verify the capsule, host prompts, native keyboard, share return or runtime performance.
