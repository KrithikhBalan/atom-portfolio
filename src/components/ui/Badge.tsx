import type { ReactNode } from 'react';

type BadgeVariant = 'blue' | 'cyan' | 'sample' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue: 'bg-[#F4F4F5] text-[#0A0A0C] border-[#E4E4E7]',
  cyan: 'bg-[#F4F4F5] text-[#27272A] border-[#E4E4E7]',
  sample: 'bg-[#F4F4F5] text-[#18181B] border-[#E4E4E7]',
  neutral: 'bg-[#F4F4F5] text-[#52525B] border-[#E4E4E7]',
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
