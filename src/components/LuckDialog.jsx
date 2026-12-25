import { LUCK } from '../gala/luck.js';
import { useEscape } from '../hooks/useKey.js';
import { LUCK_ART } from './luckArt.jsx';

/** Three ways to let luck choose a number. */
export function LuckDialog({ onChoose, onClose }) {
  useEscape(onClose);
  return (
    <div className="luck" role="dialog" aria-modal="true" aria-label="ใช้ดวงเลือกหมายเลข">
      <h2>ให้ดวงเลือกหมายเลข</h2>
      <div>
        {Object.entries(LUCK).map(([kind, { title, hint }], i) => (
          <button key={kind} autoFocus={!i} onClick={() => onChoose(kind)}>
            {LUCK_ART[kind]}
            <b>{title}</b>
            <small>{hint}</small>
          </button>
        ))}
      </div>
      <button className="never" onClick={onClose}>
        ไม่ใช้ดวงแล้ว
      </button>
    </div>
  );
}
