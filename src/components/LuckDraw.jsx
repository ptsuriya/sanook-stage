import { useEffect, useEffectEvent, useState } from 'react';
import { roll, tada } from '../audio/engine.js';
import { confetti } from '../effects/confetti.js';
import { LUCK, makeDraw } from '../gala/luck.js';
import { createTimeline } from '../lib/timeline.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';
import { Bulbs } from './Decorations.jsx';

/** Shows a number that was already drawn: drums, a fortune stick, or dice. */
export function LuckDraw({ kind, number, numbers, onDone }) {
  const [draw] = useState(() => makeDraw(number, numbers));
  const [shown, setShown] = useState(false);
  const { ask, draw: drawFrame, play } = LUCK[kind];
  const begin = useEffectEvent(() => {
    const timeline = createTimeline();
    draw.t0 = performance.now();
    const show = async () => {
      await play(timeline);
      setShown(true);
      tada();
      confetti();
      await timeline.pause(2000);
      onDone();
    };
    show();
    return () => {
      timeline.cancel();
      roll(0);
    };
  });
  useEffect(() => begin(), []);
  return (
    <div
      className={kind === 'hilo' ? 'spin run side' : 'spin run'}
      role="dialog"
      aria-modal="true"
      aria-label={ask}
    >
      <Bulbs />
      <AnimatedCanvas
        className="gala"
        draw={(x, W, H, now) => drawFrame(x, W, H, (now - draw.t0) / 1000, draw, now)}
      />
      <h2>{shown ? 'หมายเลขที่ได้' : ask}</h2>
      <strong className="result" aria-live="polite">
        {shown && number}
      </strong>
    </div>
  );
}
