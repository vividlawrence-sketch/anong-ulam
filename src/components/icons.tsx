import type { SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

function makeIcon(children: React.ReactNode, displayName: string) {
  function IconComponent({ size = 20, strokeWidth = 1.8, className = '', ...props }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...props}
      >
        {children}
      </svg>
    );
  }
  IconComponent.displayName = displayName;
  return IconComponent;
}

/* ---------- Brand mark ---------- */

export const BowlLogo = makeIcon(
  <>
    <path d="M4 13h16a8 4.2 0 0 1-16 0z" />
    <path d="M8.5 13a3.5 2.6 0 0 1 7 0" />
    <path d="M9 6.5c0-1 1.3-1 1.3-2S9 3.5 9 2.5" />
    <path d="M13.5 6.5c0-1 1.3-1 1.3-2s-1.3-1-1.3-2" />
  </>,
  'BowlLogo',
);

/* ---------- Navigation ---------- */

export const IconHome = makeIcon(
  <>
    <path d="M3.5 11.5 12 4l8.5 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1h3v-6h5v6h3a1 1 0 0 0 1-1v-9" />
  </>,
  'IconHome',
);

export const IconBookOpen = makeIcon(
  <path d="M4 5.5c2.2-1 5.3-1 8 1 2.7-2 5.8-2 8-1v13c-2.2-1-5.3-1-8 1-2.7-2-5.8-2-8-1z" />,
  'IconBookOpen',
);

export const IconFridge = makeIcon(
  <>
    <rect x="5.5" y="2" width="13" height="20" rx="2" />
    <line x1="5.5" y1="9.5" x2="18.5" y2="9.5" />
    <line x1="8.5" y1="4.5" x2="8.5" y2="6.5" />
    <line x1="8.5" y1="12" x2="8.5" y2="14" />
  </>,
  'IconFridge',
);

export const IconInfo = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="16" x2="12" y2="11.5" />
    <circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none" />
  </>,
  'IconInfo',
);

/* ---------- Actions ---------- */

export function IconHeart({ filled = false, size = 20, className = '', ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M20.1 5.1a5.4 5.4 0 0 0-7.7 0l-.4.4-.4-.4a5.4 5.4 0 0 0-7.7 7.7l.4.4L12 21l7.7-7.8.4-.4a5.4 5.4 0 0 0 0-7.7z" />
    </svg>
  );
}

export const IconHeartCrack = makeIcon(
  <>
    <path d="M20.1 5.1a5.4 5.4 0 0 0-7.7 0l-.4.4-.4-.4a5.4 5.4 0 0 0-7.7 7.7l.4.4L12 21l7.7-7.8.4-.4a5.4 5.4 0 0 0 0-7.7z" />
    <path d="M13 6.5 10.7 11l2.6 1.5-2 4" />
  </>,
  'IconHeartCrack',
);

export const IconDice = makeIcon(
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="8.2" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="15.8" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="8.2" cy="15.8" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="15.8" cy="15.8" r="1.15" fill="currentColor" stroke="none" />
  </>,
  'IconDice',
);

const DICE_PIPS: Record<1 | 2 | 3 | 4 | 5 | 6, [number, number][]> = {
  1: [[12, 12]],
  2: [
    [7.8, 7.8],
    [16.2, 16.2],
  ],
  3: [
    [7.8, 7.8],
    [12, 12],
    [16.2, 16.2],
  ],
  4: [
    [7.8, 7.8],
    [16.2, 7.8],
    [7.8, 16.2],
    [16.2, 16.2],
  ],
  5: [
    [7.8, 7.8],
    [16.2, 7.8],
    [12, 12],
    [7.8, 16.2],
    [16.2, 16.2],
  ],
  6: [
    [7.8, 7.2],
    [16.2, 7.2],
    [7.8, 12],
    [16.2, 12],
    [7.8, 16.8],
    [16.2, 16.8],
  ],
};

export function IconDiceFace({
  value,
  size = 24,
  strokeWidth = 1.8,
  className = '',
  ...props
}: IconProps & { value: 1 | 2 | 3 | 4 | 5 | 6 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      {DICE_PIPS[value].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.3" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

export const IconSearch = makeIcon(
  <>
    <circle cx="10.5" cy="10.5" r="7" />
    <line x1="20" y1="20" x2="15.5" y2="15.5" />
  </>,
  'IconSearch',
);

export const IconSearchOff = makeIcon(
  <>
    <circle cx="10.5" cy="10.5" r="7" />
    <line x1="20" y1="20" x2="15.5" y2="15.5" />
    <line x1="7.5" y1="7.5" x2="13.5" y2="13.5" />
    <line x1="13.5" y1="7.5" x2="7.5" y2="13.5" />
  </>,
  'IconSearchOff',
);

export const IconX = makeIcon(
  <>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </>,
  'IconX',
);

export const IconPlus = makeIcon(
  <>
    <line x1="12" y1="4.5" x2="12" y2="19.5" />
    <line x1="4.5" y1="12" x2="19.5" y2="12" />
  </>,
  'IconPlus',
);

export const IconMinus = makeIcon(<line x1="4.5" y1="12" x2="19.5" y2="12" />, 'IconMinus');

export const IconArrowLeft = makeIcon(
  <>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="11.5 18.5 5 12 11.5 5.5" />
  </>,
  'IconArrowLeft',
);

export const IconCart = makeIcon(
  <>
    <circle cx="9.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
    <path d="M3 4h2.2l2.1 11a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 7.5H6.2" />
  </>,
  'IconCart',
);

export const IconChefHat = makeIcon(
  <>
    <rect x="6.5" y="17" width="11" height="4" rx="1" />
    <path d="M8 17c-1-4 .3-5.7.8-6.8A3 3 0 0 1 11.5 8a3 3 0 0 1 5.7.9A3 3 0 0 1 19.2 13c.5 1.8 1 2.7.6 4z" />
  </>,
  'IconChefHat',
);

export const IconCopy = makeIcon(
  <>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </>,
  'IconCopy',
);

export const IconCheck = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <polyline points="7.5 12.5 10.5 15.5 16.5 9" />
  </>,
  'IconCheck',
);

export const IconShare = makeIcon(
  <>
    <circle cx="18" cy="5" r="2.6" />
    <circle cx="6" cy="12" r="2.6" />
    <circle cx="18" cy="19" r="2.6" />
    <line x1="8.4" y1="10.6" x2="15.6" y2="6.4" />
    <line x1="8.4" y1="13.4" x2="15.6" y2="17.6" />
  </>,
  'IconShare',
);

export const IconClock = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </>,
  'IconClock',
);

export const IconPlate = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4" />
  </>,
  'IconPlate',
);

/* ---------- Main-ingredient badges ---------- */

export const IconDrumstick = makeIcon(
  <>
    <circle cx="8.5" cy="8.5" r="4.5" />
    <path d="M11.8 11.8 17 17" strokeWidth={3} />
    <circle cx="17.3" cy="17.3" r="2" fill="currentColor" stroke="none" />
  </>,
  'IconDrumstick',
);

export const IconPorkChop = makeIcon(
  <>
    <rect x="4" y="6" width="16" height="12" rx="6" />
    <circle cx="12" cy="12" r="2.6" />
  </>,
  'IconPorkChop',
);

export const IconSteak = makeIcon(
  <>
    <rect x="4" y="7" width="16" height="10" rx="4" />
    <line x1="8" y1="9.2" x2="11" y2="14.8" />
    <line x1="12" y1="9.2" x2="15" y2="14.8" />
    <line x1="16" y1="9.2" x2="18.5" y2="13.5" />
  </>,
  'IconSteak',
);

export const IconPatty = makeIcon(
  <>
    <circle cx="12" cy="12" r="8" />
    <line x1="12" y1="4.5" x2="12" y2="19.5" />
    <line x1="4.5" y1="12" x2="19.5" y2="12" />
  </>,
  'IconPatty',
);

export const IconFish = makeIcon(
  <>
    <path d="M2.5 12c4-4.5 9.5-6.5 14-3.7 1.8 1.1 2.7 2.3 4.5 3.7-1.8 1.4-2.7 2.6-4.5 3.7-4.5 2.8-10 .8-14-3.7z" />
    <circle cx="15.5" cy="10.3" r="0.9" fill="currentColor" stroke="none" />
    <path d="M2.5 12c-1 1-1.5 1.6-2 2M2.5 12c-1-1-1.5-1.6-2-2" />
  </>,
  'IconFish',
);

export const IconShell = makeIcon(
  <>
    <path d="M12 3a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6z" />
    <path d="M12 9a6 6 0 0 1 6 6h-3a3 3 0 0 0-3-3z" />
    <path d="M3 21c1-6 4-9 9-9" />
  </>,
  'IconShell',
);

export const IconLeaf = makeIcon(
  <>
    <path d="M5 21c-.3-9 5.5-15.5 15-16.5C19 13 13.5 19.5 5 21z" />
    <path d="M9.5 15.5c2-2.2 4.7-4 8-5.2" />
  </>,
  'IconLeaf',
);

export const IconEgg = makeIcon(
  <path d="M12 3c-4 5-7 10-7 13.2A7 7 0 0 0 12 21a7 7 0 0 0 7-4.8C19 13 16 8 12 3z" />,
  'IconEgg',
);

export const IconCube = makeIcon(
  <>
    <path d="M4 8l8-4 8 4-8 4-8-4z" />
    <path d="M4 8v8l8 4 8-4V8" />
    <line x1="12" y1="12" x2="12" y2="20" />
  </>,
  'IconCube',
);

export const IconNoodleBowl = makeIcon(
  <>
    <path d="M3 11a9 4.5 0 0 0 18 0z" />
    <line x1="3" y1="11" x2="21" y2="11" />
    <path d="M7 11c.7-2.3 1.6-3 1.6-5M12 11c.7-2.3 1.6-3 1.6-5M17 11c.5-2 1.2-2.7 1.2-4.4" />
  </>,
  'IconNoodleBowl',
);
