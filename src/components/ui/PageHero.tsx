import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { fadeUp } from '@/lib/animations';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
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
    <section className="relative overflow-hidden bg-[#0A0805]/68 pt-32 pb-20 sm:pt-36 sm:pb-24 border-b border-[#F5C451]/15">
      {/* Radial ambient glows matching Obsidian & Gold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[#D99B26]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-56 w-56 rounded-full bg-[#F5C451]/12 blur-[90px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" />

      {/* Subtle particle wave along bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-24 sm:h-32 opacity-40"
        preserveAspectRatio="none"
      >
        <path
          d="M0 110 C 320 40, 560 150, 920 85 C 1180 40, 1320 95, 1440 70"
          stroke="url(#page-wave-grad)"
          strokeWidth="1.5"
          strokeDasharray="3 7"
        />
        <path
          d="M0 135 C 360 80, 720 155, 1080 95 C 1260 65, 1380 115, 1440 105"
          stroke="url(#page-wave-grad)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <defs>
          <linearGradient id="page-wave-grad" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0%" stopColor="#B47B14" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D99B26" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-silver-400">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <ChevronRight className="h-3.5 w-3.5 text-silver-500" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#F5C451]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-silver-300">
              {eyebrow}
            </span>
            <span className="h-px w-12 bg-white/30" />
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            {title}{' '}
            {highlight && <span className="text-gradient-blue">{highlight}</span>}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-silver-300 leading-relaxed max-w-2xl">
            {description}
          </p>

          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
