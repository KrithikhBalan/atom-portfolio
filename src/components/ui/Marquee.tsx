import type { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  slow?: boolean;
  className?: string;
}

/**
 * Infinite horizontal marquee that pauses smoothly on hover and fades edges transparently.
 */
export function Marquee({ children, slow = false, className = '' }: MarqueeProps) {
  return (
    <div
      className={`marquee-wrapper relative w-full overflow-hidden ${className}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div className={`flex w-max ${slow ? 'animate-marquee-slow' : 'animate-marquee'}`}>
        <div className="flex shrink-0 items-center gap-5 pr-5">{children}</div>
        <div className="flex shrink-0 items-center gap-5 pr-5" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
