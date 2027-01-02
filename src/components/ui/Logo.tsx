interface LogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Clean brand emblem & wordmark for ATOM AI TECH.
 * Rendered as a pure inline-flex container so callers (Navbar/Footer buttons) keep valid HTML.
 */
export function Logo({ className = '', compact = false, tone = 'light' }: LogoProps) {
  const isLight = tone === 'light';

  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="atom-violet" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D4AFF" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E88C8" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="15"
            fill={isLight ? 'rgba(255,255,255,0.12)' : '#0B1033'}
            stroke={isLight ? 'rgba(255,255,255,0.3)' : 'url(#atom-violet)'}
            strokeWidth="2"
          />
          <path d="M32 14L49 48H40.5L32 30.5L23.5 48H15L32 14Z" fill="url(#atom-violet)" />
          <path d="M24 39.5H40L37.5 45H26.5L24 39.5Z" fill="#FFFFFF" />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col text-left leading-[1.06] tracking-[0.06em] font-heading">
          <span
            className={`text-[14px] font-bold ${isLight ? 'text-white' : 'text-[#0B1033]'}`}
          >
            ATOM
          </span>
          <span
            className={`text-[9.5px] font-semibold tracking-[0.2em] ${
              isLight ? 'text-[#93C5FD]' : 'text-[#6D4AFF]'
            }`}
          >
            AI TECH
          </span>
        </span>
      )}
    </span>
  );
}
