import type { SVGProps } from "react";

const paths = {
  arrow: <path d="M3 8h10M9 4l4 4-4 4" />,
  check: <path d="M3 8.5l3 3 7-7" />,
  info: (
    <>
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 7.2v4M8 4.8v.1" />
    </>
  ),
  alert: (
    <>
      <path d="M8 1.8l6.6 11.7H1.4z" />
      <path d="M8 6.3v3.4M8 11.6v.1" />
    </>
  ),
  menu: <path d="M2 4h12M2 8h12M2 12h12" />,
  close: <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />,
  search: (
    <>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </>
  ),
  image: (
    <>
      <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
      <circle cx="5.5" cy="6.5" r="1.2" />
      <path d="M1.5 11.5l4-3.5 3 2.5 2-1.5 4 3" />
    </>
  ),
  external: <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" />,
  phone: <path d="M5.2 1.8L3.4 2.3c-.8.3-1.3 1.1-1.1 2 .9 4.5 4.9 8.5 9.4 9.4.9.2 1.7-.3 2-1.1l.5-1.8-2.9-1.4-1.3 1.3C8.4 10 6 7.6 5.3 6l1.3-1.3z" />,
  mail: (
    <>
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
      <path d="M2 4l6 5 6-5" />
    </>
  ),
  pin: (
    <>
      <path d="M8 14.5s5-4.6 5-8.3A5 5 0 0 0 3 6.2c0 3.7 5 8.3 5 8.3z" />
      <circle cx="8" cy="6.2" r="1.8" />
    </>
  ),
  clock: (
    <>
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5V8l2.5 1.5" />
    </>
  ),
  chevron: <path d="M4 6l4 4 4-4" />,
  "arrow-up": <path d="M8 13V3M4 7l4-4 4 4" />,
  pill: (
    <>
      <rect x="1.8" y="5.2" width="12.4" height="5.6" rx="2.8" transform="rotate(-35 8 8)" />
      <path d="M6.3 5.6l3.4 4.8" />
    </>
  ),
  equipment: (
    <>
      <rect x="2" y="2.5" width="12" height="8.5" rx="1.2" />
      <path d="M4 7h1.6l1-2 1.6 4 1-2H12M6 13.5h4M8 11v2.5" />
    </>
  ),
  warehouse: (
    <>
      <path d="M1.5 6L8 2.5 14.5 6v7.5h-13z" />
      <path d="M4.5 13.5V8.5h7v5M4.5 11h7" />
    </>
  ),
  truck: (
    <>
      <path d="M1.5 4h8v7h-8zM9.5 6.5h2.7l2.3 2.4V11h-5" />
      <circle cx="4.5" cy="12" r="1.3" />
      <circle cx="11.5" cy="12" r="1.3" />
    </>
  ),
  box: (
    <>
      <path d="M8 1.8l6 3v6.4l-6 3-6-3V4.8z" />
      <path d="M2 4.8l6 3 6-3M8 7.8v6.4" />
    </>
  ),
  hospital: (
    <>
      <path d="M2.5 14V4.5h11V14M1.5 14h13" />
      <path d="M8 6.3v4M6 8.3h4M6.8 14v-2h2.4v2" />
    </>
  ),
  store: (
    <>
      <path d="M2 6.5V14h12V6.5M1.5 6.5L3 2.5h10l1.5 4z" />
      <path d="M6.5 14v-3.5h3V14" />
    </>
  ),
  clipboard: (
    <>
      <rect x="2.5" y="2.8" width="11" height="11.7" rx="1.2" />
      <path d="M5.5 2.8V1.8h5v1M5 7h6M5 9.5h6M5 12h3.5" />
    </>
  ),
  chart: <path d="M2 2v12h12M5 11V8M8 11V5M11 11V7" />,
  factory: (
    <>
      <path d="M1.5 14V7l4 2.3V7l4 2.3V3h3.5v11z" />
      <path d="M4 11.5h1.5M7.5 11.5H9" />
    </>
  ),
  network: (
    <>
      <circle cx="8" cy="3" r="1.6" />
      <circle cx="3" cy="12.5" r="1.6" />
      <circle cx="13" cy="12.5" r="1.6" />
      <path d="M7.2 4.4L3.8 11M8.8 4.4l3.4 6.6M4.6 12.5h6.8" />
    </>
  ),
  shield: (
    <>
      <path d="M8 1.8l5 2v4c0 3.2-2.2 5.4-5 6.4-2.8-1-5-3.2-5-6.4v-4z" />
      <path d="M5.8 8l1.6 1.6 2.9-3" />
    </>
  ),
  layers: (
    <>
      <path d="M8 2l6 3.2-6 3.2-6-3.2z" />
      <path d="M2 8.4l6 3.2 6-3.2M2 11.4l6 3.2 6-3.2" />
    </>
  ),
  handshake: (
    <>
      <path d="M1.5 6l2.5-2 3 1.2L9.5 4l5 2.2" />
      <path d="M1.5 6v4.5l4.5 3 1.5-1.2M14.5 6.2v4.3l-4 3-3.3-2.7 2.3-2" />
    </>
  ),
  support: (
    <>
      <path d="M3 9V7.5a5 5 0 0 1 10 0V9" />
      <rect x="1.8" y="8.5" width="2.7" height="4" rx="1" />
      <rect x="11.5" y="8.5" width="2.7" height="4" rx="1" />
      <path d="M13 12.5c0 1.2-1.5 2-3.5 2" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  /** Provide a label only when the icon conveys meaning not present in nearby text. */
  label?: string;
}

export function Icon({ name, size = 16, label, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
