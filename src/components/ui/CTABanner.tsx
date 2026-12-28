import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { fadeUp, defaultViewport } from '@/lib/animations';

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTABanner({
  eyebrow = 'START A CONVERSATION',
  title = "Let's build something",
  highlight = 'intelligent together',
  description,
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: CTABannerProps) {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-3xl border border-[#F5C451]/35 bg-cta-gradient p-8 sm:p-12 lg:p-16 shadow-[0_20px_70px_rgba(217,155,38,0.22)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#F5C451]/18 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-24 h-72 w-72 rounded-full bg-[#D99B26]/22 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C451]">
                  {eyebrow}
                </span>
                <span className="h-px w-10 bg-white/30" />
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight">
                {title} <span className="text-gradient-blue">{highlight}</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-silver-200 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button variant="white" size="lg" to={primaryTo} iconRight={<ArrowRight className="h-4 w-4" />}>
                {primaryLabel}
              </Button>
              {secondaryLabel && secondaryTo && (
                <Button variant="secondary" size="lg" to={secondaryTo}>
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
