import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { drawGirl, GIRLS } from '../draw/hostess.js';
import { useEscape } from '../hooks/useKey.js';
import { createRevealScene } from '../stage/revealScene.js';
import { Bulbs } from './Decorations.jsx';

const GIRL_ART = GIRLS.map((look) => ({ __html: drawGirl(...look) }));

/** Where a tile is on screen, so that the stage can take over from there. */
export function placeOf(element) {
  const b = element.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width };
}

/**
 * The full-screen reveal of one box or plate. It starts by itself when mounted; the scene (stage/revealScene.js)
 * does the moving, this component holds the words and buttons.
 * opening: { from, fresh, ending, dud, self, isPerson, picture, label, skin }, fixed for one reveal.
 */
export function RevealStage({ opening, front, slip, title, result, closeLabel, onOpen, onClose, onPutBack }) {
  const [step, setStep] = useState(opening.fresh ? 'pulling' : 'done');
  const root = useRef(null);
  const box = useRef(null);
  const card = useRef(null);
  const cover = useRef(null);
  const desk = useRef(null);
  const arms = useRef(null);
  const left = useRef(null);
  const right = useRef(null);
  const button = useRef(null);
  const scene = useRef(null);

  const begin = useEffectEvent(() => {
    const els = {
      root: root.current,
      box: box.current,
      card: card.current,
      cover: cover.current,
      desk: desk.current,
      arms: arms.current,
      girls: [left.current, right.current],
    };
    scene.current = createRevealScene(els, {
      ...opening,
      onOpen,
      onReact: () => setStep('reacting'),
      onDone: () => setStep('done'),
    });
    if (opening.fresh) scene.current.open(opening.ending);
    else scene.current.show();
    return () => scene.current.destroy();
  });
  useEffect(() => begin(), []);
  useEffect(() => {
    if (step === 'done') button.current?.focus();
  }, [step]);

  const close = () => step === 'done' && !opening.self && onClose();
  const putBack = async (e) => {
    e.stopPropagation();
    setStep('closing');
    await scene.current.putBack();
    onPutBack();
  };
  useEscape(close);

  return (
    <div
      className={step === 'pulling' ? 'stage run' : 'stage'}
      role="dialog"
      aria-modal="true"
      aria-label="เปิดกล่อง"
      ref={root}
      onClick={close}
    >
      <Bulbs />
      <div className="say" aria-live="polite">
        {step === 'pulling' ? title : result}
      </div>
      <div className="girl" ref={left} dangerouslySetInnerHTML={GIRL_ART[0]} />
      <div className="girl" ref={right} dangerouslySetInnerHTML={GIRL_ART[1]} />
      <div className="desk" ref={desk} />
      <div className="box" ref={box}>
        <div className="card" ref={card} style={HIDDEN}>
          {slip}
        </div>
        <div className="cover" ref={cover}>
          {opening.fresh && front}
        </div>
      </div>
      <svg className="arms" ref={arms} aria-hidden="true" />
      {step === 'done' && !opening.self && (
        <button className="main go" ref={button}>
          {closeLabel}
        </button>
      )}
      {step === 'done' && opening.self && (
        <button className="main go" ref={button} onClick={putBack}>
          ปิดแล้วจับใหม่
        </button>
      )}
    </div>
  );
}
/* the scene shows the card once the box is on stage */
const HIDDEN = { visibility: 'hidden' };
