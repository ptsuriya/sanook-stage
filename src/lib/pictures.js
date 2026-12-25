/* Pictures people add are cropped to a small square in the browser before they are kept. */
const SIZE = 480;
export async function openPicture(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function squarePicture(image) {
  const { naturalWidth: W, naturalHeight: H } = image;
  const s = Math.min(W, H);
  const c = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, SIZE, SIZE);
  // people's faces are usually above the middle
  x.drawImage(image, (W - s) / 2, (H - s) * 0.2, s, s, 0, 0, SIZE, SIZE);
  return c.toDataURL('image/jpeg', 0.84);
}
const CAMERA_NAME = /^(img|dsc|image|photo|pxl|screen|line|received|\d{3}|[0-9a-f-]{16})/i;
/** The file name makes a good first name, unless a camera made it up. */
export function nameFromFile(name) {
  const bare = name.replace(/\.[^.]+$/, '');
  return CAMERA_NAME.test(bare) ? '' : bare.slice(0, 30);
}
