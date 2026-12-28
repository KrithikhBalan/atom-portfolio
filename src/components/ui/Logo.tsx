import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Official geometric brand emblem & wordmark for ATOM AI TECH.
 * Unified Deep Navy & Corporate Royal Blue corporate identity.
 */
export function Logo({ className = '', compact = false, tone = 'light' }: LogoProps) {
  const isLight = tone === 'light';

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg ${className}`}
      aria-label="ATOM AI TECH Home"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="atom-blue" x1="12" y1="6" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="14"
            fill={isLight ? 'rgba(59, 130, 246, 0.16)' : '#0F172A'}
            stroke="url(#atom-blue)"
            strokeWidth="2.2"
          />
          <path d="M32 14L49 48H40.5L32 30.5L23.5 48H15L32 14Z" fill="url(#atom-blue)" />
          <path d="M24 39.5H40L37.5 45H26.5L24 39.5Z" fill="#FFFFFF" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-[1.06] tracking-[0.08em] font-heading">
          <span className={`text-[13px] font-bold ${isLight ? 'text-white' : 'text-ink-900'}`}>
            ATOM
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] ${
              isLight ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'
            }`}
          >
            AI TECH
          </span>
        </div>
      )}
    </Link>
  );
}
