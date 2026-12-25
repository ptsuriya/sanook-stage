import { useEffect, useEffectEvent, useRef } from 'react';
import { animateCanvas } from '../lib/canvas.js';

/** A canvas that calls draw(x, width, height, now) on every frame for as long as it is on the page. */
export function AnimatedCanvas({ draw, sharpness = 1, ...props }) {
  const ref = useRef(null);
  const onFrame = useEffectEvent((...frame) => draw(...frame));
  useEffect(() => animateCanvas(ref.current, (...frame) => onFrame(...frame), { sharpness }), [sharpness]);
  return <canvas ref={ref} aria-hidden="true" {...props} />;
}
