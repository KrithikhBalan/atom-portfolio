import type { ReactNode } from 'react';

type BadgeVariant = 'blue' | 'cyan' | 'sample' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue: 'bg-bronze-50 text-[#1E40AF] border-bronze-200',
  cyan: 'bg-alabaster-200 text-ink-700 border-alabaster-300',
  sample: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  neutral: 'bg-alabaster-100 text-ink-600 border-alabaster-300',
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
