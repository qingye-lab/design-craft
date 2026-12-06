#!/usr/bin/env node
/**
 * Deterministic UI Auditor for design-craft v1.0.0
 * Usage: node scripts/audit_ui.mjs <url-or-html-path> [--out <screenshot-dir>]
 *
 * Mechanically verifies:
 * - Zero console/page errors across 1440px light/dark & 390px mobile (reduced motion)
 * - Per-element DOM WCAG 2.2 AA contrast (4.5:1 normal, 3:1 large)
 * - Zero horizontal overflow (scrollWidth <= clientWidth)
 * - 0px shared-chrome shift when switching tabs across all [role="tablist"]
 * - Zero stretched empty trailing rails in segmented tablists (> 28px)
 * - Zero wrapped desktop buttons/CTAs
 * - Zero CJK hanging-comma forced <br> in headings (，<br)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

function loadPlaywright() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = new Set();

  let dir = process.cwd();
  while (true) {
    candidates.add(dir);
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }

  candidates.add(scriptDir);
  candidates.add(path.resolve(scriptDir, '..'));

  if (process.env.NODE_PATH) {
    for (const p of process.env.NODE_PATH.split(path.delimiter).filter(Boolean)) {
      candidates.add(p);
    }
  }

  for (const base of candidates) {
    try {
      const req = createRequire(path.join(base, 'package.json'));
      return req('playwright');
    } catch {}
  }

  try {
    const req = createRequire(import.meta.url);
    return req('playwright');
  } catch {}

  throw new Error('Playwright not found. Install playwright in your workspace (`pnpm add -D playwright` or `npm i -D playwright`) or set NODE_PATH.');
}

function parseArgs(argv) {
  let target = null;
  let outDir = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' && argv[i + 1]) {
      outDir = path.resolve(argv[++i]);
    } else if (!argv[i].startsWith('--') && !target) {
      target = argv[i];
    }
  }
  if (!target) {
    console.error('Usage: node audit_ui.mjs <url-or-html-path> [--out <screenshot-dir>]');
    process.exit(2);
  }
  const url = /^https?:\/\/|^file:\/\//.test(target)
    ? target
    : pathToFileURL(path.resolve(target)).href;
  return { url, outDir };
}

async function launchBrowser(chromium) {
  for (const opts of [{ channel: 'chrome' }, {}]) {
    try {
      return await chromium.launch(opts);
    } catch {}
  }
  throw new Error('Could not launch Chrome or Chromium via Playwright.');
}

async function runDomAudit(page, isDesktop) {
  return await page.evaluate((desktop) => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    const cache = {};
    const rgba = (str) => {
      if (!str || str === 'transparent') return [0, 0, 0, 0];
      if (cache[str]) return cache[str];
      const m = /^rgba?\(([^)]+)\)$/.exec(str);
      let out;
      if (m) {
        const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
        out = [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
      } else {
        cx.clearRect(0, 0, 1, 1);
        cx.fillStyle = '#000';
        cx.fillStyle = str;
        cx.fillRect(0, 0, 1, 1);
        const d = cx.getImageData(0, 0, 1, 1).data;
        out = [d[0], d[1], d[2], d[3] / 255];
      }
      cache[str] = out;
      return out;
    };
    const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const blend = (t, b) => [t[0] * t[3] + b[0] * (1 - t[3]), t[1] * t[3] + b[1] * (1 - t[3]), t[2] * t[3] + b[2] * (1 - t[3]), 1];
    const effBg = (el) => {
      const stack = [];
      let n = el;
      while (n && n.nodeType === 1) {
        const c = rgba(getComputedStyle(n).backgroundColor);
        if (c[3] > 0) stack.push(c);
        if (c[3] >= 1) break;
        n = n.parentElement;
      }
      let base = [255, 255, 255, 1];
      for (let i = stack.length - 1; i >= 0; i--) base = blend(stack[i], base);
      return base;
    };
    const cumOp = (el) => { let o = 1, n = el; while (n && n.nodeType === 1) { o *= parseFloat(getComputedStyle(n).opacity); n = n.parentElement; } return o; };
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const cs = getComputedStyle(el);
      return cs.visibility !== 'hidden' && cs.display !== 'none';
    };

    // 1. Contrast audit
    const contrastFails = [];
    let checkedText = 0;
    let minContrast = 99;
    const allEls = Array.from(document.querySelectorAll('body *'));
    for (const el of allEls) {
      if (/^(SCRIPT|STYLE|SVG|svg|path|OPTION)$/.test(el.tagName)) continue;
      if (el.closest('[aria-hidden="true"], .vh, .sr-only, [disabled], [aria-disabled="true"], dialog:not([open]), [data-counter]')) continue;
      const hasOwn = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.nodeValue.trim());
      if (!hasOwn || !visible(el)) continue;
      const cs = getComputedStyle(el);
      const fg = rgba(cs.color);
      if (fg[3] === 0) continue;
      const op = cumOp(el);
      if (op < 0.1) continue;
      const bg = effBg(el);
      const ratio = contrast(blend([fg[0], fg[1], fg[2], fg[3] * op], bg), bg);
      const size = parseFloat(cs.fontSize);
      const w = parseInt(cs.fontWeight, 10) || 400;
      const large = size >= 24 || (size >= 18.66 && w >= 700);
      const need = large ? 3.0 : 4.5;
      checkedText++;
      if (ratio < minContrast) minContrast = ratio;
      if (ratio < need - 0.02) {
        contrastFails.push({ text: el.textContent.trim().slice(0, 32), ratio: +ratio.toFixed(2), need });
      }
    }

    // 2. Overflow
    const overflowPx = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);

    // 3. Stretched segmented tablists (empty trailing rail > 28px)
    const stretchedTablists = [];
    for (const tl of document.querySelectorAll('[role="tablist"]')) {
      if (!visible(tl)) continue;
      const tabs = Array.from(tl.querySelectorAll('[role="tab"]')).filter(visible);
      if (!tabs.length) continue;
      const tlR = tl.getBoundingClientRect();
      const lastR = tabs[tabs.length - 1].getBoundingClientRect();
      const tailGap = Math.round(tlR.right - lastR.right);
      if (tailGap > 28) {
        stretchedTablists.push({ id: tl.id || tl.className || 'tablist', tailGapPx: tailGap });
      }
    }

    // 4. Desktop wrapped CTA buttons
    const wrappedButtons = [];
    if (desktop) {
      for (const btn of document.querySelectorAll('button, a.btn, [role="button"]')) {
        if (!visible(btn) || btn.closest('[aria-hidden="true"], dialog:not([open])')) continue;
        const txt = btn.textContent.trim();
        if (!txt || txt.length > 24) continue;
        const range = document.createRange();
        range.selectNodeContents(btn);
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 2 && r.height > 2);
        const lines = new Set(rects.map((r) => Math.round(r.top / 6)));
        if (lines.size > 1) wrappedButtons.push({ text: txt.slice(0, 24), lines: lines.size });
      }
    }

    // 5. CJK hanging comma before forced <br> in headings (even across inline tags)
    const cjkHangingBr = [];
    for (const h of document.querySelectorAll('h1, h2, h3')) {
      if (!visible(h)) continue;
      if (/[，、](?:<\/[^>]+>|\s)*<br\b/i.test(h.innerHTML)) {
        cjkHangingBr.push(h.textContent.trim().slice(0, 40));
      }
    }

    // 6. Placeholder / raw leak check
    const bodyText = document.body.innerText || '';
    const leaks = [];
    for (const pat of [/Lorem ipsum/i, /\bNaN\b/, /\bundefined\b/]) {
      if (pat.test(bodyText)) leaks.push(String(pat));
    }

    return {
      height: document.documentElement.scrollHeight,
      overflowPx,
      checkedText,
      minContrast: checkedText ? +minContrast.toFixed(2) : null,
      contrastFails: contrastFails.slice(0, 12),
      stretchedTablists,
      wrappedButtons: wrappedButtons.slice(0, 10),
      cjkHangingBr,
      leaks,
    };
  }, isDesktop);
}

async function runTabShiftCheck(page) {
  const shifts = [];
  const count = await page.locator('[role="tablist"]').count();
  for (let i = 0; i < count; i++) {
    const tl = page.locator('[role="tablist"]').nth(i);
    if (!(await tl.isVisible())) continue;
    await tl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    const tabs = tl.locator('[role="tab"]');
    const tCount = await tabs.count();
    if (tCount < 2) continue;

    const baseline = await tl.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const sec = el.closest('section, .chamber, main');
      const h = sec ? sec.querySelector('h2, h1') : null;
      return {
        id: el.id || el.getAttribute('aria-label') || 'tablist',
        tabTop: Math.round(r.top * 10) / 10,
        headingTop: h ? Math.round(h.getBoundingClientRect().top * 10) / 10 : null,
      };
    });

    let maxTabDelta = 0;
    let maxHeadDelta = 0;
    for (let j = 0; j < tCount; j++) {
      await tabs.nth(j).click();
      await page.waitForTimeout(60);
      const cur = await tl.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const sec = el.closest('section, .chamber, main');
        const h = sec ? sec.querySelector('h2, h1') : null;
        return {
          tabTop: Math.round(r.top * 10) / 10,
          headingTop: h ? Math.round(h.getBoundingClientRect().top * 10) / 10 : null,
        };
      });
      maxTabDelta = Math.max(maxTabDelta, Math.abs(cur.tabTop - baseline.tabTop));
      if (baseline.headingTop !== null && cur.headingTop !== null) {
        maxHeadDelta = Math.max(maxHeadDelta, Math.abs(cur.headingTop - baseline.headingTop));
      }
    }
    await tabs.nth(0).click();
    if (maxTabDelta > 1 || maxHeadDelta > 1) {
      shifts.push({
        tablist: baseline.id,
        maxTabShiftPx: Math.round(maxTabDelta * 10) / 10,
        maxHeadingShiftPx: Math.round(maxHeadDelta * 10) / 10,
      });
    }
  }
  return shifts;
}

const { url, outDir } = parseArgs(process.argv.slice(2));
if (outDir) fs.mkdirSync(outDir, { recursive: true });

const { chromium } = loadPlaywright();
const browser = await launchBrowser(chromium);
const consoleErrors = [];

try {
  // 1. Desktop Light
  const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
  const dPage = await dCtx.newPage();
  dPage.on('pageerror', (e) => consoleErrors.push(`desktop-light pageerror: ${e.message}`));
  dPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`desktop-light console: ${m.text()}`); });
  await dPage.goto(url, { waitUntil: 'networkidle' });
  await dPage.waitForTimeout(650);
  const desktopLight = await runDomAudit(dPage, true);
  if (outDir) {
    await dPage.screenshot({ path: path.join(outDir, 'desktop-light.png') });
    await dPage.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true });
  }
  const tabShifts = await runTabShiftCheck(dPage);
  await dCtx.close();

  // 2. Desktop Dark
  const dkCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  const dkPage = await dkCtx.newPage();
  dkPage.on('pageerror', (e) => consoleErrors.push(`desktop-dark pageerror: ${e.message}`));
  await dkPage.goto(url, { waitUntil: 'networkidle' });
  await dkPage.waitForTimeout(550);
  const desktopDark = await runDomAudit(dkPage, true);
  if (outDir) await dkPage.screenshot({ path: path.join(outDir, 'desktop-dark.png') });
  await dkCtx.close();

  // 3. Mobile 390px + Reduced Motion
  const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: 'reduce', colorScheme: 'light' });
  const mPage = await mCtx.newPage();
  mPage.on('pageerror', (e) => consoleErrors.push(`mobile pageerror: ${e.message}`));
  await mPage.goto(url, { waitUntil: 'networkidle' });
  await mPage.waitForTimeout(550);
  const mobile = await runDomAudit(mPage, false);
  if (outDir) await mPage.screenshot({ path: path.join(outDir, 'mobile-light.png') });
  await mCtx.close();

  const hardFailures = [];
  if (consoleErrors.length) hardFailures.push(`consoleErrors(${consoleErrors.length})`);
  if (desktopLight.overflowPx > 0) hardFailures.push(`desktopLight.overflow(${desktopLight.overflowPx}px)`);
  if (mobile.overflowPx > 0) hardFailures.push(`mobile.overflow(${mobile.overflowPx}px)`);
  if (desktopLight.contrastFails.length) hardFailures.push(`desktopLight.contrast(${desktopLight.contrastFails.length})`);
  if (desktopDark.contrastFails.length) hardFailures.push(`desktopDark.contrast(${desktopDark.contrastFails.length})`);
  if (mobile.contrastFails.length) hardFailures.push(`mobile.contrast(${mobile.contrastFails.length})`);
  if (tabShifts.length) hardFailures.push(`tabShifts(${tabShifts.length})`);
  if (desktopLight.stretchedTablists.length) hardFailures.push(`stretchedTablists(${desktopLight.stretchedTablists.length})`);
  if (desktopLight.wrappedButtons.length) hardFailures.push(`wrappedButtons(${desktopLight.wrappedButtons.length})`);
  if (desktopLight.cjkHangingBr.length) hardFailures.push(`cjkHangingBr(${desktopLight.cjkHangingBr.length})`);
  if (desktopLight.leaks.length) hardFailures.push(`leaks(${desktopLight.leaks.join(',')})`);

  const report = {
    pass: hardFailures.length === 0,
    hardFailures,
    consoleErrors,
    tabShifts,
    desktopLight,
    desktopDark: { minContrast: desktopDark.minContrast, contrastFails: desktopDark.contrastFails, overflowPx: desktopDark.overflowPx },
    mobile: { minContrast: mobile.minContrast, contrastFails: mobile.contrastFails, overflowPx: mobile.overflowPx },
    screenshotsDir: outDir,
  };
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.pass ? 0 : 1);
} finally {
  await browser.close();
}
