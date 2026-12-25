/**
 * Runs draw(x, width, height, now, canvas) on every frame, in CSS pixels, until the returned function is called.
 */
import { nextFrame } from './time.js';

export function animateCanvas(canvas, draw, { sharpness = 1 } = {}) {
  let running = true;
  const x = canvas.getContext('2d');
  const step = (now) => {
    if (!running) return;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W && H) {
      const D = Math.min(2, devicePixelRatio || 1) * sharpness;
      const [w, h] = [Math.round(W * D), Math.round(H * D)];
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      x.setTransform(D, 0, 0, D, 0, 0);
      x.clearRect(0, 0, W, H);
      draw(x, W, H, now, canvas);
    }
    nextFrame(step);
  };
  nextFrame(step);
  return () => {
    running = false;
  };
}
