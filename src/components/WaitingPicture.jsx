import { useState } from 'react';
import { drawWaiting } from '../draw/waiting.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';

/** Somebody who came out of a box earlier, warming up for the races. */
export function WaitingPicture({ face, number }) {
  const [t0] = useState(() => performance.now());
  const draw = (x, W, H, now) => drawWaiting(x, W, H, (now - t0) / 1000, now, { f: face, no: number, ph: 0 });
  return (
    <span className="prize person">
      <span className="who">
        <span className="pic">
          <AnimatedCanvas draw={draw} sharpness={1.5} />
        </span>
      </span>
    </span>
  );
}
