import type { ReactNode } from 'react';

type BadgeVariant = 'blue' | 'cyan' | 'sample' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue: 'bg-[#FFF4ED] text-[#C2410C] border-[#FDBA74]',
  cyan: 'bg-[#ECE5D5] text-[#111110] border-[#DDD3C0]',
  sample: 'bg-[#FFF4ED] text-[#C2410C] border-[#FDBA74]',
  neutral: 'bg-[#F6F1E7] text-[#4B463F] border-[#DDD3C0]',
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
