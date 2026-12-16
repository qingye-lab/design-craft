// Evaluate on a rendered test page after fonts settle. Pass a selector to narrow the scope.
// Reports intersections between different text nodes. Inspect the corresponding screenshot
// before attributing a fault. Rectangles include side bearings, line boxes and occluded text.
(selector) => {
  const root = document.querySelector(selector ?? 'body');
  if (!root) throw new Error('Missing text inspection root');
  const runs = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node; (node = walker.nextNode());) {
    const text = node.data.trim();
    const owner = node.parentElement;
    if (!text || owner.closest('script,style,noscript,template,option,svg')) continue;
    if (!owner.checkVisibility({opacityProperty: true, visibilityProperty: true})) continue;
    if (owner.closest('[hidden]')) continue;
    // A tiny clipped container often carries an accessible name for an icon.
    let clipped = false;
    for (let p = owner; p && p !== root; p = p.parentElement) {
      const style = getComputedStyle(p);
      if (style.overflow !== 'visible' && p.offsetWidth <= 1 && p.offsetHeight <= 1) {
        clipped = true;
        break;
      }
    }
    if (clipped) continue;
    const start = node.data.length - node.data.trimStart().length;
    range.setStart(node, start);
    range.setEnd(node, start + text.length);
    for (const rect of range.getClientRects()) {
      if (rect.width && rect.height) runs.push({node, rect, text: text.slice(0, 48)});
    }
  }
  runs.sort((a, b) => a.rect.top - b.rect.top);
  const hits = [];
  const describe = ({node, rect, text}) => {
    const parent = node.parentElement;
    return {
      text, tag: parent.tagName, id: parent.id, classes: parent.className,
      bounds: [rect.left, rect.top, rect.width, rect.height],
    };
  };
  for (let i = 0; i < runs.length; i++) {
    const a = runs[i];
    for (let j = i + 1; j < runs.length && runs[j].rect.top < a.rect.bottom; j++) {
      const b = runs[j];
      if (a.node === b.node) continue;
      const dx = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
      const dy = Math.min(a.rect.bottom, b.rect.bottom) - b.rect.top;
      if (dx > 0 && dy > 0) hits.push({a: describe(a), b: describe(b), dx, dy});
    }
  }
  return hits;
}
