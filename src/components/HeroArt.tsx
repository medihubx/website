/**
 * Abstract illustration of a supply network: supply partners on the left,
 * MedihubX in the middle, healthcare buyers on the right. Decorative only —
 * no clinical imagery and no implied partners.
 */
export function HeroArt() {
  const left = [60, 150, 240, 330];
  const right = [80, 175, 270, 340];
  return (
    <svg className="hero__art" viewBox="0 0 460 400" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#172a30" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="460" height="400" fill="url(#dots)" />
      <g fill="none" strokeWidth="1.5">
        {left.map((y) => (
          <path key={`l${y}`} d={`M70 ${y} C 150 ${y}, 160 200, 230 200`} stroke="#565655" opacity="0.45" />
        ))}
        {right.map((y) => (
          <path key={`r${y}`} d={`M230 200 C 300 200, 310 ${y}, 390 ${y}`} stroke="#52a6b2" opacity="0.8" />
        ))}
      </g>
      {left.map((y) => (
        <rect key={`ln${y}`} x="46" y={y - 14} width="28" height="28" rx="6" fill="#fff" stroke="#565655" strokeWidth="1.5" />
      ))}
      {right.map((y) => (
        <circle key={`rn${y}`} cx="392" cy={y} r="14" fill="#fff" stroke="#52a6b2" strokeWidth="1.5" />
      ))}
      <circle cx="230" cy="200" r="58" fill="#fff" stroke="#d8e2e0" />
      <image href="/brand/logo-mark.svg" x="185" y="155" width="90" height="90" />
      <text x="60" y="385" textAnchor="middle" fontFamily="inherit" fontSize="12" fill="#53656a">
        Supply partners
      </text>
      <text x="392" y="385" textAnchor="middle" fontFamily="inherit" fontSize="12" fill="#53656a">
        Healthcare buyers
      </text>
    </svg>
  );
}
