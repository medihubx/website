import Link from "next/link";
import { locationHref, mapPoints, type MapPoint } from "@/content/locations";

/**
 * Original schematic map of MedihubX's Maharashtra focus markets.
 * Points are plotted from approximate city-centre coordinates (equirectangular projection),
 * with lines back to the Pimpri-Chinchwad office. Lines show coordination from Pune,
 * not delivery routes or local premises.
 */
const LNG_MIN = 73.15;
const LNG_MAX = 76.45;
const LAT_MIN = 16.35;
const LAT_MAX = 21.65;
const PX_PER_DEG = 150;
const COS_LAT = Math.cos((19 * Math.PI) / 180);
const PAD = 24;
const W = Math.round((LNG_MAX - LNG_MIN) * COS_LAT * PX_PER_DEG) + PAD * 2;
const H = Math.round((LAT_MAX - LAT_MIN) * PX_PER_DEG) + PAD * 2;

function project(p: MapPoint) {
  return {
    x: PAD + (p.lng - LNG_MIN) * COS_LAT * PX_PER_DEG,
    y: PAD + (LAT_MAX - p.lat) * PX_PER_DEG,
  };
}

export function MaharashtraMap({ highlight, linked = true }: { highlight?: string; linked?: boolean }) {
  const hub = mapPoints.find((p) => p.isOffice)!;
  const key = (p: MapPoint) => `${p.slug}-${p.label}`;
  const h = project(hub);
  return (
    <figure className="mh-map">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="mh-map-title mh-map-desc" className="mh-map__svg">
        <title id="mh-map-title">MedihubX focus markets in Maharashtra</title>
        <desc id="mh-map-desc">
          Schematic map with approximate positions of {mapPoints.filter((p) => !p.isOffice).map((p) => p.label).join(", ")}, each
          connected to the MedihubX office in Pimpri-Chinchwad, Pune.
        </desc>
        <defs>
          <radialGradient id="mh-map-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--teal)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Region bands */}
        <text x={W - PAD} y={PAD + 6} textAnchor="end" className="mh-map__region">
          North Maharashtra
        </text>
        <text x={W - PAD} y={H - PAD} textAnchor="end" className="mh-map__region">
          Western Maharashtra
        </text>
        {mapPoints
          .filter((p) => !p.isOffice)
          .map((p) => {
            const c = project(p);
            const active = highlight === p.slug;
            return (
              <line
                key={`l-${key(p)}`}
                x1={h.x}
                y1={h.y}
                x2={c.x}
                y2={c.y}
                className={`mh-map__line${active ? " is-active" : ""}`}
              />
            );
          })}
        <circle cx={h.x} cy={h.y} r={46} fill="url(#mh-map-glow)" />
        {mapPoints.map((p) => {
          const c = project(p);
          const active = highlight === p.slug;
          const anchor = p.labelSide === "left" ? "end" : "start";
          const dx = p.labelSide === "left" ? -14 : 14;
          const dot = (
            <g className={`mh-map__point${p.isOffice ? " is-office" : ""}${active ? " is-active" : ""}`}>
              <circle cx={c.x} cy={c.y} r={p.isOffice ? 9 : active ? 8 : 6} className="mh-map__dot" />
              <text x={c.x + dx} y={c.y + 5} textAnchor={anchor} className="mh-map__label">
                {p.label}
              </text>
              {p.isOffice && (
                <text x={c.x + dx} y={c.y + 22} textAnchor={anchor} className="mh-map__sub">
                  MedihubX office
                </text>
              )}
            </g>
          );
          return linked && !active ? (
            <Link key={key(p)} href={locationHref(p.slug)} aria-label={`${p.label}: pharmaceutical distribution`}>
              {dot}
            </Link>
          ) : (
            <g key={key(p)}>{dot}</g>
          );
        })}
      </svg>
      <figcaption className="mh-map__caption">
        Positions are approximate. Lines show coordination from our Pune office, not delivery routes or local premises.
      </figcaption>
    </figure>
  );
}
