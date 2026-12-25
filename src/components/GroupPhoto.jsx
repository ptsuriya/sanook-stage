import { useEffect, useRef, useState } from 'react';
import { hit, tone } from '../audio/engine.js';
import { headOf } from '../draw/heads.js';
import { confetti, rain } from '../effects/confetti.js';
import { drawGroup, makeGroup } from '../gala/group.js';
import { useEscape } from '../hooks/useKey.js';
import { createTimeline } from '../lib/timeline.js';
import { AnimatedCanvas } from './AnimatedCanvas.jsx';

/** Everybody together at the end; 3-2-1, and they hold still for the room's cameras. */
export function GroupPhoto({ people, sign, onClose }) {
  const [group] = useState(() => makeGroup(people));
  const [step, setStep] = useState('ready');
  const timeline = useRef(null);
  useEffect(() => {
    people.forEach(headOf); // start loading the pictures
    timeline.current = createTimeline();
    confetti();
    return () => {
      timeline.current.cancel();
      rain(false);
    };
  }, [people]);
  useEscape(onClose);

  const takePicture = async () => {
    const { later, pause } = timeline.current;
    setStep('taking');
    group.shot = 0;
    for (const count of ['3', '2', '1']) {
      Object.assign(group, { count, countAt: performance.now() });
      tone(660, 0, 0.16, 0.2, 'square');
      await pause(850);
    }
    Object.assign(group, { count: '', shot: performance.now() });
    hit(1.5, 3200, 0.05);
    later(90, () => hit(1, 1700, 0.07));
    tone(1760, 0.05, 0.5, 0.1, 'sine');
    await pause(6000);
    setStep('taken');
  };
  return (
    <div className="group" role="dialog" aria-modal="true" aria-label="ภาพหมู่">
      <AnimatedCanvas draw={(x, W, H, now) => drawGroup(x, W, H, now, group, sign)} />
      {step !== 'taking' && (
        <div className="group-bar">
          <button className="main" autoFocus onClick={takePicture}>
            {step === 'taken' ? 'ถ่ายอีกรูป' : 'ถ่ายรูป'}
          </button>
          <button onClick={onClose}>กลับกระดาน</button>
        </div>
      )}
    </div>
  );
}
