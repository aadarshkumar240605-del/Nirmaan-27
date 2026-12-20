/**
 * Graceful static SVG emblem used during lazy-loading, SSR hydration,
 * or when WebGL is unavailable / context is lost.
 */
export function StaticCubeFallback() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="relative size-full motion-safe:animate-[float_8s_ease-in-out_infinite]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cv-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3B58E" />
          <stop offset="0.5" stopColor="#B78B50" />
          <stop offset="1" stopColor="#59318A" />
        </linearGradient>
        <linearGradient id="cv-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#59318A" />
          <stop offset="1" stopColor="#21113C" />
        </linearGradient>
        <linearGradient id="cv-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a4bb0" />
          <stop offset="0.6" stopColor="#3a1f63" />
          <stop offset="1" stopColor="#090711" />
        </linearGradient>
        <linearGradient id="cv-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3B58E" />
          <stop offset="1" stopColor="#B78B50" />
        </linearGradient>
        <radialGradient id="cv-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3B58E" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#B78B50" stopOpacity="0.3" />
          <stop offset="1" stopColor="#090711" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx="200"
        cy="200"
        rx="185"
        ry="62"
        stroke="#B78B50"
        strokeOpacity="0.35"
        strokeDasharray="2 7"
        transform="rotate(-18 200 200)"
      />

      <circle cx="200" cy="200" r="88" fill="url(#cv-core)" />

      <path d="M200 60 321 130 200 200 79 130Z" fill="url(#cv-top)" />
      <path d="M79 130 200 200v140L79 270Z" fill="url(#cv-left)" />
      <path d="M321 130 200 200v140l121-70Z" fill="url(#cv-right)" />

      <path d="M200 98 270 138 200 178 130 138Z" fill="#090711" fillOpacity="0.28" stroke="#F8F6FA" strokeOpacity="0.35" />
      <path d="M104 160 175 201v90l-71-41Z" stroke="#F3B58E" strokeOpacity="0.45" />
      <path d="M296 160 225 201v90l71-41Z" stroke="#F3B58E" strokeOpacity="0.3" />
      <path d="M200 200v140M79 130l121 70 121-70" stroke="url(#cv-edge)" strokeWidth="1.5" />
      <path d="M200 60 321 130v140L200 340 79 270V130Z" stroke="url(#cv-edge)" strokeWidth="2.5" strokeLinejoin="round" />

      <g fill="#F8F6FA">
        <circle cx="60" cy="70" r="1.8" opacity=".8" />
        <circle cx="345" cy="60" r="1.4" opacity=".6" />
        <circle cx="360" cy="320" r="2" opacity=".7" />
        <circle cx="40" cy="300" r="1.4" opacity=".5" />
      </g>
    </svg>
  );
}
