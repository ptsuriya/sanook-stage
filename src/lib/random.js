/* Everything that decides something about a person goes through dice() or shuffle(). */
/* every draw that decides something about a person uses the system's cryptographic randomness: dice(n) is 0..n-1, each equally likely */
const diceBox = new Uint32Array(2);

export const dice = (n) => {
  crypto.getRandomValues(diceBox);
  return Math.floor(((diceBox[0] * 2097152 + (diceBox[1] >>> 11)) / 9007199254740992) * n);
};

export const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = dice(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const uid = () => Math.random().toString(36).slice(2);
