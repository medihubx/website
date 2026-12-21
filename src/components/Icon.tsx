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
