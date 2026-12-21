/**
 * Abstract illustration of a supply network: sources on the left, BX in the
 * middle, healthcare buyers on the right. Decorative only — no clinical
 * imagery and no implied partners.
 */
export function HeroArt() {
  const left = [60, 150, 240, 330];
  const right = [80, 175, 270, 340];
  return (
    <svg className="hero__art" viewBox="0 0 460 400" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#14212b" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="460" height="400" fill="url(#dots)" />
      <g fill="none" strokeWidth="1.5">
        {left.map((y) => (
          <path key={`l${y}`} d={`M70 ${y} C 150 ${y}, 160 200, 230 200`} stroke="#14212b" opacity="0.35" />
        ))}
        {right.map((y) => (
          <path key={`r${y}`} d={`M230 200 C 300 200, 310 ${y}, 390 ${y}`} stroke="#1c6656" opacity="0.6" />
        ))}
      </g>
      {left.map((y) => (
        <rect key={`ln${y}`} x="46" y={y - 14} width="28" height="28" rx="6" fill="#fff" stroke="#14212b" strokeWidth="1.5" />
      ))}
      {right.map((y) => (
        <circle key={`rn${y}`} cx="392" cy={y} r="14" fill="#fff" stroke="#1c6656" strokeWidth="1.5" />
      ))}
      <rect x="190" y="160" width="80" height="80" rx="16" fill="#14212b" />
      <text x="230" y="211" textAnchor="middle" fontFamily="inherit" fontWeight="700" fontSize="30" letterSpacing="-1" fill="#fff">
        B<tspan fill="#8fd1bd">X</tspan>
      </text>
      <text x="60" y="385" textAnchor="middle" fontFamily="inherit" fontSize="12" fill="#56636d">Supply partners</text>
      <text x="392" y="385" textAnchor="middle" fontFamily="inherit" fontSize="12" fill="#56636d">Healthcare buyers</text>
    </svg>
  );
}
