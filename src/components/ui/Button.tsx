import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type ButtonVariant = 'primary' | 'gold' | 'white' | 'secondary' | 'heroOutline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-obsidian-900 text-white hover:bg-[#1D4ED8] border border-obsidian-900 hover:border-[#1D4ED8] shadow-card',
  gold:
    'bg-[#2563EB] text-white font-semibold hover:bg-[#1D4ED8] border border-[#60A5FA]/30 shadow-[0_6px_22px_rgba(37,99,235,0.35)]',
  white:
    'bg-white text-obsidian-950 hover:bg-alabaster-100 shadow-card font-semibold border border-white',
  secondary:
    'bg-white text-ink-900 border border-alabaster-300 hover:border-[#2563EB] hover:text-[#1D4ED8] hover:bg-bronze-50/60',
  heroOutline:
    'bg-white/10 text-white border border-white/30 hover:border-[#93C5FD] hover:bg-white/15',
  ghost:
    'bg-transparent text-ink-700 hover:text-ink-950 hover:bg-alabaster-100',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-[15px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    href,
    iconRight,
    iconLeft,
    children,
    className = '',
    ...rest
  },
  ref
) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {iconRight}
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }} className="inline-block">
        <Link to={to} className={`group ${baseClasses}`}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }} className="inline-block">
        <a href={href} target="_blank" rel="noopener noreferrer" className={`group ${baseClasses}`}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={`group ${baseClasses}`}
      {...(rest as Record<string, unknown>)}
    >
      {content}
    </motion.button>
  );
});
