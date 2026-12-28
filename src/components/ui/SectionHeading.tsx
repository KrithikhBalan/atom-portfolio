import { motion } from 'framer-motion';
import { fadeUp, defaultViewport } from '@/lib/animations';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-4 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C451]">
          {eyebrow}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-[#F5C451] to-transparent" />
      </div>

      <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight text-white">
        {title}{' '}
        {highlight && <span className="text-gradient-blue">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-silver-300/90 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
