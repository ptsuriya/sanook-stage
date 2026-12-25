import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { audio, loadSounds } from '../audio/engine.js';
import { RACE_SOUNDS } from '../audio/sports.js';
import { GameShell } from '../components/GameShell.jsx';
import { GroupPhoto } from '../components/GroupPhoto.jsx';
import { useToast } from '../components/Toast.jsx';
import { Winners } from '../components/Winners.jsx';
import { rain } from '../effects/confetti.js';
import * as rules from '../game/races.js';
import { useGame, useGameState } from '../hooks/useGame.js';
import { createRaceScene } from '../race/scene.js';
import { SetupDialog } from '../setup/SetupDialog.jsx';

/** Prize races: a random sport each time; the winner takes the prize and leaves the field. */
export function RaceGame({ mode, ...labels }) {
  const store = useGame(mode, rules.dealSports);
  return store && <Races store={store} labels={labels} />;
}

function Races({ store, labels }) {
  const state = useGameState(store);
  const toast = useToast();
  const canvas = useRef(null);
  const scene = useRef(null);
  const [race, setRace] = useState({ state: 'ready' });
  const [view, setView] = useState('race');
  const [chosen, setChosen] = useState('');

  const lineUp = useCallback(() => {
    store.set(rules.dealSports);
    const now = store.get();
    const entrants = rules.stillRacing(now).map((f) => rules.entrantOf(now, f));
    scene.current.lineUp(entrants, now.sports.at(-1));
  }, [store]);

  const begin = useEffectEvent(() => {
    loadSounds(['roll', ...RACE_SOUNDS]);
    scene.current = createRaceScene(canvas.current, {
      onState: setRace,
      getBanner: () => store.get().texts.banner,
      onFinish: (face, prize) => {
        store.set((s) => rules.addWinner(s, face, prize));
        return store.get().winners.length;
      },
    });
    lineUp();
    return () => scene.current.destroy();
  });
  useEffect(() => begin(), []);

  // the line-up follows the list of people, also while heads are still being cut out
  const { faces } = state;
  const refresh = useEffectEvent(() => race.state === 'ready' && lineUp());
  useEffect(() => refresh(), [faces]);

  const racers = rules.stillRacing(state);
  const alone = rules.lastOneLeft(state);
  const finished = !racers.length && state.winners.length > 0;
  const ready = race.state === 'ready';
  const canRace = ready && racers.length > 1;
  const prizes = rules.prizesLeft(state);
  // the prize stays chosen while there are some left, then moves on to the next one
  const prize = !state.pickPrize ? '' : (prizes.find((p) => p.name === chosen) ?? prizes[0])?.name || '';

  const start = () => {
    audio();
    scene.current.start({ strange: rules.strangeness(state), prize });
    store.set(rules.spendSport);
  };
  const next = () => {
    audio();
    rain(false);
    if (!alone) return lineUp();
    store.set(rules.dealSports);
    scene.current.honourLast(rules.entrantOf(state, racers[0]), store.get().sports.at(-1), prize);
  };
  const choosePrize = (e) => {
    setChosen(e.target.value);
    store.set({ pickPrize: !!e.target.value });
  };
  const returnWinner = (i) => {
    if (!ready) return toast('คืนคนได้หลังกดแข่งรอบต่อไป');
    store.set((s) => rules.returnWinner(s, i));
    lineUp();
  };
  const restart = () => {
    store.set({ winners: [], sports: [], sportRound: 0 });
    lineUp();
    toast('ทุกคนกลับเข้าแข่งแล้ว');
  };
  const running = ['count', 'run', 'finish'].includes(race.state);
  const nextLabel = alone ? 'ฉลองคนสุดท้าย' : racers.length > 1 ? 'แข่งรอบต่อไป' : 'ดูผลทั้งหมด';
  return (
    <>
      <GameShell
        {...labels}
        store={store}
        state={state}
        status={`เหลือแข่ง ${racers.length} คน`}
        covered={view !== 'race'}
        busy={running}
        hasResults={state.winners.length > 0}
        onEdit={() => setView('setup')}
        onRestart={restart}
      >
        <div className="race">
          <canvas className="track" ref={canvas} role="img" aria-label="สนามวิ่งแข่ง" />
          {ready && <Winners state={state} all={finished} onReturn={returnWinner} />}
          {ready && !canRace && !alone && (
            <p className={finished ? 'message low' : 'message'}>
              {finished ? 'แข่งครบทุกคนแล้ว' : `ต้องมีคนอย่างน้อย 2 คน กด "${labels.editLabel}"`}
            </p>
          )}
          <div className="race-bar">
            {canRace && prizes.length > 0 && (
              <label className="prize-pick">
                ของรอบนี้{' '}
                <select value={prize} onChange={choosePrize}>
                  <option value="">ไม่ระบุของ เอาแค่ผู้ชนะ</option>
                  {prizes.map(({ name, n }) => (
                    <option key={name} value={name}>{`${name} (เหลือ ${n})`}</option>
                  ))}
                </select>
              </label>
            )}
            {canRace && (
              <>
                <button onClick={() => scene.current.mixPlaces()}>สลับตำแหน่ง</button>
                <button className="main big" onClick={start}>
                  ปล่อยตัว!
                </button>
              </>
            )}
            {(race.state === 'done' || (ready && alone)) && (
              <button className="main big" autoFocus onClick={next}>
                {nextLabel}
              </button>
            )}
            {ready && finished && (
              <button className="main big" onClick={() => setView('group')}>
                ถ่ายภาพหมู่
              </button>
            )}
          </div>
        </div>
      </GameShell>
      {view === 'group' && (
        <GroupPhoto people={state.faces} sign={state.texts.sign} onClose={() => setView('race')} />
      )}
      {view === 'setup' && (
        <SetupDialog store={store} state={state} mode="race" onDone={() => setView('race')} />
      )}
    </>
  );
}
