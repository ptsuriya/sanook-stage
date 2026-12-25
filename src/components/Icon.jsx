const PATHS = {
  full: 'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',
  sound: 'M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11',
  mute: 'M4 9v6h4l5 4V5L8 9zM17 9.500l5 5m0-5-5 5',
  leader: 'M4 18h16M4 15l-1-8 5 4 4-6 4 6 5-4-1 8z',
};
export const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
);
