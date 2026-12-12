# Visual craft and Chinese typography

Use the product's actual components and inspect them with real content. The measurements here are starting points when a system is missing, not acceptance criteria.

## Give the page a rhythm

- Lay out the most demanding real row, title, image or paragraph first. Align things people compare, not every unrelated edge on the page. Give related items visibly less space than the gap between groups. If removing a rule makes two regions ambiguous, restore the boundary.
- On dense screens, measure existing field, row, toolbar and hit-area sizes separately. Consolidate accidental differences into a small scale. A compact desktop field might be 28–36px tall; the toolbar around it and a touch target have different jobs. Test the rendered text and the actual hit area, not just the frame.
- For a catalog, check real group sizes at default and minimum width. Count complete items, clipped labels and lonely last rows. Compare a stable group column, a wrapping grid and a compact list by scan path and return use. Don't introduce search for six options or force every item above the fold by shrinking type.
- Treat optical alignment as a final adjustment. A play triangle can look left of center inside a mathematically centered box. Compare *ink*, baselines and weight at actual size before nudging; don't offset an entire icon family to fix one glyph.

## Build color and material from roles

1. Start with foreground, ground and the most important distinction. In a tool, use the existing brand or a meaningful signal; monochrome is legitimate. A vivid field or unusual palette is equally valid when it carries the subject or the brief. Do not infer brand colors from a project name.
2. Define roles for ink, secondary text, surfaces, boundaries, selected state, action fill, text on fill, focus and status. A usable button fill may be illegible as small text. Don't rely on hue alone for state: pair it with a mark, shape, word or position.
3. Build ramps by eye in context. In OKLCH, adjust lightness, chroma and hue where needed; check the displayed result after gamut mapping and alpha blending. Inspect weak pairs over actual imagery and translucent layers. Avoid a universal hue shift or a fixed accent quota.
4. Make depth explain behavior. Compare a tonal step, a fine edge or a cast shadow. Combine them only if each describes a different edge or elevation. For concentric corners, start near outer radius minus inset. On dark surfaces try a lighter raised plane and a restrained top edge rather than a larger black shadow. Respect native semantic colors and high-contrast settings.
5. Judge both themes independently. Inspect selection beside hover, focus over selection, disabled beside secondary text and errors on tinted fields. Keep the same hierarchy, not identical luminance gaps. Check icons, native inputs, chart marks and media edges too.

## Typeset actual language

Choose type by the reading task. Compare a headline, a dense row and a paragraph with the **shipped fonts and fallback fonts**. Use tabular numerals for columns, counters and timecodes that must hold their position; reserve monospace for code or identifiers where character shape matters.

### Chinese and mixed scripts

- Write directly in the target language and script. Match the product's terminology, punctuation, units, dates and level of formality. Choose locale-appropriate glyphs and fallbacks; don't force Simplified Chinese shapes onto Traditional Chinese, Japanese or Korean. Inspect actual strings such as `同步至 iCloud`, `2026 年 6 月` and `导出 12 个文件` for baseline, density and spacing.
- Start Chinese body text around regular weight, with medium or semibold for emphasis. Check that the font actually provides the weight. For sustained reading, try 30–40 full-width characters per line and 1.65–1.85 line height on a wide display. Short control labels often need only 1.35–1.5. Inspect dense glyphs, Latin descenders and text enlargement; avoid fixed-height clipping.
- Let Chinese prose wrap naturally. Check opening marks at line ends, closing punctuation at line starts, isolated final characters and broken compounds. Don't force a poetic line break after `，` on a wide headline. Keep a number with its unit when possible, but allow a long URL or identifier to break rather than overflow. Don't apply Latin letter spacing to Han characters by habit.
- Keep labels and instructions that prevent mistakes. Cut narration that only repeats the button. Prefer a concrete verb and consequence to `赋能`, `开启高效` or interchangeable `让每一次……都……` copy. Preserve an intentional editorial voice.

| Instead of | Prefer, if true | Why |
| --- | --- | --- |
| 暂无数据 | 没有符合筛选条件的订单 · 清除筛选 | Distinguishes a filter from an empty account. Treat the second phrase as an action. |
| 操作失败，请重试 | 第 4 行缺少结束引号。补上后重新导入。 | Gives a location and a repair when the parser knows both. |
| 确定 | 移到废纸篓 / 永久删除 | Different consequences deserve different verbs. |

## Controls, forms and dense information

- **Choose by job.** Use tabs to change the view, a mutually exclusive group or picker to set one value, a switch for an immediate binary setting, a checkbox for selection, and a button for an action. A short visible set aids comparison; a picker suits long or localized options. Check that a segmented track has no empty tail and remains readable at minimum width.
- **Action weight.** Spend the strongest emphasis on the next commitment in its region. A primary, a quiet alternative and a contextual action should be distinguishable. Not every view needs a primary button. Reserve destructive emphasis for moments where risk needs attention, not every row.
- **Settings and forms.** For quick independent settings, try label and value on one row; stack when labels wrap or values need explanation. For sequential forms, keep a clear reading column, persistent labels and explicit requirement cues. Validate when the person can act on an error, associate it with the field and clear it when resolved. Keep valid work.
- **Tables.** Align numeric values and their headers to the comparison edge. Keep dates, statuses and actions on stable tracks. Don't waste the last column on a permanently empty action slot. Preserve differentiating text, units, precision and access to long values. Allow wrapping or contained scrolling where compression would destroy meaning.
- **Charts.** Match the encoding to the question: common baselines for magnitudes, aligned time axes for change, small multiples for tangled series. Start length-encoded bars at zero. Label units and gaps, distinguish missing from zero, and pair color with direct labels or other encodings. Supply an accessible equivalent for the comparison.
- **Streaming interfaces.** Don't pull a reader back to the bottom after they scroll up. Offer a return to the latest output. Distinguish generated suggestions, evidence and executed actions. Keep important failures and approval requests visible when collapsing routine activity.
