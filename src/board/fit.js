/* Sizes for the board: the largest tiles that fit, and in the split view a small strip of opened ones underneath. */
const GAP = 10;
const widest = (n, W, H) => {
  let best = 0;
  for (let c = 1; c <= n; c++)
    best = Math.max(
      best,
      Math.min((W - 10 * (c - 1)) / c, (H - 10 * (Math.ceil(n / c) - 1)) / Math.ceil(n / c) / 1.2),
    );
  return best;
};

/* the same for the strip of opened ones, but a slightly smaller size in fewer rows beats one left over on a row of its own */
const strip = (n, W, H) => {
  const best = widest(n, W, H);
  for (let k = 1; k <= n; k++) {
    const c = Math.ceil(n / k),
      w = Math.min((W - 10 * (c - 1)) / c, (H - 10 * (k - 1)) / k / 1.2);
    if (w >= best * 0.8) return w;
  }
  return best;
};
export const isSplit = (plates, split) => split && plates.some((p) => p.open) && plates.some((p) => !p.open);
/** tile: width of a tile; small: width of an opened one in the split view; scrolls: true when not everything fits. */
export function boardSizes(plates, split, W, H) {
  const done = plates.filter((p) => p.open).length;
  const left = plates.length - done;
  let small = 0;
  let tile;
  if (isSplit(plates, split)) {
    const stripHeight = (w) =>
      Math.ceil(done / Math.max(1, Math.floor((W + GAP) / (w + GAP)))) * (w * 1.2 + GAP) + 54;
    small = Math.floor(Math.min(strip(done, W, H * 0.27), 150));
    tile = widest(left, W, H - stripHeight(small));
    if (small > tile * 0.7) {
      small = Math.floor(tile * 0.7);
      tile = widest(left, W, H - stripHeight(small));
    }
  } else tile = widest(plates.length, W, H);
  const columns = Math.max(2, Math.floor(W / 124));
  const scrolls = tile < (W < 700 ? 104 : 60);
  if (scrolls) tile = (W - GAP * (columns - 1)) / columns - 1;
  return { tile: Math.floor(Math.min(tile, 460)), small, scrolls };
}
