/* Named numbers that glide to a target. Timers set the targets, the drawing loop reads the values. */
import { EASE, mix } from './math.js';

export function createTweens() {
  const tweens = {};
  const value = (key) => {
    const w = tweens[key];
    if (!w) return 0;
    const t = w.ms ? Math.min(1, (performance.now() - w.start) / w.ms) : 1;
    return mix(w.from, w.to, EASE[w.ease](t));
  };
  return {
    value,
    go(key, to, ms, ease = 'io') {
      tweens[key] = { from: value(key), to, start: performance.now(), ms, ease };
    },
    moving: (key, now) => !!tweens[key] && now < tweens[key].start + tweens[key].ms,
    drop: (key) => delete tweens[key],
  };
}
