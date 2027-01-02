import { motion } from 'framer-motion';
import { fadeUp, defaultViewport } from '@/lib/animations';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-3.5 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          className={`text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] ${
            isDark ? 'text-[#E4E4E7]' : 'text-[#0A0A0C]'
          }`}
        >
          {eyebrow}
        </span>
        <span
          className={`h-px w-8 ${
            isDark
              ? 'bg-gradient-to-r from-[#FFFFFF] to-transparent'
              : 'bg-gradient-to-r from-[#0A0A0C] to-transparent'
          }`}
        />
      </div>

      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold leading-[1.16] ${
          isDark ? 'text-white' : 'text-[#0A0A0C]'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={isDark ? 'text-gradient-gold' : 'text-gradient-blue'}>
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#D4D4D8]' : 'text-[#52525B]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
