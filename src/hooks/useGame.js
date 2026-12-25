import { useEffect, useState, useSyncExternalStore } from 'react';
import { configure } from '../audio/engine.js';
import { useToast } from '../components/Toast.jsx';
import { newGame } from '../game/defaults.js';
import { loadGame, saveGame } from '../game/storage.js';
import { createStore } from '../game/store.js';

/**
 * Loads a saved game, or starts a new one with prepare(state), and saves every change.
 * Returns null until the browser's storage has answered.
 */
export function useGame(mode, prepare) {
  const [store, setStore] = useState(null);
  const toast = useToast();
  useEffect(() => {
    let left = false;
    let warned = false;
    const save = (state) =>
      saveGame(mode, state).catch(() => {
        if (!warned) toast('เบราว์เซอร์นี้บันทึกไม่ได้ ถ้าปิดหน้านี้ รูปและผลจะหาย');
        warned = true;
      });
    loadGame(mode)
      .catch(() => null)
      .then((saved) => {
        if (left) return;
        const state = { ...newGame(mode), ...saved };
        const created = createStore(saved ? state : { ...state, ...prepare(state) }, save);
        if (!saved) save(created.get());
        setStore(created);
      });
    return () => {
      left = true;
    };
  }, [mode, prepare, toast]);
  return store;
}

/** The current state of a store, plus the sound settings kept in step with it. */
export function useGameState(store) {
  const state = useSyncExternalStore(store.subscribe, store.get);
  const { sound, volume } = state;
  useEffect(() => configure({ sound, volume }), [sound, volume]);
  return state;
}
