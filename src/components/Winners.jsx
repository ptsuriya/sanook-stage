import { headSource } from '../draw/heads.js';

function Head({ face }) {
  const source = headSource(face);
  if (!source) return <span className="round initials">{(face.name || '?').slice(0, 2)}</span>;
  const [src, cut] = source;
  return <img src={src} alt="" className={cut ? 'cut' : 'round'} />;
}

/** The winners so far. The cross puts somebody back into the field. */
export function Winners({ state, all, onReturn }) {
  if (!state.winners.length) return null;
  return (
    <div className={all ? 'winners all' : 'winners'}>
      {state.winners.map((w, i) => (
        <div className="win" key={w.fid}>
          <Head face={w} />
          <span>
            <b>{`${i + 1}. ${w.name || `หมายเลข ${w.no}`}`}</b>
            {w.prize && <small>{w.prize}</small>}
          </span>
          <button className="x" aria-label={`คืนผู้ชนะที่ ${i + 1} เข้าแข่ง`} onClick={() => onReturn(i)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
