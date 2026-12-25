/* Pictures kept as SVG text become images that a canvas can draw. */
const cache = new Map();
export const svgUrl = (svg, width, height) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" `),
  );
/** The image for a source, or null until it has loaded. */
export function imageOf(src) {
  let image = cache.get(src);
  if (!image) {
    image = new Image();
    image.src = src;
    cache.set(src, image);
  }
  return image.complete && image.naturalWidth ? image : null;
}
