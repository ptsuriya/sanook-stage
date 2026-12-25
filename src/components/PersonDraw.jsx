import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { clap, hit, roll, tada, tone } from '../audio/engine.js';
import { portraitOf } from '../draw/heads.js';
import { confetti } from '../effects/confetti.js';
import { drawReel, makeReel, PULLED, ROLL_SECONDS } from '../gala/reel.js';
import { dice } from '../lib/random.js';
import { createTimeline } from '../lib/timeline.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';
import { Bulbs } from './Decorations.jsx';

async function playReel(reel, { later, pause }) {
  tone(180, 0.3, 0.3, 0.1, 'sawtooth', 90);
  await pause(PULLED * 1000);
  hit(1.3, 140, 0.3);
  hit(0.8, 1100, 0.12);
  reel.sing0 = performance.now();
  later(260, () => (reel.micAt = performance.now()));
  for (let k = 0; k < 8; k++) {
    roll(0.12 + k * 0.05);
    await pause(ROLL_SECONDS * 125);
  }
  roll(0);
  reel.stopAt = performance.now();
  hit(1.1, 180, 0.3);
  tada();
  confetti();
  later(450, () => {
    clap(true);
    confetti();
  });
}

/** Draws one person from the pool, with everyone in it equally likely. Mounting it draws; "again" mounts a new one. */
export function PersonDraw({ pool, first, onAgain, onPick }) {
  const [picked] = useState(() => pool[dice(pool.length)]);
  const [reel] = useState(() => makeReel(pool, picked));
  const [won, setWon] = useState(false);
  const ok = useRef(null);
  const begin = useEffectEvent(() => {
    const timeline = createTimeline();
    pool.forEach(portraitOf); // start loading the pictures
    reel.t0 = performance.now();
    reel.sing0 = reel.micAt = reel.stopAt = 0;
    playReel(reel, timeline).then(() => setWon(true));
    return () => {
      timeline.cancel();
      roll(0);
      clap(false);
    };
  });
  useEffect(() => begin(), []);
  useEffect(() => {
    if (won) ok.current.focus();
  }, [won]);
  const ask = first ? 'ใครจะได้จับเป็นคนแรก?' : 'ใครจะได้จับต่อไป?';
  const answer = first ? 'คนแรกที่ได้จับ' : 'คนต่อไปที่ได้จับ';
  return (
    <div className={won ? 'spin won' : 'spin run'} role="dialog" aria-modal="true" aria-label="สุ่มคนจับ">
      <Bulbs />
      <AnimatedCanvas className="gala" draw={(x, W, H, now) => drawReel(x, W, H, now, reel)} />
      <h2>{won ? answer : ask}</h2>
      <strong className="result" aria-live="polite">
        {won && (picked.name.trim() || 'คนนี้เลย!')}
      </strong>
      <div>
        <button className="again" onClick={onAgain}>
          สุ่มใหม่
        </button>
        <button className="main" ref={ok} onClick={() => onPick(picked.id)}>
          เริ่มแลกของขวัญ
        </button>
      </div>
    </div>
  );
}
