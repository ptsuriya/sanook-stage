/* largest type size at which the whole prize name fits its card */
export const fitText = (box) => {
  const t = box.querySelector('strong');
  if (!t) return;
  const c = getComputedStyle(box),
    W = box.clientWidth - parseFloat(c.paddingLeft) * 2,
    H = box.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom);
  let lo = 9,
    hi = Math.max(10, W * 0.6);
  for (let k = 0; k < 9; k++) {
    const m = (lo + hi) / 2;
    t.style.fontSize = m + 'px';
    if (t.scrollWidth <= W + 1 && t.offsetHeight <= H) lo = m;
    else hi = m;
  }
  t.style.fontSize = lo + 'px';
  t.style.overflowWrap = lo < 13 ? 'anywhere' : '';
};
