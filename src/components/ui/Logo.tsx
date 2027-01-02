interface LogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Official DOVA TECHNOLOGY minimalist wordmark:
 * Crisp geometric "D O V Λ" (crossbar-less A), wide-tracked "TECHNOLOGY", and tapered rule.
 */
export function Logo({ className = '', tone = 'dark' }: LogoProps) {
  const color = tone === 'light' ? '#FFFFFF' : '#0B1033';
  const subColor = tone === 'light' ? '#CBD5E1' : '#334155';

  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 180 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 sm:h-10 w-auto"
        role="img"
        aria-label="DOVA TECHNOLOGY"
      >
        <g stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* D */}
          <path d="M24 8H32C40 8 44 13.2 44 19.5C44 25.8 40 31 32 31H24V8Z" />
          {/* O */}
          <circle cx="71" cy="19.5" r="11.5" />
          {/* V */}
          <path d="M97 8L108.5 31L120 8" />
          {/* Λ (crossbar-less A) */}
          <path d="M134 31L145.5 8L157 31" />
        </g>
        <text
          x="90"
          y="44"
          textAnchor="middle"
          fill={subColor}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="8.8"
          fontWeight="500"
          letterSpacing="5.2"
        >
          TECHNOLOGY
        </text>
        <linearGradient id="dova-rule" x1="58" y1="0" x2="122" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="50%" stopColor={color} stopOpacity="0.85" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <line x1="58" y1="51.5" x2="122" y2="51.5" stroke="url(#dova-rule)" strokeWidth="1.2" />
      </svg>
    </span>
  );
}
