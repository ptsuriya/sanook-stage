import { callName, personOf } from '../game/exchange.js';
import { Picture } from './Picture.jsx';

/** Whose turn it is in the gift exchange, and what they can do. */
export function TurnBar({ state, busy, onDraw, onLuck, onSplit, onMix }) {
  const { turn, plates, split } = state;
  const started = plates.some((p) => p.open);
  const face = turn.now && personOf(state, turn.now);
  const closed = plates.filter((p) => !p.open).length;
  const text = face
    ? `ตาของ ${callName(state, turn.now)} เลือกกล่องได้เลย`
    : started
      ? 'วงนี้จบแล้ว สุ่มคนต่อไป'
      : 'เริ่มด้วยการสุ่มคนแรก';
  return (
    <div className="turn">
      {face && (
        <span className="pic">
          <Picture face={face} />
        </span>
      )}
      <strong>{text}</strong>
      {!(face && started) && (
        <button className={face ? 'pick' : 'pick main'} onClick={onDraw} disabled={busy}>
          {face ? 'สุ่มคนแรกใหม่' : started ? 'สุ่มคนต่อไป' : 'สุ่มคนแรก'}
        </button>
      )}
      {face && (
        <button className="lucky-go" onClick={onLuck} disabled={busy}>
          ใช้ดวง
        </button>
      )}
      {started && (
        <button aria-pressed={split} onClick={onSplit} disabled={busy}>
          {split ? 'ดูรวมทุกป้าย' : 'เหลือป้ายไหนบ้าง'}
        </button>
      )}
      {closed > 1 && (
        <button onClick={onMix} disabled={busy}>
          เรียงกล่องใหม่
        </button>
      )}
    </div>
  );
}
