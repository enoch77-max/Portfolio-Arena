import type { ReactNode } from 'react';

/**
 * ICON KIT — one consistent outline style for the whole site.
 *
 * 24×24, 1.75px rounded strokes in ink, with a single soft tint fill on the
 * main shape. Restrained on purpose: icons label things, they don't decorate.
 * `Tile` wraps an icon in a quiet tinted square for lists and stats.
 */
export type Tone = 'red' | 'blue' | 'yellow' | 'mint' | 'lilac' | 'coral' | 'green';

export const TONE_FILL: Record<Tone, string> = {
  red: '#fbd9d5',
  blue: '#dbe1ff',
  yellow: '#ffeeb3',
  mint: '#cdeee1',
  lilac: '#e6ddff',
  coral: '#ffdccc',
  green: '#d4e5de',
};

export const TONE_INK: Record<Tone, string> = {
  red: '#e33225',
  blue: '#2b44ff',
  yellow: '#d29a00',
  mint: '#15996f',
  lilac: '#7a5cf0',
  coral: '#e8622b',
  green: '#1d4a40',
};

type Painter = (fill: string, accent: string) => ReactNode;

const ICONS = {
  rocket: (f, a) => (
    <>
      <path d="M12 3c2.8 1.9 4.3 5 4.3 8.4l-1.4 3.6H9.1l-1.4-3.6C7.7 8 9.2 4.9 12 3z" fill={f} />
      <circle cx="12" cy="9.6" r="1.6" fill={a} stroke="none" />
      <path d="M7.9 12.6 5.4 15l.8 2.5 2.6-1.3M16.1 12.6l2.5 2.4-.8 2.5-2.6-1.3M10.6 17.8c0 1.4.5 2.4 1.4 3 .9-.6 1.4-1.6 1.4-3" />
    </>
  ),
  bolt: (f) => <path d="M13.4 2.8 5.6 13.4h5.4l-1 7.8 7.8-10.6h-5.4z" fill={f} />,
  shield: (f, a) => (
    <>
      <path d="M12 3 19.5 5.8v5.6c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V5.8z" fill={f} />
      <path d="m8.8 12 2.3 2.3 4.2-4.6" stroke={a} />
    </>
  ),
  chat: (f, a) => (
    <>
      <path d="M4.5 5.5h15a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-8.2L7.5 19v-3.5h-3a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" fill={f} />
      <path d="M8 10.5h8M8 13h4.5" stroke={a} />
    </>
  ),
  phone: (f, a) => (
    <>
      <rect x="6.5" y="3" width="11" height="18" rx="2.4" fill={f} />
      <path d="M10 6.2h4" stroke={a} />
      <circle cx="12" cy="17.6" r=".9" fill={a} stroke="none" />
    </>
  ),
  cart: (f, a) => (
    <>
      <path d="M6.3 7h14l-1.9 7.2H8.1z" fill={f} />
      <path d="M3 3.5h2.6L8 15h10.3" />
      <circle cx="9.6" cy="19.3" r="1.4" fill={a} stroke="none" />
      <circle cx="16.9" cy="19.3" r="1.4" fill={a} stroke="none" />
    </>
  ),
  calendar: (f, a) => (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill={f} />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
      <path d="m9 15 2 2 4-4.2" stroke={a} />
    </>
  ),
  code: (f, a) => (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.2" fill={f} />
      <path d="m9.5 10-2.5 2.5 2.5 2.5M14.5 10l2.5 2.5-2.5 2.5" stroke={a} />
    </>
  ),
  ai: (f, a) => (
    <>
      <path d="M11 3.5c.5 4 2.5 6 6.5 6.5-4 .5-6 2.5-6.5 6.5-.5-4-2.5-6-6.5-6.5 4-.5 6-2.5 6.5-6.5z" fill={f} />
      <path d="M18 14.5c.2 1.7 1 2.5 2.7 2.7-1.7.2-2.5 1-2.7 2.7-.2-1.7-1-2.5-2.7-2.7 1.7-.2 2.5-1 2.7-2.7z" fill={a} stroke="none" />
    </>
  ),
  wallet: (f, a) => (
    <>
      <path d="M4 7.5A2 2 0 0 1 6 5.5h11.5v2" />
      <rect x="4" y="7.5" width="16.5" height="12" rx="2" fill={f} />
      <path d="M15 12.5h5.5v3H15a1.5 1.5 0 0 1 0-3z" fill={a} stroke="none" />
    </>
  ),
  coin: (f, a) => (
    <>
      <circle cx="12" cy="12" r="8.6" fill={f} />
      <path d="M12 7.5v9M14.4 9.8c-.5-.7-1.3-1.1-2.4-1.1-1.4 0-2.3.7-2.3 1.7 0 2.3 4.8 1.2 4.8 3.6 0 1-1 1.8-2.5 1.8-1.1 0-2-.5-2.5-1.2" stroke={a} />
    </>
  ),
  eye: (f, a) => (
    <>
      <path d="M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z" fill={f} />
      <circle cx="12" cy="12" r="3.2" fill={a} stroke="none" />
    </>
  ),
  box: (f, a) => (
    <>
      <path d="M4 9h16v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" fill={f} />
      <rect x="3" y="5.5" width="18" height="3.5" rx="1" />
      <path d="M10 13h4" stroke={a} />
    </>
  ),
  clock: (f, a) => (
    <>
      <circle cx="12" cy="12" r="8.6" fill={f} />
      <path d="M12 7.6V12l3 1.8" stroke={a} />
    </>
  ),
  key: (f, a) => (
    <>
      <circle cx="8" cy="12" r="4.5" fill={f} />
      <path d="M12.5 12h8M18 12v3M20.5 12v2" />
      <circle cx="7.2" cy="11.2" r="1" fill={a} stroke="none" />
    </>
  ),
  globe: (f, a) => (
    <>
      <circle cx="12" cy="12" r="8.6" fill={f} />
      <path d="M3.4 12h17.2M12 3.4c2.9 2.8 2.9 14.4 0 17.2M12 3.4c-2.9 2.8-2.9 14.4 0 17.2" stroke={a} />
    </>
  ),
  mail: (f, a) => (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" fill={f} />
      <path d="m3.5 7 8.5 6.5L20.5 7" stroke={a} />
    </>
  ),
  check: (f, a) => (
    <>
      <circle cx="12" cy="12" r="8.6" fill={f} />
      <path d="m8 12.3 2.8 2.8 5.4-6" stroke={a} strokeWidth="2" />
    </>
  ),
  star: (f) => <path d="m12 3.4 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.5l5.8-.8z" fill={f} />,
  lock: (f, a) => (
    <>
      <rect x="5" y="10.5" width="14" height="10.5" rx="2" fill={f} />
      <path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" />
      <circle cx="12" cy="15.7" r="1.3" fill={a} stroke="none" />
    </>
  ),
  mic: (f, a) => (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" fill={f} />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
      <path d="M12 7v3" stroke={a} />
    </>
  ),
  doc: (f, a) => (
    <>
      <path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" fill={f} />
      <path d="M14 3v5h5" />
      <path d="M8.5 12.5h7M8.5 16h5" stroke={a} />
    </>
  ),
  chart: (f, a) => (
    <>
      <path d="M4 20h16" />
      <rect x="5.5" y="12" width="3.6" height="8" rx=".8" fill={f} />
      <rect x="10.2" y="7" width="3.6" height="13" rx=".8" fill={a} stroke="none" />
      <rect x="14.9" y="9.5" width="3.6" height="10.5" rx=".8" fill={f} />
    </>
  ),
  utensils: (f, a) => (
    <>
      <path d="M7 3v5.2a2.4 2.4 0 0 0 4.8 0V3M9.4 3v18" />
      <path d="M17.2 21V3c-2.5 1.3-3.6 4.4-3.6 7.4h3.6" fill={f} />
      <path d="M9.4 11v2" stroke={a} />
    </>
  ),
  pencil: (f, a) => (
    <>
      <path d="m4.5 19.5 1-4.4L15.8 4.8a1.9 1.9 0 0 1 2.7 0l.7.7a1.9 1.9 0 0 1 0 2.7L8.9 18.5z" fill={f} />
      <path d="m14.2 6.4 3.4 3.4" stroke={a} />
    </>
  ),
  tag: (f, a) => (
    <>
      <path d="M3.5 12.3V4.5a1 1 0 0 1 1-1h7.8l8.2 8.2a1 1 0 0 1 0 1.4l-6.9 6.9a1 1 0 0 1-1.4 0z" fill={f} />
      <circle cx="8" cy="8" r="1.3" fill={a} stroke="none" />
    </>
  ),
  layers: (f, a) => (
    <>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8z" fill={f} />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" stroke={a} />
      <path d="m3.5 16 8.5 4.5 8.5-4.5" />
    </>
  ),
  flag: (f, a) => (
    <>
      <path d="M5.5 21V3.5" />
      <path d="M5.5 4.5h12.3l-2.4 3.8 2.4 3.7H5.5z" fill={f} />
      <path d="M9 8.3h4" stroke={a} />
    </>
  ),
  user: (f, a) => (
    <>
      <circle cx="12" cy="8.2" r="4" fill={f} />
      <path d="M4.5 20.5c0-4.2 3.4-6.8 7.5-6.8s7.5 2.6 7.5 6.8z" fill={f} />
      <path d="M9 19.5h6" stroke={a} />
    </>
  ),
  menu: (f, a) => (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="2.2" fill={f} />
      <path d="M8 9h8M8 12.5h8M8 16h5" stroke={a} />
    </>
  ),
} satisfies Record<string, Painter>;

export type DoodleName = keyof typeof ICONS;

export function Doodle({
  name,
  tone = 'red',
  size = 20,
  className,
}: {
  name: DoodleName;
  tone?: Tone;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="#181818"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      focusable="false"
    >
      {ICONS[name](TONE_FILL[tone], TONE_INK[tone])}
    </svg>
  );
}

/** Icon on a quiet tinted square. The standard unit for lists, stats and tabs. */
export function Tile({
  name,
  tone = 'red',
  size = 36,
  className = '',
}: {
  name: DoodleName;
  tone?: Tone;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`ic-tile tone-${tone} ${className}`} style={{ '--s': `${size}px` } as React.CSSProperties}>
      <Doodle name={name} tone={tone} size={Math.round(size * 0.58)} />
    </span>
  );
}
