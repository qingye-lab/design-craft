# Working on an Existing Product (Lists, Layers, Mockups)

Load when redesigning, reviewing, or showing mockups of a product that already exists. These are checks, not a form to fill in: scale them to the change.

## 1. The Decided list

- **Sources**: earlier conversations, issues and review threads, screenshots the person sent, commit history, design notes. Search by screen name and by the person's own words (宽, 丑, 图标, 对齐), without a date floor.
- **Each entry**: what they said, when, and which screen and platform it was about. Confirm the surface from the change that implemented it before calling anything a regression. Check time zones before ordering events.
- A later statement beats an earlier one. Where two still conflict, ask.
- Keep their decisions and your open proposals in separate lists. Silence about a proposal shown beside something else is not approval.

## 2. The As-it-is list

Read it off the current screens and the code:

- Where there are icons, where words, where both.
- What separates and groups: dividers, panels, spacing, headings.
- How selection, hover, and focus look; which things sit in containers or cards.
- Entry points, shortcuts, and what each frequent action does today, in how many steps.

## 3. What each layer hands over

| Layer | Show | Settle |
| --- | --- | --- |
| Framework | Plain wireframes of every top-level state | Entries, windows, what each is for |
| Foundations | The rules in a few lines, drawn on the complained-about screens, smallest window included | Which control for which job, one drawing per state, sizes, surfaces, overlays |
| Pages | Rendered directions beside the current screen, same content | Center and composition |
| Hierarchy | The chosen screens with real, full content | What leads, what follows, what stacks |

## 4. Honest mockups

- Take values from the project: tokens, icon set, names, counts, copy. Do not retype or pick your own; label sample data and placeholders.
- Compare like with like: same state, same content, same window size.
- Everything on the current screen is either there or listed as removed, including dividers and levels, not only text and buttons.
- Draw the hard cases: the fullest page, the longest names, the smallest window, the other theme. An empty page proves nothing about a layout.
- A mockup is not the product. Say what the real platform will draw differently and what was never run.

## 5. The note beside the images

Changes from today that need a yes; new behavior that does not exist yet; what was removed; what was not drawn or not verified. One question at the end.
