export const font = (size) => `700 ${size}px Mitr,sans-serif`;
/** Centred text with a thick outline. */
export function outlined(x, text, X, Y, size, fill, stroke, width = size * 0.24) {
  x.font = font(size);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineJoin = 'round';
  x.lineWidth = width;
  x.strokeStyle = stroke;
  x.strokeText(text, X, Y);
  x.fillStyle = fill;
  x.fillText(text, X, Y);
}
