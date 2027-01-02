import type { ReactNode } from 'react';

type BadgeVariant = 'blue' | 'cyan' | 'sample' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue: 'bg-[#F3F0FF] text-[#5436E8] border-[#DDD6FE]',
  cyan: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  sample: 'bg-[#FFF4ED] text-[#C2410C] border-[#FED7AA]',
  neutral: 'bg-[#F4F6FD] text-[#4E5775] border-[#DCE2F2]',
};

export function Badge({ children, variant = 'blue', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
