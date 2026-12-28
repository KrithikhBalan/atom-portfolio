import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  onClick?: () => void;
}

/**
 * Executive corporate surface card (clean white with subtle stone border & crisp hover elevation).
 * Keeps legacy `GlassCard` export name so every page seamlessly inherits the corporate aesthetic.
 */
export function GlassCard({
  children,
  className = '',
  hoverGlow = true,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverGlow ? { y: -3 } : undefined}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`relative rounded-2xl card-corporate p-6 ${
        hoverGlow ? 'card-corporate-hover' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
