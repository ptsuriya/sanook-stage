import loaderUrl from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmUrl from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';
import { newCanvas } from '../draw/hats.js';
import { findHead, placeHead, squareAround } from './headShape.js';

/* the size of the drawn heads, so that both kinds fit the same bodies and hats */
const WIDTH = 464;
const HEIGHT = 480;
const LOOK_AT = 512;

let loading = null;
/** The model runs in this browser; pictures are never sent anywhere. It is loaded with the first picture. */
function loadSegmenter() {
  loading ??= import('@mediapipe/tasks-vision')
    .then(({ ImageSegmenter }) =>
      ImageSegmenter.createFromOptions(
        { wasmLoaderPath: loaderUrl, wasmBinaryPath: wasmUrl },
        {
          baseOptions: {
            modelAssetPath: `${import.meta.env.BASE_URL}models/selfie_multiclass_256x256.tflite`,
            delegate: 'CPU',
          },
          runningMode: 'IMAGE',
          outputCategoryMask: true,
          outputConfidenceMasks: false,
        },
      ),
    )
    .catch((error) => {
      loading = null; // the next picture tries again
      throw error;
    });
  return loading;
}

const drawn = (width, height, draw) => {
  const canvas = newCanvas(width, height);
  draw(canvas.getContext('2d'));
  return canvas;
};
function look(segmenter, canvas) {
  const { categoryMask } = segmenter.segment(canvas);
  const found = findHead(categoryMask.getAsUint8Array(), categoryMask.width, categoryMask.height);
  categoryMask.close();
  return found;
}
/** The head's shape as a canvas with soft edges, to be used as a stencil. */
function stencil({ inHead }, size) {
  const hard = drawn(size, size, (x) => {
    const pixels = x.createImageData(size, size);
    for (let i = 0; i < inHead.length; i++) pixels.data[i * 4 + 3] = inHead[i] ? 255 : 0;
    x.putImageData(pixels, 0, 0);
  });
  return drawn(size, size, (x) => {
    x.filter = 'blur(2px)';
    x.drawImage(hard, 0, 0);
  });
}

/**
 * Cuts the head out of a picture and returns it as an image address, or null when no face is found.
 * It looks twice: first at the whole picture to find the head, then at the head alone for a finer outline.
 */
export async function cutHead(image) {
  const segmenter = await loadSegmenter();
  const { naturalWidth: W, naturalHeight: H } = image;
  const shrink = Math.min(1, 1024 / Math.max(W, H));
  const whole = drawn(Math.round(W * shrink), Math.round(H * shrink), (x) =>
    x.drawImage(image, 0, 0, W * shrink, H * shrink),
  );
  const first = look(segmenter, whole);
  if (!first) return null;
  const { x: left, y: top, size } = squareAround(first);
  const zoom = LOOK_AT / size;
  const close = drawn(LOOK_AT, LOOK_AT, (x) => {
    x.fillStyle = '#fff';
    x.fillRect(0, 0, LOOK_AT, LOOK_AT);
    x.setTransform(zoom * shrink, 0, 0, zoom * shrink, -left * zoom, -top * zoom);
    x.drawImage(image, 0, 0);
  });
  const second = look(segmenter, close);
  if (!second) return null;
  const cut = drawn(LOOK_AT, LOOK_AT, (x) => {
    x.drawImage(close, 0, 0);
    x.globalCompositeOperation = 'destination-in';
    x.drawImage(stencil(second, LOOK_AT), 0, 0);
  });
  const { scale, x: X, y: Y } = placeHead(second, WIDTH, HEIGHT);
  const head = drawn(WIDTH, HEIGHT, (x) => {
    x.imageSmoothingQuality = 'high';
    x.drawImage(cut, X, Y, LOOK_AT * scale, LOOK_AT * scale);
  });
  return head.toDataURL('image/webp', 0.9);
}
