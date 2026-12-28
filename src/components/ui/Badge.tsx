import type { ReactNode } from 'react';

type BadgeVariant = 'blue' | 'cyan' | 'neutral' | 'sample';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  blue: 'bg-[#D99B26]/15 text-[#FDE68A] border-[#F5C451]/35',
  cyan: 'bg-[#F5C451]/15 text-[#FEF3C7] border-[#F5D076]/35',
  neutral: 'bg-white/[0.07] text-silver-200 border-white/15',
  sample: 'bg-amber-400/12 text-amber-200 border-amber-400/35',
};

export function Badge({ children, variant = 'blue', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
