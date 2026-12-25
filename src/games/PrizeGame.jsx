import { useEffect, useState } from 'react';
import { audio, hit, loadSounds } from '../audio/engine.js';
import { Board } from '../components/Board.jsx';
import { GameShell } from '../components/GameShell.jsx';
import { Note } from '../components/Note.jsx';
import { placeOf, RevealStage } from '../components/RevealStage.jsx';
import { PlateFront, WordSlip } from '../components/Tiles.jsx';
import { useToast } from '../components/Toast.jsx';
import { drawFace } from '../draw/faces.js';
import { svgUrl } from '../draw/svg.js';
import { dealPrizes, openPlate, prizeResults } from '../game/prizes.js';
import { useGame, useGameState } from '../hooks/useGame.js';
import { SetupDialog } from '../setup/SetupDialog.jsx';
import { pickEnding } from '../stage/endings.js';

/** Prize plates: choose a plate and see which prize is behind it. */
export function PrizeGame({ mode, ...labels }) {
  const store = useGame(mode, dealPrizes);
  return store && <Prizes store={store} labels={labels} />;
}

const labelOf = (plate, i) => `ป้าย ${i + 1} ${plate.name}${plate.open ? ` ได้ ${plate.prize.name}` : ''}`;
const renderTile = (plate, i) =>
  plate.open ? (
    <>
      <WordSlip text={plate.prize.name} dud={plate.prize.dud} />
      <span className="num">{i + 1}</span>
    </>
  ) : (
    <PlateFront plate={plate} number={i + 1} />
  );
const pictureOf = (plate) => {
  if (plate.text) return null;
  return plate.img || svgUrl(drawFace(plate.art || 0), 640, 640);
};

function messageOf({ faces, plates }, finished) {
  if (!plates.length) return 'ยังไม่มีป้ายในเกม กด "แก้รูปและของ" เพื่อเริ่ม';
  if (finished) return 'เปิดครบทุกป้ายแล้ว';
  return faces.some((f) => f.sample) ? 'ตอนนี้เป็นตัวอย่าง ลองเล่นได้เลย หรือใส่รูปและของรางวัลของคุณเอง' : '';
}

function Prizes({ store, labels }) {
  const state = useGameState(store);
  const toast = useToast();
  const [reveal, setReveal] = useState(null);
  const [editing, setEditing] = useState(false);
  useEffect(() => loadSounds(['roll']), []);

  const { plates } = state;
  const closed = plates.filter((p) => !p.open).length;
  const finished = plates.length > 0 && !closed;

  const choose = (i, tile) => {
    audio();
    const plate = plates[i];
    const from = placeOf(tile);
    const { dud } = plate.prize;
    if (plate.open) return setReveal({ i, plate, opening: { from, dud, fresh: false } });
    const [ending] = pickEnding({}, {});
    setReveal({
      i,
      plate,
      opening: { from, dud, fresh: true, ending, picture: pictureOf(plate), label: i + 1, skin: i },
    });
  };
  const restart = () => {
    store.set((s) => dealPrizes(s));
    hit(0.6, 700, 0.2);
    toast('สลับของรางวัลใหม่แล้ว');
  };
  const finishSetup = (changed) => {
    if (changed) store.set((s) => dealPrizes(s, true));
    setEditing(false);
  };
  const title = reveal && `ป้ายที่ ${reveal.i + 1} ${reveal.plate.name}`;
  return (
    <>
      <GameShell
        {...labels}
        store={store}
        state={state}
        status={plates.length > 0 && `เหลือ ${closed} จาก ${plates.length} ป้าย`}
        covered={!!reveal || editing}
        busy={!!reveal}
        hasResults={closed < plates.length}
        onEdit={() => setEditing(true)}
        onRestart={restart}
        above={<Note message={messageOf(state, finished)} results={finished && prizeResults(state)} />}
      >
        <Board plates={plates} renderTile={renderTile} labelOf={labelOf} onChoose={choose} />
      </GameShell>
      {reveal && (
        <RevealStage
          opening={reveal.opening}
          front={<PlateFront plate={reveal.plate} number={reveal.i + 1} />}
          slip={<WordSlip text={reveal.plate.prize.name} />}
          title={title}
          result={title}
          closeLabel="กลับกระดาน"
          onOpen={() => store.set((s) => openPlate(s, reveal.i))}
          onClose={() => setReveal(null)}
        />
      )}
      {editing && <SetupDialog store={store} state={state} mode="prize" onDone={finishSetup} />}
    </>
  );
}
