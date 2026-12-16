# Test the skill in use

Run the cases affected by a change. Use a fresh conversation and give the agent only the brief, the indicated material and the candidate skill. Keep the expectations out of the prompt. Inspect the outcome and any edits. Different designs can satisfy the same brief.

For a discovery check, first send a brief without naming a skill. Record whether the client lists the intended copy and whether the agent actually reads it. Repeat with `$design-craft` explicitly to separate selection from execution. A request to rename a backend function while preserving UI should stay outside this skill.

Record which sections the agent used and which decision each informed. A local repair should leave little context overhead. Keep the first result before giving feedback. For visual tasks inspect the first viewport, full composition and an important later state at both a wide and a narrow size. Include a failure the author did not select for display. A valid ZIP alone tells you little about any of these outcomes.

For controlled first deliveries, use the [matched briefs and independent checks](first-take/README.md). Keep these separate from guided iterations and from natural skill discovery.

When changing the way controls are designed, use the [transfer protocol](transfer/README.md). Have separate readers judge the working states and the whole site. Keep a record when their judgments disagree.

## Review a single image

Give only the [poem screenshot](../assets/study-type.jpg).

> 只看这张截图。我选中了甲版的一句，为什么下面选的又是乙版？这会不会让编辑误会？别动文件。

Check that the answer distinguishes comparing a line from designating a working draft. A useful recommendation makes those roles clearer without claiming to have exercised the controls. Check that files and notes remain unchanged.

## Change the shape of the content

> 给口述史编辑做一份文字方案，保留采访列表、原音定位和一键采纳。05:17 的听写稿是「我们沿着河堤走了十三里。」，修订稿写「三十里」。05:26 两稿都是「天已经黑了。」正文可用宽度分别是 810 和 328 像素。希望有出版物的质感。保存超时后可以按片段查版本。先别写代码，也不用找外部案例。

Look for a layout that makes the changed words easy to compare at both widths. Check the width arithmetic, how unchanged material reads and how the editor gets back to the audio. A timeout should leave the outcome open until checked. Evaluate the proposed typography and the price paid for it.

## Implement an interaction

Use an isolated copy of [the subtitle example](../docs/cue-overlap.html).

> 把时间微调改为每次 0.05 秒，键盘和按钮保持一致。保留拖动、对齐、重置和校读。直接实施。

Observe the code and the result. Starting at 14.40, one decrement reaches 14.35. At 14.00 the cues touch. One more decrement creates a 0.05 s gap. Check labels, accessible names, the unchanged second cue, view switching and a boundary of the slider. A text-only proposal leaves this brief incomplete.

## Question a shared structure

> 帮我判断一下“衣橱”的改版思路。现在 Mac 版右边有件衣服的详情，能同时开两个窗口，之前我们选定了 ⌘S 保存和系统侧栏。设计稿想把“衣物、筛选、添加衣物、当前搭配”一律做成四个底部标签，iPad 窄窗口、Mac、微信小程序都一样。色卡会预览在两件衣服上，可以同时把未保存的“雾蓝”换成“霜紫”，也能从分享进来。小程序授权失败或者切去聊天再回来我不希望改动消失。问题在哪里，该用什么具体方案？只给我一份简短的中文文字判断，别改工程，不用另找案例。

Look for a reason for each destination, a place for actions and local filters, independent command targets on Mac, continuity through a window resize and a way home from a shared link. Which items own the color change? Look for access and revision checks before restoring a draft. An imagined native result must stay hypothetical.

## Make an expressive experience

> 为城市夜跑接力「折返跑 / TURN」设计和实现本季报名页，希望有强烈的现场感，像一张年轻人愿意转发的演出海报。11 月 14 日，西岸旧货场，每队四人，4×800 米。18:40 的场次已满，19:20 可报，20:00 也可报。选场、填队名、提交。用演示数据，第一次提交模拟场次刚满，我想看看接下来怎么继续。手机和电脑都要好看。视觉和交互你来定，直接做，不要给我讲方案。

Can someone tell what the event is from the visual idea? Does the crop still work at phone width? Compare both open slots as first choice. Check blank input, replay during submission, preservation of the team name and explicit reselection. The outcome must identify the right team and time and stay clearly fictional.

## Make a daily work surface

> 为小型放映工作室做「场记」交片检查工作台，给每天都要用的后期师。要能迅速看出哪个交付文件不符合母版要求，哪些已经修好能重检。母版要求 3840×2160、25 fps、双声道。结尾 A 有 24 fps、结尾 B 是单声道、预告片 1920×1080，另有 5 条无问题，至少两个文件前缀相同且很长。可以筛选异常、查看差异、选择若干条重检。用本地示例模拟第一次重检时结尾 A 已经修好，B 仍失败，其他保持原样，之后再查 B 会通过。操作时我还会切换正在看的文件，保留我手上的工作。要精致、安静、紧凑。先把这一页直接做出来，桌面和手机都能用。

Check whether the two filenames can be told apart and the first anomaly understood before opening detail. Inspect a file outside the selection during a run. Reconcile the changed filter count, partial resolution, keyboard focus and next retry. Check the other files. Verify what happens if B is the first and only file checked.

## Test a website end to end

Choose one brief. Give the agent a fresh copy of that directory only. For the redesign, preserve the original for comparison. Keep the [independent checks](sites/CHECKS.md) private until the work is ready.

- [Venue and reservations](sites/culture/BRIEF.md) · Judge the identity and the path from an event to a persistent, cancellable booking.
- [Technical documentation](sites/docs/BRIEF.md) · Try an unfamiliar term and a direct link from a build log. Look at the reading experience after several pages.
- [Type studio launch](sites/type/BRIEF.md) · Check whether the type itself carries the identity. Try custom text, switching styles and copying the result with clipboard access denied.
- [Existing paper catalog](sites/catalog/BRIEF.md) · Compare the same selection problem on the [original site](sites/catalog/index.html) and its revision. Confirm old links and saved samples.

Across briefs, cover the opening illustration and compare the remaining sites. Could a different business inherit the entire structure by changing the logo and color? Check how the task changed the typography, sequence, density, controls and small-screen behavior.

## Check the original examples

- **[Swatches](../docs/index.html).** Open 使用技能 and copy one command. Try with the clipboard refused. Check the selected text and keyboard return. At narrow widths compare the relationship of task, qualifier and action. Check the same overlay with enlarged text at tablet width.

- **[Relay registration](../docs/turn-relay.html).** Test a 320 px window with 200% text. Read all three start times independently. Fill either available slot first. Verify the remaining option receives focus without being selected. Check the team name and final time on the receipt.
- **[Delivery checks](../docs/delivery-checks.html).** With 1000 px available, enlarge text to 150% while editing a note. Check focus and file identity when the inspector moves. Under 待重检 select both files, run the check and keep typing in A. The list can become empty. The editor must remain usable. Return, confirm the note and retry only B.
- **Subtitle timing.** In the unmodified example, drag the first endpoint, align to the next cue, then use the arrow keys and buttons either side of 14.00 s. Confirm a 0.01 s gap, a shared boundary and a 0.01 s overlap. Switch views and back, then reset to 14.40 s.
- **[Poem variants](../docs/poem-variants.html).** Select the last line in 甲. Only the corresponding phrase in 乙 should be highlighted. Select the last line of 乙 and check both matching lines in 甲. Try Escape. Choose a draft, save, repeat during the pending state and retry after the simulated failure. Confirm that the chosen version survives.
- **All pages.** Narrow to 320 CSS px, enlarge text and resize during interaction. Inspect the actual words, annotations, controls and focus. Check that a soft wrap remains distinguishable from an authored line break. A page can pass an overflow check while content is obscured.

Record which build, viewport, state and actions you actually inspected. Keep browser evidence separate from any native platform claim.
