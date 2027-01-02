interface LogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Official DOVA TECHNOLOGY logo matching the supplied brand PDF:
 * Geometric thin monoline "D O V Λ" (crossbar-less A), wide-tracked "TECHNOLOGY",
 * and subtle tapered center hairline rule.
 */
export function Logo({ className = '', tone = 'dark' }: LogoProps) {
  const color = tone === 'light' ? '#FFFFFF' : '#0A0A0C';
  const subColor = tone === 'light' ? '#D4D4D8' : '#18181B';

  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 212 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 sm:h-10 w-auto"
        role="img"
        aria-label="DOVA TECHNOLOGY"
      >
        <g stroke={color} strokeWidth="2.1" strokeLinecap="butt" strokeLinejoin="miter">
          {/* D */}
          <path d="M18 9H28.5C37.5 9 43 14.3 43 21C43 27.7 37.5 33 28.5 33H18V9Z" />
          {/* O */}
          <circle cx="80" cy="21" r="12" />
          {/* V */}
          <path d="M117 9L130.5 33L144 9" />
          {/* Λ (crossbar-less A) */}
          <path d="M167 33L180.5 9L194 33" />
        </g>
        <text
          x="106"
          y="46.5"
          textAnchor="middle"
          fill={subColor}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="8.2"
          fontWeight="500"
          letterSpacing="6.2"
        >
          TECHNOLOGY
        </text>
        <defs>
          <linearGradient id={`dova-rule-${tone}`} x1="56" y1="0" x2="156" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.65" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="56" y1="53.5" x2="156" y2="53.5" stroke={`url(#dova-rule-${tone})`} strokeWidth="1.1" />
      </svg>
    </span>
  );
}
