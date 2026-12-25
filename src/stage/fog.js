/* What can cover a picture on the card: steam, dust, snow, or faded colours. */
import { newCanvas } from '../draw/hats.js';
import { coverDraw } from '../draw/primitives.js';
import { any, rnd } from '../lib/math.js';

export const fogCanvas = (width, height) => Object.assign(newCanvas(width, height), { className: 'fog' });
/* fog on the glass: a tiny copy of the picture blown up, under a pale mist; the cloth rubs it away */
export const makeFog = (el0, dust) => {
  const c = fogCanvas(320, 384),
    x = c.getContext('2d'),
    im = el0.querySelector('.pic img'),
    t = newCanvas(7, 9),
    y = t.getContext('2d');
  x.fillStyle = '#d9e6ee';
  x.fillRect(0, 0, 320, 384);
  if (im && im.naturalWidth) {
    const q = Math.min(im.naturalWidth / 7, im.naturalHeight / 9);
    y.imageSmoothingEnabled = true;
    y.imageSmoothingQuality = 'high';
    y.drawImage(im, (im.naturalWidth - 7 * q) / 2, (im.naturalHeight - 9 * q) / 2, 7 * q, 9 * q, 0, 0, 7, 9);
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = 'high';
    x.drawImage(t, -20, -20, 360, 424);
  }
  if (dust) {
    /* years of dust, fluff and a cobweb */
    x.fillStyle = 'rgba(176,146,104,.8)';
    x.fillRect(0, 0, 320, 384);
    for (let i = 0; i < 1500; i++) {
      x.fillStyle = any(['#8a6d4680', '#d8c19a90', '#6b523380', '#efe0c270']);
      const q = rnd(0.6, 2.6);
      x.fillRect(rnd(0, 320), rnd(0, 384), q, q);
    }
    x.strokeStyle = '#efe6d4a0';
    x.lineWidth = 1.3;
    for (let i = 0; i < 16; i++) {
      const X = rnd(10, 310),
        Y = rnd(10, 374);
      x.beginPath();
      x.moveTo(X, Y);
      x.quadraticCurveTo(X + rnd(-16, 16), Y + rnd(-16, 16), X + rnd(-22, 22), Y + rnd(-22, 22));
      x.stroke();
    }
    x.strokeStyle = '#ffffffb0';
    x.lineWidth = 1.6;
    for (let k = 0; k < 5; k++) {
      const a = k * 0.3927;
      x.beginPath();
      x.moveTo(320, 0);
      x.lineTo(320 - Math.sin(a) * 120, Math.cos(a) * 120);
      x.stroke();
    }
    for (const R of [30, 58, 88, 114]) {
      x.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = k * 0.3927,
          X = 320 - Math.sin(a) * R,
          Y = Math.cos(a) * R;
        if (k) x.quadraticCurveTo(320 - Math.sin(a - 0.196) * R * 0.86, Math.cos(a - 0.196) * R * 0.86, X, Y);
        else x.moveTo(X, Y);
      }
      x.stroke();
    }
    return c;
  }
  x.fillStyle = 'rgba(232,242,248,.5)';
  x.fillRect(0, 0, 320, 384);
  for (let i = 0; i < 70; i++) {
    x.fillStyle = `rgba(255,255,255,${rnd(0.15, 0.5)})`;
    x.beginPath();
    x.arc(rnd(0, 320), rnd(0, 384), rnd(1.5, 6), 0, 7);
    x.fill();
  }
  return c;
};

/* a card packed with snow: drifts, sparkle and a small snowman drawn by whoever was out there */
export const makeSnow = () => {
  const c = fogCanvas(640, 768),
    x = c.getContext('2d');
  x.scale(2, 2);
  const g = x.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(1, '#d3e6f5');
  x.fillStyle = g;
  x.fillRect(0, 0, 320, 384);
  for (let k = 0; k < 5; k++) {
    x.fillStyle = k % 2 ? '#ffffffb0' : '#c4dcef80';
    x.beginPath();
    x.moveTo(0, 384);
    for (let X = 0; X <= 320; X += 20) x.lineTo(X, 90 + k * 62 + Math.sin(X * 0.021 + k * 2.1) * 22);
    x.lineTo(320, 384);
    x.fill();
  }
  for (let i = 0; i < 260; i++) {
    x.fillStyle = any(['#ffffff', '#ffffffc0', '#b9d6ec90']);
    x.beginPath();
    x.arc(rnd(0, 320), rnd(0, 384), rnd(1, 4.5), 0, 7);
    x.fill();
  }
  x.strokeStyle = '#8fb6d3';
  x.lineWidth = 1.5;
  x.fillStyle = '#fff';
  for (const [Y, R] of [
    [270, 62],
    [182, 44],
    [116, 31],
  ]) {
    x.beginPath();
    x.arc(160, Y, R, 0, 7);
    x.fill();
    x.stroke();
  }
  x.fillStyle = '#2b0610';
  for (const [X, Y, R] of [
    [149, 110, 4],
    [171, 110, 4],
    [160, 172, 4],
    [160, 192, 4],
  ]) {
    x.beginPath();
    x.arc(X, Y, R, 0, 7);
    x.fill();
  }
  x.fillStyle = '#ff8a1c';
  x.beginPath();
  x.moveTo(158, 117);
  x.lineTo(190, 123);
  x.lineTo(158, 126);
  x.fill();
  x.strokeStyle = '#6b3f1a';
  x.lineWidth = 5;
  x.lineCap = 'round';
  for (const d of [-1, 1]) {
    x.beginPath();
    x.moveTo(160 + d * 40, 176);
    x.lineTo(160 + d * 84, 146);
    x.lineTo(160 + d * 96, 152);
    x.stroke();
  }
  x.strokeStyle = '#e8344f';
  x.lineWidth = 11;
  x.beginPath();
  x.moveTo(133, 144);
  x.quadraticCurveTo(160, 156, 187, 144);
  x.moveTo(178, 150);
  x.lineTo(186, 182);
  x.stroke();
  return c;
};

export const makePale = (el0) => {
  const c = fogCanvas(640, 768),
    x = c.getContext('2d'),
    im = el0.querySelector('.pic img');
  x.scale(2, 2);
  x.fillStyle = '#eef0f2';
  x.fillRect(0, 0, 320, 384);
  if (im && im.naturalWidth) {
    coverDraw(x, im, 0, 0, 320, 384);
    x.globalCompositeOperation = 'saturation';
    x.fillStyle = 'rgba(128,128,128,.36)';
    x.fillRect(0, 0, 320, 384);
    x.globalCompositeOperation = 'source-over';
  }
  x.fillStyle = 'rgba(250,247,246,.34)';
  x.fillRect(0, 0, 320, 384);
  return c;
};
