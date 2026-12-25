import { svgUrl } from '../draw/svg.js';
import { drawFace } from '../draw/faces.js';

/** A person: their own picture, a drawn face, or their name in large letters. */
export function Picture({ face }) {
  if (face.text) return <span className="name">{face.name}</span>;
  return <img src={face.img || svgUrl(drawFace(face.art || 0), 400, 400)} alt="" draggable={false} />;
}
