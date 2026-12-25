/* Canvas building blocks. By convention x is the 2D context, and s is the body height of what is drawn. */
export const disc = (x, X, Y, R, c) => {
  x.fillStyle = c;
  x.beginPath();
  x.arc(X, Y, R, 0, 7);
  x.fill();
};

export const oval = (x, s, X, Y, a, b, c, rot = 0) => {
  x.fillStyle = c;
  x.beginPath();
  x.ellipse(X * s, Y * s, a * s, b * s, rot, 0, 7);
  x.fill();
};

export const poly = (x, p, c, o) => {
  x.beginPath();
  p.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
  x.closePath();
  x.lineJoin = 'round';
  if (o) {
    x.strokeStyle = '#2b061066';
    x.lineWidth = o;
    x.stroke();
  }
  x.fillStyle = c;
  x.fill();
};

export const curve = (x, s, p, w, c) => {
  x.strokeStyle = c;
  x.lineCap = 'round';
  x.lineWidth = s * w;
  x.beginPath();
  x.moveTo(p[0] * s, p[1] * s);
  x.quadraticCurveTo(p[2] * s, p[3] * s, p[4] * s, p[5] * s);
  x.stroke();
};

export const limb = (x, pts, w, c) => {
  x.lineCap = x.lineJoin = 'round';
  for (const [cc, ww] of [
    ['#2b061066', w * 1.28],
    [c, w],
  ]) {
    x.strokeStyle = cc;
    x.lineWidth = ww;
    x.beginPath();
    pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
    x.stroke();
  }
};

export const joint = (a, b, l1, l2, dir) => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    d = Math.min(Math.hypot(dx, dy) || 1, (l1 + l2) * 0.999),
    q = (l1 * l1 - l2 * l2 + d * d) / (2 * d),
    h = Math.sqrt(Math.max(0, l1 * l1 - q * q)),
    u = Math.hypot(dx, dy) || 1;
  return [a[0] + (dx / u) * q - (dy / u) * h * dir, a[1] + (dy / u) * q + (dx / u) * h * dir];
};

export const petal = (x, s, X, Y, a, l, w, c) => {
  x.save();
  x.translate(X * s, Y * s);
  x.rotate(a);
  x.fillStyle = c;
  x.beginPath();
  x.moveTo(0, 0);
  x.quadraticCurveTo(w * s, -l * 0.45 * s, 0, -l * s);
  x.quadraticCurveTo(-w * s, -l * 0.45 * s, 0, 0);
  x.fill();
  x.restore();
};

export const twinkle = (x, X, Y, R, c) => {
  if (R <= 0) return;
  x.fillStyle = c;
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * 0.7854,
      q = i % 2 ? R * 0.22 : R;
    x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q);
  }
  x.closePath();
  x.fill();
};

export const coverDraw = (x, im, X, Y, w, h) => {
  const q = Math.min(im.naturalWidth / w, im.naturalHeight / h);
  x.drawImage(im, (im.naturalWidth - w * q) / 2, (im.naturalHeight - h * q) / 2, w * q, h * q, X, Y, w, h);
};
