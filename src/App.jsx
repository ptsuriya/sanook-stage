import { SkyLayers } from './components/SkyLayers.jsx';
import { SvgDefs } from './components/Decorations.jsx';
import { Menu } from './components/Menu.jsx';
import { ToastProvider } from './components/Toast.jsx';
import { GAMES } from './games/index.js';
import { useHash } from './hooks/useHash.js';

export function App() {
  const mode = useHash();
  const Game = GAMES[mode]?.component;
  return (
    <ToastProvider>
      <SvgDefs />
      {Game ? <Game key={mode} mode={mode} {...GAMES[mode]} /> : <Menu />}
      <SkyLayers />
    </ToastProvider>
  );
}
