import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { smoothEase } from '@/lib/animations';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian-900 pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-obsidian-800">
      {/* Subtle architectural dark grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9A438]/50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#B5AEA2]">
            <li>
              <Link to="/" className="hover:text-[#F0C665] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#7A746A]" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#F0C665] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: smoothEase }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E6BF67]">
              {eyebrow}
            </span>
            <span className="h-px w-8 bg-gradient-to-r from-[#E6BF67] to-transparent" />
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold leading-[1.15] text-white">
            {title}{' '}
            {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-[#D6D0C4] leading-relaxed">
            {description}
          </p>

          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
