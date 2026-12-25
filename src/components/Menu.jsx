import { useEffect, useState } from 'react';
import { menuGift, menuPlate } from '../draw/cards.js';
import { runner } from '../draw/people/runner.js';
import { santa } from '../draw/people/santa.js';
import { GAMES } from '../games/index.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';
import { Credits } from './Credits.jsx';
import { Pine, SnowyGround } from './Decorations.jsx';

const RUNNERS = [
  { art: 1, at: 0.26, lane: 0.72, no: 6 },
  { art: 2, at: 0.53, lane: 0.84, no: 3 },
  { art: 8, at: 0.79, lane: 0.97, no: 1 },
].map(({ art, ...r }) => ({ ...r, f: { art, name: '' } }));

function drawTrack(x, W, H, now) {
  const bands = [
    ['#7cc9ea', 0, 1],
    ['#ffd91a', 0.36, 0.1],
    ['#c65a3a', 0.46, 0.54],
  ];
  for (const [color, y, h] of bands) {
    x.fillStyle = color;
    x.fillRect(0, H * y, W, H * h);
  }
  x.fillStyle = '#ffffffb0';
  for (let i = 0; i < 4; i++) x.fillRect(0, H * (0.5 + i * i * 0.045 + i * 0.03), W, 2);
  RUNNERS.forEach((r, i) => {
    const s = H * 0.72 * (0.8 + 0.25 * r.lane);
    const X = W * (r.at + Math.sin(now / 900 + r.no) * 0.035);
    x.fillStyle = '#2b061045';
    x.beginPath();
    x.ellipse(X, H * r.lane, s * 0.17, s * 0.03, 0, 0, 7);
    x.fill();
    x.save();
    x.translate(X, H * r.lane);
    runner(x, { ...r, ph: now * 0.011 + i * 2.1 }, s, 1, false);
    x.restore();
  });
}
/** Santa crosses the top of the menu now and then. */
function drawSleigh(x, W, H, now, t0) {
  const t = ((now - t0) / 1000) % 16;
  const s = H * 0.5;
  if (t < 11)
    santa(x, -s + ((W + s * 2) * t) / 11, H * 0.78 + Math.sin(t * 2) * H * 0.05, s, now / 90, 0.6, []);
}
const ART = {
  exchange: <span className="art" dangerouslySetInnerHTML={{ __html: menuGift }} />,
  prize: <span className="art" dangerouslySetInnerHTML={{ __html: menuPlate }} />,
  race: (
    <span className="art">
      <AnimatedCanvas draw={drawTrack} />
    </span>
  ),
};

export function Menu() {
  const [t0] = useState(() => performance.now());
  useEffect(() => {
    document.title = 'เกมปาร์ตี้';
  }, []);
  return (
    <main className="menu">
      <Pine side="l" />
      <Pine side="r" />
      <SnowyGround />
      <AnimatedCanvas className="sleigh" draw={(x, W, H, now) => drawSleigh(x, W, H, now, t0)} />
      <h1>เลือกเกม</h1>
      <div className="cards">
        {Object.entries(GAMES).map(([mode, { title, hint }]) => (
          <a key={mode} href={`#${mode}`}>
            {ART[mode]}
            <b>{title}</b>
            <small>{hint}</small>
          </a>
        ))}
      </div>
      <Credits />
    </main>
  );
}
