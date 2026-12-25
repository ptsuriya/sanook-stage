export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* a timer steps in when the browser stops handing out frames (window judged covered, screen sharing, a second display) */
export const nextFrame = (f) => {
  let ran = false;
  const go = () => {
    if (!ran) {
      ran = true;
      f(performance.now());
    }
  };
  requestAnimationFrame(go);
  setTimeout(go, 60);
};
