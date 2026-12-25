import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { audio, configure, hit, loadSounds } from '../audio/engine.js';
import { shuffleOnBoard, tilePlaces, travel } from '../board/motion.js';
import { Board } from '../components/Board.jsx';
import { GameShell } from '../components/GameShell.jsx';
import { GroupPhoto } from '../components/GroupPhoto.jsx';
import { LuckDialog } from '../components/LuckDialog.jsx';
import { LuckDraw } from '../components/LuckDraw.jsx';
import { Note } from '../components/Note.jsx';
import { PersonDraw } from '../components/PersonDraw.jsx';
import { placeOf, RevealStage } from '../components/RevealStage.jsx';
import { BoxFront, boxPicture, PersonSlip } from '../components/Tiles.jsx';
import { useToast } from '../components/Toast.jsx';
import { TurnBar } from '../components/TurnBar.jsx';
import { WaitingPicture } from '../components/WaitingPicture.jsx';
import { NO_NAME } from '../game/defaults.js';
import * as rules from '../game/exchange.js';
import { useGame, useGameState } from '../hooks/useGame.js';
import { SetupDialog } from '../setup/SetupDialog.jsx';
import { pickEnding } from '../stage/endings.js';

/** Gift exchange: every box holds a person, and whoever comes out draws next. */
export function ExchangeGame({ mode, ...labels }) {
  const store = useGame(mode, rules.dealBoxes);
  return store && <Exchange store={store} labels={labels} />;
}

const labelOf = (plate) => `กล่อง ${plate.box + 1}${plate.open ? ` ได้ ${plate.name || NO_NAME}` : ''}`;
const renderTile = (plate) =>
  plate.open ? (
    <>
      <PersonSlip plate={plate} />
      <span className="num">{plate.box + 1}</span>
    </>
  ) : (
    <BoxFront plate={plate} />
  );

function messageOf({ faces, plates }, finished) {
  if (!plates.length) return 'ยังไม่มีใครในเกม กด "แก้รายชื่อ" เพื่อเริ่ม';
  if (finished) return 'จับครบทุกกล่องแล้ว';
  return faces.some((f) => f.sample) ? 'ตอนนี้เป็นชื่อตัวอย่าง ลองเล่นได้เลย หรือใส่ชื่อของคุณเอง' : '';
}

function Exchange({ store, labels }) {
  const state = useGameState(store);
  const toast = useToast();
  const board = useRef(null);
  const [view, setView] = useState({ name: 'board' }); // which dialog is open, with what it needs
  const [lucky, setLucky] = useState(-1);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    loadSounds(['roll']);
    configure({ rollGain: 0.5 }); // the pulls are the thing to hear
    return () => configure({ rollGain: 1 });
  }, []);

  const { plates, turn } = state;
  const closed = plates.filter((p) => !p.open).length;
  const finished = plates.length > 0 && !closed;
  const show = (name, more) => setView({ name, ...more });
  const backToBoard = () => show('board');

  const choose = (i, tile) => {
    if (moving) return;
    if (!plates[i].open && !turn.now) return toast('สุ่มคนก่อน แล้วค่อยเลือกกล่อง');
    audio();
    setLucky(-1);
    if (plates[i].open)
      return show('stage', {
        i,
        plate: plates[i],
        opening: { from: placeOf(tile), fresh: false, isPerson: true },
      });
    store.set((s) => ({ plates: rules.settleBox(s, i) }));
    const now = store.get();
    const plate = now.plates[i];
    const progress = { opened: plates.length - closed, total: plates.length, exchange: true };
    const [ending, next] = pickEnding(now.show, progress);
    store.set({ show: next });
    const self = rules.drewThemself(now, i);
    const look = { isPerson: true, picture: boxPicture(plate), label: plate.box + 1, skin: plate.skin };
    show('stage', {
      i,
      plate,
      drawer: turn.now,
      opening: { from: placeOf(tile), fresh: true, ending, self, ...look },
    });
  };
  const closeStage = () => {
    backToBoard();
    if (view.opening.fresh && finished) setTimeout(() => show('group'), 650);
  };
  const putBack = () => {
    store.set((s) => rules.dealBoxes(s, true));
    backToBoard();
    toast('ปิดกล่องแล้ว สลับกับกล่องที่เหลือใหม่');
  };
  const mix = async () => {
    audio();
    setLucky(-1);
    setMoving(true);
    await shuffleOnBoard(board.current, plates, () =>
      flushSync(() => store.set((s) => ({ plates: rules.mixBoxes(s) }))),
    );
    setMoving(false);
    toast('สลับที่กล่องที่ยังไม่เปิดแล้ว');
  };
  const toggleSplit = async () => {
    audio();
    const before = tilePlaces(board.current);
    const splitting = !state.split;
    setMoving(true);
    flushSync(() => store.set({ split: splitting }));
    await travel(board.current, before, plates, splitting);
    setMoving(false);
  };
  const tryLuck = (kind) => {
    audio();
    const i = rules.luckyBox(state);
    show('luckDraw', { kind, i, number: plates[i].box + 1 });
  };
  const followLuck = () => {
    setLucky(view.i);
    backToBoard();
    toast(`ดวงบอกหมายเลข ${view.number} จะเชื่อดวงหรือเลือกกล่องอื่นก็ได้`);
  };
  const restart = () => {
    setLucky(-1);
    store.set((s) => rules.dealBoxes(s));
    hit(0.6, 700, 0.2);
    toast('สลับคนในกล่องใหม่แล้ว');
  };
  const finishSetup = (changed) => {
    if (changed) store.set((s) => rules.dealBoxes(s, true));
    backToBoard();
  };

  const above = (
    <>
      <Note
        message={messageOf(state, finished)}
        results={finished && rules.exchangeResults(state)}
        onGroupPhoto={finished && (() => show('group'))}
      />
      {closed > 0 && (
        <TurnBar
          state={state}
          busy={moving}
          onDraw={() => {
            audio();
            show('draw', { round: 0 });
          }}
          onLuck={() => show('luck')}
          onSplit={toggleSplit}
          onMix={mix}
        />
      )}
    </>
  );
  return (
    <>
      <GameShell
        {...labels}
        store={store}
        state={state}
        status={plates.length > 0 && `เหลือ ${closed} จาก ${plates.length} กล่อง`}
        covered={view.name !== 'board'}
        busy={moving || ['stage', 'draw', 'luckDraw'].includes(view.name)}
        hasResults={closed < plates.length}
        onEdit={() => show('setup')}
        onRestart={restart}
        above={above}
      >
        <Board
          {...{ plates, lucky, renderTile, labelOf }}
          split={state.split}
          boardRef={board}
          onChoose={choose}
        />
      </GameShell>
      {view.name === 'draw' && (
        <PersonDraw
          key={view.round}
          pool={rules.starters(state)}
          first={closed === plates.length}
          onAgain={() => show('draw', { round: view.round + 1 })}
          onPick={(id) => {
            store.set((s) => rules.start(s, id));
            backToBoard();
          }}
        />
      )}
      {view.name === 'luck' && <LuckDialog onChoose={tryLuck} onClose={backToBoard} />}
      {view.name === 'luckDraw' && (
        <LuckDraw
          kind={view.kind}
          number={view.number}
          numbers={plates.filter((p) => !p.open).map((p) => p.box + 1)}
          onDone={followLuck}
        />
      )}
      {view.name === 'stage' && (
        <ExchangeStage
          {...{ view, state }}
          onOpen={() => !view.opening.self && store.set((s) => rules.openBox(s, view.i))}
          onClose={closeStage}
          onPutBack={putBack}
        />
      )}
      {view.name === 'group' && (
        <GroupPhoto people={state.faces} sign={state.texts.sign} onClose={backToBoard} />
      )}
      {view.name === 'setup' && (
        <SetupDialog store={store} state={state} mode="exchange" onDone={finishSetup} />
      )}
    </>
  );
}

function ExchangeStage({ view, state, ...actions }) {
  const { plate, drawer, opening } = view;
  const name = (id) => rules.callName(state, id);
  const number = plate.box + 1;
  const left = state.plates.some((p) => !p.open);
  const before = plate.by ? `${name(plate.by)} จับได้ ${name(plate.fid)}` : '';
  const after = opening.self ? `${name(plate.fid)} จับได้ตัวเอง!` : `${name(drawer)} จับได้ ${name(plate.fid)}`;
  const next = state.turn.now ? `ต่อไป ${name(state.turn.now)} จับ` : 'กลับกระดาน';
  return (
    <RevealStage
      opening={opening}
      front={<BoxFront plate={plate} />}
      slip={
        opening.fresh ? (
          <PersonSlip plate={plate} />
        ) : (
          <WaitingPicture face={rules.personOf(state, plate.fid) ?? plate} number={number} />
        )
      }
      title={`${name(drawer)} จับกล่องที่ ${number}`}
      result={opening.fresh ? after : `กล่องที่ ${number} ${before}`}
      closeLabel={!opening.fresh ? 'กลับกระดาน' : left ? next : 'ครบทุกคนแล้ว'}
      {...actions}
    />
  );
}
