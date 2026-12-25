/* Timers that belong to one scene: cancel() stops them all, and code waiting on pause() simply never continues. */
export function createTimeline() {
  const timers = new Set();
  let cancelled = false;
  const later = (ms, fn) => {
    if (cancelled) return;
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };
  return {
    later,
    pause: (ms) => new Promise((resolve) => later(ms, resolve)),
    get cancelled() {
      return cancelled;
    },
    cancel() {
      cancelled = true;
      timers.forEach(clearTimeout);
      timers.clear();
    },
  };
}
