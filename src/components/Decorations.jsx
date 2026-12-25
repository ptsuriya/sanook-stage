/* Holiday decorations. SvgDefs holds the shapes once; the others use them by id. */
export const SvgDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <linearGradient
        id="xmas"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="0"
        x2="68"
        y2="68"
        spreadMethod="repeat"
      >
        <stop offset="0" stopColor="#ffd91a" />
        <stop offset=".25" stopColor="#ffd91a" />
        <stop offset=".25" stopColor="#ff5a6e" />
        <stop offset=".5" stopColor="#ff5a6e" />
        <stop offset=".5" stopColor="#7dffb0" />
        <stop offset=".75" stopColor="#7dffb0" />
        <stop offset=".75" stopColor="#8fd3ff" />
        <stop offset="1" stopColor="#8fd3ff" />
      </linearGradient>
      <g id="hollyArt">
        <path
          d="M50 40C38 36 34 24 20 26c2 6-2 9-8 9 5 5 4 10 0 14 7 0 10 3 9 9 12-1 18-10 29-18z"
          fill="#2f9a4f"
          stroke="#0a3a22"
          strokeWidth="2.5"
        />
        <path
          d="M52 38C60 28 56 18 66 8c4 5 8 5 12 1 0 7 4 10 9 9-4 5-3 9 1 13-12 6-24 1-36 7z"
          fill="#43b566"
          stroke="#0a3a22"
          strokeWidth="2.500"
        />
        <path d="M48 40L18 42M54 36L80 18" stroke="#0a3a22" strokeWidth="2" fill="none" />
        <g fill="#e8344f" stroke="#7d0820" strokeWidth="2">
          <circle cx="45" cy="43" r="8" />
          <circle cx="58" cy="42" r="8" />
          <circle cx="51" cy="32" r="8" />
        </g>
      </g>
      <g id="pineArt">
        <path d="M88 250h24v34H88z" fill="#6b3f1a" />
        <path
          d="M100 18l58 84h-26l44 70h-30l46 80H8l46-80H24l44-70H42z"
          fill="#16764a"
          stroke="#0a3a22"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M100 18l24 35q-24 14-48 0zM68 102h64l14 22q-46 20-92 0zM54 172h92l14 24q-60 24-120 0z"
          fill="#fff"
          opacity=".95"
        />
        <path
          d="M62 90q40 26 78 0M46 158q54 32 108 0M30 234q70 38 140 0"
          fill="none"
          stroke="#ffd91a"
          strokeWidth="4"
          strokeDasharray="1 13"
          strokeLinecap="round"
        />
        <g stroke="#2b061055" strokeWidth="2">
          <circle cx="84" cy="146" r="9" fill="#e8344f" />
          <circle cx="124" cy="150" r="9" fill="#ffd91a" />
          <circle cx="60" cy="220" r="10" fill="#8fd3ff" />
          <circle cx="102" cy="226" r="10" fill="#e8344f" />
          <circle cx="142" cy="216" r="10" fill="#ffd91a" />
          <circle cx="104" cy="80" r="8" fill="#ff8fc0" />
        </g>
        <path
          d="M100 0l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z"
          fill="#ffd91a"
          stroke="#b08c00"
          strokeWidth="2"
        />
      </g>
    </defs>
  </svg>
);
/** A frame of coloured light bulbs. */
export const Bulbs = () => (
  <svg className="bulbs" aria-hidden="true">
    <rect rx="18" />
    <rect rx="18" />
  </svg>
);
export const Holly = ({ side }) => (
  <svg className={`holly ${side}`} viewBox="0 0 100 66" aria-hidden="true">
    <use href="#hollyArt" />
  </svg>
);
export const Pine = ({ side }) => (
  <svg className={`pine ${side}`} viewBox="0 0 200 286" aria-hidden="true">
    <use href="#pineArt" />
  </svg>
);
export const SnowyGround = () => (
  <svg className="ground" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 46Q180 0 400 34T800 30T1200 40V90H0z" fill="#fff" />
    <path d="M0 66Q260 34 560 62T1200 58V90H0z" fill="#d8e8f3" />
  </svg>
);
