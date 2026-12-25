/* How the hostesses rub a picture clean: at(t, side, i) gives [x, y, touching] on the card, 0..1. */
import { swing } from '../lib/math.js';

/* a squeegee on a pole, column by column; or each hostess rubbing her own half with a cloth */
export const WIPES = {
  squeegee: {
    ms: 950,
    at: (t, side) => {
      const n = 4,
        k = Math.min(n - 1, Math.floor(t * n)),
        f = t * n - k,
        x = 0.135 + k * 0.243,
        X = side < 0 ? x : 1 - x;
      if (f < 0.24 && k) {
        const q = swing(f / 0.24),
          px = 0.135 + (k - 1) * 0.243,
          P = side < 0 ? px : 1 - px;
        return [P + (X - P) * q, 0.93 - 0.88 * q, false];
      }
      return [X, 0.05 + 0.88 * swing(Math.min(1, (f - (k ? 0.24 : 0)) / (k ? 0.7 : 0.9))), true];
    },
  },
  cloth: {
    ms: 950,
    two: true,
    at: (t, side, i) => {
      const n = 5 + i,
        a = t * n,
        y = 0.12 + 0.76 * t + Math.sin(a * Math.PI) * 0.045,
        x = 0.09 + 0.32 * swing(a);
      return [i ? 1 - x : x, y + (i ? 0.03 : 0), true];
    },
  },
};
WIPES.dust = { ...WIPES.cloth, tool: 'cloth' };
WIPES.brush = { ...WIPES.cloth, ms: 1000 };
WIPES.snow = { ...WIPES.cloth, ms: 1000, tool: 'cloth' };
