import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  hoverGlow = true,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverGlow ? { y: -5 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative rounded-2xl bg-[#0A0805]/76 border border-[#F5C451]/20 p-6 shadow-glass transition-all duration-300 ${
        hoverGlow
          ? 'hover:border-[#F5C451]/60 hover:bg-[#120E09]/68 hover:shadow-[0_14px_42px_rgba(217,155,38,0.24)]'
          : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
