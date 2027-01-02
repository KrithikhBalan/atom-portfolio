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
    'bg-[#0B1033] text-white hover:bg-[#5436E8] border border-[#0B1033] hover:border-[#5436E8] shadow-card',
  gold:
    'bg-[#6D4AFF] text-white font-semibold hover:bg-[#5436E8] border border-[#6D4AFF] shadow-glow-sm',
  white:
    'bg-white text-[#0B1033] hover:bg-[#F4F6FD] shadow-card font-semibold border border-white',
  secondary:
    'bg-white text-[#0B1033] border border-[#DCE2F2] hover:border-[#6D4AFF] hover:text-[#5436E8] hover:bg-[#F3F0FF]/50',
  heroOutline:
    'bg-white text-[#0B1033] border border-[#DCE2F2] hover:border-[#6D4AFF] hover:text-[#5436E8] shadow-sm',
  ghost:
    'bg-transparent text-[#4E5775] hover:text-[#0B1033] hover:bg-[#F4F6FD]',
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
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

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
