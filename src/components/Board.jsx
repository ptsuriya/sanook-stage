import { useCallback, useLayoutEffect, useRef } from 'react';
import { boardSizes, isSplit } from '../board/fit.js';
import { fitText } from '../draw/fitText.js';

/**
 * All tiles, as large as fits. renderTile(plate, i) gives what is on a tile and labelOf(plate, i) its spoken name.
 * boardRef gives the games the element, for the animations.
 */
export function Board({ plates, split = false, lucky = -1, renderTile, labelOf, onChoose, boardRef }) {
  const own = useRef(null);
  const ref = boardRef ?? own;
  const twoParts = isSplit(plates, split);

  const fit = useCallback(() => {
    const board = ref.current;
    if (!board || !plates.length) return;
    const { tile, small, scrolls } = boardSizes(
      plates,
      split,
      board.clientWidth - 34,
      board.clientHeight - 30,
    );
    board.classList.toggle('scrolls', scrolls);
    board.style.setProperty('--w', `${tile}px`);
    board.style.setProperty('--wo', `${small}px`);
    board.style.setProperty('--grow', 1 + 12 / tile);
    board.querySelectorAll('.prize').forEach(fitText);
  }, [plates, split, ref]);

  useLayoutEffect(() => {
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [fit, ref]);

  return (
    <div className={twoParts ? 'board split' : 'board'} ref={ref}>
      {plates.map((plate, i) => (
        <button
          key={i}
          className={['tile', plate.open && 'open', i === lucky && 'lucky'].filter(Boolean).join(' ')}
          aria-label={labelOf(plate, i)}
          onClick={(e) => onChoose(i, e.currentTarget)}
        >
          {renderTile(plate, i)}
        </button>
      ))}
    </div>
  );
}
