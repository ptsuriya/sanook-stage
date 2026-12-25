import { audio, tone } from '../audio/engine.js';
import { useKey } from '../hooks/useKey.js';
import { Icon } from './Icon.jsx';
import { useToast } from './Toast.jsx';

const LOUDER = { '+': 10, '=': 10, '-': -10, _: -10 };
const isTyping = (target) => /^(text|number|textarea)$/.test(target.type || '');

/** Volume slider, mute button, and the + and - keys. */
export function SoundControls({ store, state }) {
  const toast = useToast();
  const percent = Math.round(state.volume * 100);
  const setPercent = (value) => {
    const volume = Math.max(0, Math.min(150, value)) / 100;
    store.set({ volume, sound: true });
    audio();
    return Math.round(volume * 100);
  };
  useKey((e) => {
    const step = LOUDER[e.key];
    if (!step || e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
    toast(`ความดัง ${setPercent(percent + step)}%`);
  });
  const label = state.sound ? 'ปิดเสียง' : 'เปิดเสียง';
  return (
    <>
      <label className="volume" title="ความดัง (ปุ่ม + และ -)">
        <input
          type="range"
          min="0"
          max="150"
          step="5"
          value={percent}
          aria-label="ความดัง"
          onChange={(e) => setPercent(+e.target.value)}
          onPointerUp={() => tone(660, 0, 0.18, 0.16, 'triangle')}
        />
        <output>{state.sound ? `${percent}%` : 'ปิด'}</output>
      </label>
      <button
        className="icon"
        aria-label={label}
        title={label}
        onClick={() => store.set({ sound: !state.sound })}
      >
        <Icon name={state.sound ? 'sound' : 'mute'} />
      </button>
    </>
  );
}
