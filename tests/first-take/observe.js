// Read-only observations for the offline trials. Evaluate after fonts are ready.
// One DOM text node may span several lines. Keep its fragments for human review.
() => {
  const controls = document.querySelectorAll(
    'button, input, select, textarea, label, [role=button], [role=radio], [role=tab], a[href]'
  );
  const observations = [];
  for (const element of controls) {
    const bounds = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    if (bounds.width <= 1 || bounds.height <= 1 || style.visibility !== 'visible' || style.opacity === '0') continue;

    const fragments = [];
    const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node; (node = text.nextNode());) {
      if (!node.data.trim() || node.parentElement.closest('svg')) continue;
      if (node.parentElement.getBoundingClientRect().width <= 1) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      // Mixed scripts and bidi runs can give several fragments on one line.
      const lines = new Set(Array.from(range.getClientRects(), r => Math.round(r.top)));
      if (lines.size > 1) fragments.push([node.data.trim(), lines.size]);
    }
    observations.push({
      tag: element.tagName, id: element.id,
      label: element.getAttribute('aria-label') || element.innerText?.trim().slice(0, 60) || element.placeholder || '',
      box: [bounds.x, bounds.y, bounds.width, bounds.height].map(Math.round),
      font: style.fontFamily, size: style.fontSize, lineHeight: style.lineHeight, weight: style.fontWeight,
      border: style.border, color: style.color, fill: style.backgroundColor, radius: style.borderRadius,
      fragments,
    });
  }
  return observations;
}
