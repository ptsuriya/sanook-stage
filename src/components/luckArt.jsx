/* The pictures on the three buttons of the luck dialog. */
export const LUCK_ART = {
  lotto: (
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <path d="M44 62v30M76 62v30M38 92h44" stroke="#b9c4cc" strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="40" r="37" fill="#e3eaf0" stroke="#2b0610" strokeWidth="4" />
      <circle cx="60" cy="40" r="29" fill="#d3244b" />
      <g fill="#3f7fd6" stroke="#fff" strokeWidth="2.5">
        <circle cx="48" cy="26" r="8" />
        <circle cx="74" cy="33" r="8" />
        <circle cx="50" cy="56" r="8" />
        <circle cx="68" cy="57" r="8" />
      </g>
      <circle cx="60" cy="41" r="5" fill="#fff" />
      <circle cx="60" cy="84" r="11" fill="#3f7fd6" stroke="#2b0610" strokeWidth="3" />
      <text x="60" y="89.500" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">
        8
      </text>
    </svg>
  ),
  siamsi: (
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <g transform="rotate(16 60 60)">
        <g fill="#f3d58a" stroke="#a87830" strokeWidth="1.6">
          <path d="M41 22h5v34h-5zM48 16h5v40h-5zM55 24h5v32h-5zM69 18h5v38h-5zM76 24h5v32h-5z" />
          <path d="M62 0h6v56h-6z" fill="#fff0bd" />
        </g>
        <path
          d="M36 42v44a24 7 0 0 0 50 0V42a25 6 0 0 1-50 0z"
          fill="#c4122f"
          stroke="#2b0610"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M37 53a24 6 0 0 0 48 0M37 82a24 6 0 0 0 48 0" fill="none" stroke="#ffd91a" strokeWidth="4" />
        <circle cx="61" cy="72" r="10" fill="#ffd91a" />
      </g>
    </svg>
  ),
  hilo: (
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <ellipse cx="60" cy="80" rx="52" ry="13" fill="#fff" stroke="#2b0610" strokeWidth="4" />
      <rect x="22" y="38" width="36" height="36" rx="8" fill="#e8344f" stroke="#2b0610" strokeWidth="4" />
      <text x="40" y="65" fontSize="26" fontWeight="700" textAnchor="middle" fill="#fff">
        1
      </text>
      <path d="M84 32l20 18-6 18-14 8-14-8-6-18z" fill="#fff" stroke="#2b0610" strokeWidth="4" />
      <text x="84" y="64" fontSize="24" fontWeight="700" textAnchor="middle" fill="#2b0610">
        4
      </text>
    </svg>
  ),
};
