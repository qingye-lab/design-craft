// Read the layout owners of a repeated control at different widths and text sizes.
// No content or styles are changed. A wide target can be intentional.
(selector) => {
  const px = value => parseFloat(value) || 0;
  const results = [];
  for (const el of document.querySelectorAll(selector ?? 'button, [role="button"]')) {
    if (!(el instanceof HTMLElement)) continue;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const cs = getComputedStyle(el);
    let parent = el.parentElement;
    while (parent && getComputedStyle(parent).display === 'contents') parent = parent.parentElement;
    if (!parent) continue;
    const ps = getComputedStyle(parent);
    const available = parent.clientWidth - px(ps.paddingLeft) - px(ps.paddingRight);
    const label = el.getAttribute('aria-label') || el.innerText || el.title || '';
    results.push({
      label: label.trim().slice(0, 80),
      id: el.id, classes: el.className,
      width: rect.width, height: rect.height, fontSize: px(cs.fontSize),
      widthInEm: rect.width / px(cs.fontSize),
      parentWidth: available, parent: parent.id || parent.className || parent.tagName,
      display: ps.display, gridColumns: ps.gridTemplateColumns, columns: cs.gridColumn,
      justify: [ps.justifyItems, cs.justifySelf], align: [ps.alignItems, cs.alignSelf],
      flex: cs.flex, direction: ps.flexDirection,
      background: cs.backgroundColor, border: cs.borderTop, shadow: cs.boxShadow,
    });
  }
  return results;
}
