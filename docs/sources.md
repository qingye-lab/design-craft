# Design Craft 的研发参考

这些资料供维护者追溯设计判断。Design Craft 可独立使用，无需安装或串联下列技能。版本指本次核对的快照。下文的复核场景用于检验取舍，尚未据此评测上游。

## 首屏要让人认出什么

OpenAI 的 [frontend-skill · 82d2c5b](https://github.com/openai/skills/tree/82d2c5b44ac234ec0f204f647562a4349d90ef43/skills/.curated/frontend-skill) 是[上游移除](https://github.com/openai/skills/commit/11c643813b4645ca9f25d49ca180697732e0141a)前的历史版本。它把视觉主张、内容顺序和交互动机放在选组件之前。我们保留每段只突出一个重点的做法，舍弃动效数量要求。

试着[遮住陶艺展首屏的主图](../references/review.md)。若观众对釉面质感的印象毫无变化，试换一张能看清开片纹理的近照。若展名和购票入口也随之消失，先让必要信息脱离图片独立呈现。

## 业务如何改变构图

[Leonxlnx/taste-skill · 952435f](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill) 的 `main` 快照与 [v2.5.1](https://github.com/Leonxlnx/taste-skill/tree/v2.5.1/skills/taste-skill) 的技能目录一致。按下文 Arena 的组合，暂将 `faste-skill` 理解为 `taste-skill`，这一对应仍是假设。

同一家面包店，预订蛋糕需要切面、尺寸和取货时段，到店买早餐需要店面、营业时间和路线。沿用[根据来意和实物安排画面](../references/visual-craft.md)的思路，放开整屏分段和禁用图注的规定。换成矮屏手机，若顾客必须凭照片猜分量，就把尺寸放回对应图片旁。

## 精修应保住什么

[pbakaus/impeccable · skill-v4.13.18](https://github.com/pbakaus/impeccable/tree/a298c522abcf1b4640b05982050d46b808d155df/.agents/skills/impeccable) 按当前页面区分说服、操作、阅读和体验，另行区分精修与重做。借用这两层判断，保留项目自己的组件和验证工具。

从展览海报进入选场页，日期应比氛围图更容易找到。选中周五晚场、打开详情再返回。若焦点跳回首项，或日期被重置，即使海报更漂亮也应退回这次[精修](../references/existing-product.md)。

## 动效要核对到具体变体

[Philotheephilix 的社区技能 · d02e4b3](https://github.com/Philotheephilix/reactbits.dev-skill/tree/d02e4b346b9297c411235cb564b3b6179bff44b6/react-bits) 提醒开发者查看源码与依赖。[DavidHDev/react-bits · 77c6005](https://github.com/DavidHDev/react-bits/tree/77c60058c1bb89ede0742aea107e04b33e3c125a) 是 React Bits 官方组件库。优先核对已安装版本。社区说明称 CSS 变体均含两个文件，实际应以注册表返回的文件清单为准。

本次核对的 [BlurText-TS-CSS](https://reactbits.dev/r/BlurText-TS-CSS.json) 仅含 TSX，依赖 `motion`。[AnimatedList-TS-CSS](https://reactbits.dev/r/AnimatedList-TS-CSS.json) 另带样式表。试让鼠标停在原处，用方向键越过换行的列表项再反向移动。若高亮被悬停夺走，或开启减弱动态效果后看不出选中项，就要[修正状态反馈](../references/visual-craft.md)。

## 组合的适用范围

Design Skill Arena 将 [Visual Premium Chain](https://github.com/qingye-lab/design-skill-arena/blob/babf93aeb1f7cdc8c99af071cd1ee2f9387f92a0/src/data/model-showcases.ts#L248-L261) 定义为面向视觉展示页的 `frontend-skill → taste-skill → impeccable`。借用先定视觉重点、再用内容约束、最后精修的顺序。换成字幕编辑器，先看重叠时段能否被发现和修正。若大图挤走了时间轴，就应让操作区主导构图。

## 一条指令该在哪里复制

在浏览器中看过 [Vercel 的 Snippet](https://vercel.com/geist/snippet) 窄屏示例，也打开了 [Radix 的编辑资料弹窗](https://www.radix-ui.com/themes/docs/components/dialog)。一条内容有一个复制入口，多项字段则共用一次保存。翻看 [Linear 的改版记录](https://linear.app/now/behind-the-latest-design-refresh)时，也留意了常用命令和周边信息的层级。

在[首页](index.html)用同一组任务试排了标签切换、上下两行、整句和并列短语。最后把动作、条件和复制入口放在一行。放大文字时，条件移到对应动作下方。这样能直接比较哪些指令会动代码。成功标记留在原位，剪贴板不可用时提供可选中的全文。这个取舍写进了[交互与状态](../references/states-and-interactions.md)。外部产品只做了界面观察，交互回归针对本项目。
