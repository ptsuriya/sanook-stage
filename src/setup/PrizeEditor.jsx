import { useState } from 'react';
import { prizeTotal } from '../game/prizes.js';
import { uid } from '../lib/random.js';
import { linesOf, useList } from './useList.js';

const MOST = 200;
const quantity = (value) => Math.max(0, Math.min(MOST, Math.floor(+value) || 0));
/** "หมอนผ้าห่ม x3" means three of them. */
const parsePrize = (line) => {
  const m = line.match(/^(.+?)\s+[x×*]\s*(\d{1,3})$/i);
  return { id: uid(), name: (m ? m[1] : line).slice(0, 80), qty: m ? quantity(m[2]) : 1 };
};

export function PrizeEditor({ store, state, mode }) {
  const prizes = useList(store, 'prizes');
  const [more, setMore] = useState('');
  const add = () => {
    const added = linesOf(more).map(parsePrize);
    if (added.length) prizes.add(added);
    setMore('');
  };
  const forPlates = mode === 'prize';
  const tooMany = state.repeat || prizeTotal(state) > state.faces.length;
  return (
    <>
      <h2>{forPlates ? 'ของรางวัลข้างใน' : 'ของรางวัล (ไม่ใส่ก็ได้)'}</h2>
      <p>{forPlates ? 'ชื่อจะขึ้นเต็มแผ่นตอนดึงออกมา' : 'ถ้าใส่ จะเลือกได้ว่ารอบไหนแจกอะไร'}</p>
      {state.prizes.map((prize, i) => (
        <div className="prize-row" key={prize.id}>
          <input
            value={prize.name}
            placeholder="ชื่อของรางวัล"
            maxLength={80}
            aria-label={`ชื่อของรางวัล ${i + 1}`}
            onChange={(e) => prizes.update(prize.id, { name: e.target.value })}
          />
          <input
            className="quantity"
            type="number"
            min={0}
            max={MOST}
            value={prize.qty}
            aria-label={`จำนวน ${prize.name}`}
            onChange={(e) => prizes.update(prize.id, { qty: quantity(e.target.value) })}
          />
          <button className="x" aria-label={`ลบ ${prize.name}`} onClick={() => prizes.remove(prize)}>
            ×
          </button>
        </div>
      ))}
      <label className="lab">
        เพิ่มของรางวัล บรรทัดละอย่าง ใส่จำนวนต่อท้ายได้ เช่น หมอนผ้าห่ม x3
        <textarea rows="3" value={more} onChange={(e) => setMore(e.target.value)} onBlur={add} />
      </label>
      <button className="add" onClick={add}>
        เพิ่มของรางวัล
      </button>
      {forPlates && tooMany && (
        <label className="opt">
          <input
            type="checkbox"
            checked={state.repeat}
            onChange={(e) => store.set({ repeat: e.target.checked })}
          />
          <span>ถ้าของเยอะกว่ารูป ให้ใช้รูปซ้ำจนครบทุกชิ้น</span>
        </label>
      )}
      {forPlates && (
        <label className="lab">
          ข้อความเมื่อเปิดเจอป้ายเปล่า
          <input maxLength={60} value={state.dud} onChange={(e) => store.set({ dud: e.target.value })} />
        </label>
      )}
    </>
  );
}
