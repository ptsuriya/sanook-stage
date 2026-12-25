import { useCallback, useState } from 'react';
import { attachConfetti } from '../effects/confetti.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';

const FLAKES = 46;
const newFlakes = () =>
  Array.from({ length: FLAKES }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.6 + Math.random() * 3.2,
    speed: 0.035 + Math.random() * 0.05,
    phase: Math.random() * 6.3,
  }));

/** Light snow and confetti, over every page. */
export function SkyLayers() {
  const [flakes] = useState(newFlakes);
  const drawSnow = useCallback(
    (x, W, H, now) => {
      x.fillStyle = '#ffffffd0';
      x.beginPath();
      for (const f of flakes) {
        const y = (((f.y + (now / 1000) * f.speed) % 1.04) - 0.02) * H;
        const X = f.x * W + Math.sin(now / 1600 + f.phase) * 18;
        x.moveTo(X + f.r, y);
        x.arc(X, y, f.r, 0, 6.2832);
      }
      x.fill();
    },
    [flakes],
  );
  return (
    <>
      <AnimatedCanvas className="snow" draw={drawSnow} />
      <canvas className="confetti" ref={attachConfetti} aria-hidden="true" />
    </>
  );
}
