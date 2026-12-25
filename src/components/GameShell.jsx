import { useEffect } from 'react';
import { useLeaveWarning } from '../hooks/useLeaveWarning.js';
import { ConfirmButton } from './ConfirmButton.jsx';
import { Bulbs, Holly } from './Decorations.jsx';
import { Icon } from './Icon.jsx';
import { SoundControls } from './SoundControls.jsx';
import { useToast } from './Toast.jsx';

/**
 * What all games share: the title bar with its buttons, and the frame around the board.
 * covered: a dialog is open over the page. busy: closing the page now would interrupt something.
 */
export function GameShell({
  store,
  state,
  title,
  editLabel,
  status,
  covered,
  busy,
  hasResults,
  onEdit,
  onRestart,
  above,
  children,
}) {
  const toast = useToast();
  useLeaveWarning(busy);
  useEffect(() => {
    document.title = title;
  }, [title]);
  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      toast('เบราว์เซอร์นี้เปิดเต็มจอจากปุ่มนี้ไม่ได้');
    }
  };
  return (
    <div className="app" inert={covered}>
      <header>
        <h1>{title}</h1>
        <span className="status">{status}</span>
        <nav>
          <a className="btn" href="#">
            เมนู
          </a>
          <button onClick={onEdit} disabled={busy}>
            {editLabel}
          </button>
          <ConfirmButton ask="ผลจะหาย กดซ้ำ" when={hasResults} onConfirm={onRestart} disabled={busy}>
            เริ่มรอบใหม่
          </ConfirmButton>
        </nav>
        <SoundControls store={store} state={state} />
        <button className="icon" aria-label="เต็มจอ" title="เต็มจอ" onClick={toggleFull}>
          <Icon name="full" />
        </button>
      </header>
      {above}
      <div className="frame">
        <Holly side="l" />
        <Holly side="r" />
        <Bulbs />
        {children}
      </div>
    </div>
  );
}
