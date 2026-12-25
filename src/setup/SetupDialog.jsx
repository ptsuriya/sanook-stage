import { useEffect, useRef, useState } from 'react';
import { ConfirmButton } from '../components/ConfirmButton.jsx';
import { plateTotal, prizeTotal } from '../game/prizes.js';
import { PeopleEditor } from './PeopleEditor.jsx';
import { PrizeEditor } from './PrizeEditor.jsx';
import { TextEditor } from './TextEditor.jsx';

const HEADINGS = { exchange: 'คนในกล่องของขวัญ', prize: 'รูปบนแผ่นป้าย', race: 'คนที่ลงแข่ง' };

function summaryOf(state, mode) {
  const people = state.faces.length;
  const prizes = prizeTotal(state);
  if (!people) return 'ใส่รูปหรือชื่ออย่างน้อย 1 คนก่อน';
  if (mode === 'exchange') return `${people} คน ${people} กล่อง`;
  if (mode === 'race') return `${people} คนลงแข่ง ${prizes ? `ของรางวัล ${prizes} ชิ้น` : 'ไม่มีของรางวัล'}`;
  const plates = plateTotal(state);
  const difference =
    prizes < plates
      ? `จะมีป้ายเปล่า ${plates - prizes} ป้าย`
      : prizes > plates
        ? `ของเกินมา ${prizes - plates} ชิ้น จะถูกสุ่มออก ถ้าอยากให้ครบ ติ๊กใช้รูปซ้ำใต้รายการของรางวัล`
        : 'พอดีทุกป้าย';
  return `${plates} ป้าย ของรางวัล ${prizes} ชิ้น ${difference}`;
}
const EMPTY = { faces: [], prizes: [], plates: [], winners: [], turn: {}, show: {} };
/* a change to one of these means that the board has to be dealt again */
const DEALT_FROM = ['faces', 'prizes', 'dud', 'repeat'];

/** Names, pictures, prizes and texts. Changes are saved at once; onDone(changed) tells whether to deal again. */
export function SetupDialog({ store, state, mode, onDone }) {
  const [before] = useState(state);
  const done = useRef(null);
  useEffect(() => done.current.focus(), []);
  const finish = () => {
    const now = store.get();
    onDone(DEALT_FROM.some((k) => now[k] !== before[k]));
  };
  return (
    <div className="setup" role="dialog" aria-modal="true" aria-label="ตั้งค่าเกม">
      <div className="top">
        <h2>ตั้งค่าเกม</h2>
        <button className="main" ref={done} onClick={finish}>
          เสร็จแล้ว
        </button>
        <div className="summary" aria-live="polite">
          {summaryOf(state, mode)}
        </div>
      </div>
      <div className="cols">
        <PeopleEditor
          store={store}
          faces={state.faces}
          heading={HEADINGS[mode]}
          withLeaders={mode !== 'prize'}
        />
        <section>
          {mode !== 'exchange' && <PrizeEditor store={store} state={state} mode={mode} />}
          {mode !== 'prize' && <TextEditor store={store} texts={state.texts} mode={mode} />}
          <ConfirmButton className="wipe" ask="กดอีกครั้งเพื่อล้างทั้งหมด กู้คืนไม่ได้" onConfirm={() => store.set(EMPTY)}>
            ล้างรูป ชื่อ และผลทั้งหมด
          </ConfirmButton>
          <p>รูปและชื่อเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น</p>
        </section>
      </div>
    </div>
  );
}
