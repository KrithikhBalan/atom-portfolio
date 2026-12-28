import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Official geometric brand emblem & wordmark for AUTUMN AI TECH.
 * tone="light" renders crisp white/gold text for dark Hero, PageHero, and Footer.
 * tone="dark" renders deep ink/bronze text for scrolled white executive Navbar.
 */
export function Logo({ className = '', compact = false, tone = 'light' }: LogoProps) {
  const isLight = tone === 'light';

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F] rounded-lg ${className}`}
      aria-label="AUTUMN AI TECH Home"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="autumn-gold" x1="12" y1="6" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F0C665" />
              <stop offset="55%" stopColor="#D9A438" />
              <stop offset="100%" stopColor="#8C6310" />
            </linearGradient>
            <linearGradient id="autumn-metal" x1="12" y1="18" x2="48" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#2E2A23'} />
              <stop offset="100%" stopColor={isLight ? '#C9C2B6' : '#11100D'} />
            </linearGradient>
          </defs>
          {/* Outer architectural prism */}
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="14"
            fill={isLight ? 'rgba(217, 164, 56, 0.14)' : '#11100D'}
            stroke="url(#autumn-gold)"
            strokeWidth="2"
          />
          {/* Geometric "A" monogram */}
          <path d="M32 14L49 48H40.5L32 30.5L23.5 48H15L32 14Z" fill="url(#autumn-gold)" />
          {/* Precision horizontal crossbar */}
          <path d="M24 39.5H40L37.5 45H26.5L24 39.5Z" fill={isLight ? '#FFFFFF' : '#F0C665'} />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-[1.06] tracking-[0.08em] font-heading">
          <span
            className={`text-[13px] font-bold ${
              isLight ? 'text-white' : 'text-ink-900'
            }`}
          >
            AUTUMN
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] ${
              isLight ? 'text-[#E6BF67]' : 'text-[#8C6310]'
            }`}
          >
            AI TECH
          </span>
        </div>
      )}
    </Link>
  );
}
