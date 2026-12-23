import { useState } from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Reusable brand Logo component for Smart Intelligent Solution.
 * Renders the geometric 3D hexagonal ribbon "S" mark in brushed silver & champagne gold.
 * Automatically uses `/public/logo.png` if present, otherwise renders crisp vector SVG.
 */
export function Logo({ className = '', compact = false }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded-lg ${className}`}
      aria-label="Smart Intelligent Solution Home"
    >
      {!imgError ? (
        <img
          src="/logo.png"
          alt="Smart Intelligent Solution Logo"
          className="h-10 w-auto object-contain"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 drop-shadow-[0_0_12px_rgba(245,196,81,0.4)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sis-gold-top" x1="10" y1="6" x2="54" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="55%" stopColor="#F5C451" />
                <stop offset="100%" stopColor="#B47B14" />
              </linearGradient>
              <linearGradient id="sis-silver-bot" x1="12" y1="30" x2="54" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#E5DDD0" />
                <stop offset="100%" stopColor="#8C7E6A" />
              </linearGradient>
              <linearGradient id="sis-ribbon-mid" x1="18" y1="22" x2="46" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D99B26" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            <path
              d="M32 6L52 17.5V26L32 14.5L19 22L32 29.5L19 37L11 32.5V17.5L32 6Z"
              fill="url(#sis-gold-top)"
            />
            <path
              d="M32 6L52 17.5L46 21L32 13L17 21.5L11 17.5L32 6Z"
              fill="#FFFFFF"
              fillOpacity="0.25"
            />
            <path
              d="M32 58L11 46V37.5L32 49L45 41.5L32 34L45 26.5L52 30.5V46L32 58Z"
              fill="url(#sis-silver-bot)"
            />
            <path
              d="M19 22L45 37V45L19 30V22Z"
              fill="url(#sis-ribbon-mid)"
            />
          </svg>
        </div>
      )}

      {!compact && (
        <div className="flex flex-col leading-[1.06] tracking-[0.07em] font-heading">
          <span className="text-[11px] sm:text-xs font-bold text-[#FFFDF7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            SMART
          </span>
          <span className="text-[11px] sm:text-xs font-bold text-[#FFFDF7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            INTELLIGENT
          </span>
          <span className="text-[11px] sm:text-xs font-bold text-[#FCD34D] drop-shadow-[0_0_10px_rgba(245,196,81,0.5)]">
            SOLUTION
          </span>
        </div>
      )}
    </Link>
  );
}
