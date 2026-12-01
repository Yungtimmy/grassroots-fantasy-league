/** Iridescent ribbon behind the comet. Pure SVG, no image asset. */
export function HoloSwirl({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 200"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="gfl-holo" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="28%" stopColor="#2dd4bf" />
          <stop offset="58%" stopColor="#c6f432" />
          <stop offset="78%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="gfl-holo-2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c6f432" />
          <stop offset="45%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <filter id="gfl-holo-blur" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path
        d="M-20 150 C 60 20, 140 190, 230 70 S 360 10, 500 90"
        fill="none"
        stroke="url(#gfl-holo)"
        strokeWidth="34"
        strokeLinecap="round"
        filter="url(#gfl-holo-blur)"
        opacity="0.95"
      />
      <path
        d="M-30 80 C 80 170, 170 10, 280 110 S 400 180, 520 40"
        fill="none"
        stroke="url(#gfl-holo-2)"
        strokeWidth="16"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M20 40 C 120 120, 220 20, 340 100 S 430 30, 500 70"
        fill="none"
        stroke="url(#gfl-holo)"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
