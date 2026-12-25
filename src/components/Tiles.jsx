import { drawBox } from '../draw/boxes.js';
import { svgUrl } from '../draw/svg.js';
import { Picture } from './Picture.jsx';

export const boxPicture = (plate) => svgUrl(drawBox(plate.skin), 400, 400);

/** The closed side of a tile: a gift box with its number. */
export const BoxFront = ({ plate }) => (
  <span className="face plain">
    <span className="pic">
      <img src={boxPicture(plate)} alt="" draggable={false} />
    </span>
    <span className="num">{plate.box + 1}</span>
  </span>
);
/** The closed side of a prize plate: a person with their name. */
export const PlateFront = ({ plate, number }) => (
  <span className={plate.text || !plate.name ? 'face plain' : 'face'}>
    <span className="pic">
      <Picture face={plate} />
    </span>
    {!plate.text && plate.name && <b>{plate.name}</b>}
    <span className="num">{number}</span>
  </span>
);
/** What is inside a box: a person. */
export function PersonSlip({ plate }) {
  if (plate.text) return <WordSlip text={plate.name} />;
  return (
    <span className="prize person">
      <span className="who">
        <span className="pic">
          <Picture face={plate} />
        </span>
        {plate.name && <b>{plate.name}</b>}
      </span>
    </span>
  );
}
/** A name or prize as large as fits its card (see fitText). */
export const WordSlip = ({ text, dud }) => (
  <span className={dud ? 'prize dud' : 'prize'}>
    <strong>{text}</strong>
  </span>
);
