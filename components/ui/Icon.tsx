import type { SVGProps } from "react";

/** Single stroke-icon set (24px grid, 1.6 stroke). Decorative by default; pass `title` to label one. */
const icons = {
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  camera: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <circle cx="12" cy="13" r="3.5" />
      <path d="M8 6l1.5-2h5L16 6" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M16 10l6-3v10l-6-3" />
    </>
  ),
  phone: <path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z" />,
  building: <path d="M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2M8 12h2M8 16h2" />,
  sliders: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4h3l8 4V6l-8 4z" />
      <path d="M18.5 9.5a4 4 0 0 1 0 5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.6-3.3 3.2-5 6.5-5s5.9 1.7 6.5 5M16 5.5a3.2 3.2 0 0 1 0 6M18 15.2c1.8.6 3 2.2 3.5 4.8" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  home: <path d="M4 11.5 12 4l8 7.5V20h-5.5v-5.5h-5V20H4z" />,
  layers: (
    <>
      <path d="m12 4 8.5 4.5L12 13 3.5 8.5z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
    </>
  ),
  film: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M8 4.5v15M16 4.5v15M3.5 9.5H8M3.5 14.5H8M16 9.5h4.5M16 14.5h4.5" />
    </>
  ),
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 8h16M4 16h16" />,
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16M8 8v.01M11.5 16v-5.5M11.5 12.5c0-1.500 1-2 2-2s2 .8 2 2.200V16" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8v.01" />
    </>
  ),
  facebook: (
    <path d="M14 21v-8h2.500l.5-3h-3V8.200c0-.9.4-1.500 1.600-1.500H17V4.100C16.600 4 15.800 4 15 4c-2.200 0-3.500 1.300-3.500 3.600V10H9v3h2.500v8z" />
  ),
} as const;

/** Filled glyphs (no stroke). */
const filled = {
  play: <path d="M8 5.500v13l11-6.500z" />,
  pause: <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />,
  star: <path d="m12 3.500 2.700 5.500 6 .8-4.400 4.200 1.100 6-5.400-2.900-5.400 2.900 1.100-6L3.300 9.800l6-.8z" />,
  quote: (
    <path d="M4 17.500V12c0-3.300 1.600-5.600 5-6.500l.8 1.500C8.500 7.600 8 8.700 8 10h3v7.500zM13.500 17.500V12c0-3.300 1.600-5.600 5-6.500l.8 1.500c-1.300.6-1.800 1.700-1.800 3h3v7.500z" />
  ),
} as const;

export type IconName = keyof typeof icons | keyof typeof filled;

type Props = Omit<SVGProps<SVGSVGElement>, "name"> & { name: IconName; title?: string };

export function Icon({ name, title, className, ...rest }: Props) {
  const isFilled = name in filled;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className ?? "size-5"}
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {isFilled ? filled[name as keyof typeof filled] : icons[name as keyof typeof icons]}
    </svg>
  );
}
