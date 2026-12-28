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
  highlight = 'remarkable together',
  description,
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: CTABannerProps) {
  return (
    <section className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-3xl bg-cta-gradient border border-obsidian-700 p-8 sm:p-12 lg:p-16 shadow-glow-lg"
        >
          {/* Subtle top gold rule */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#D9A438] to-transparent"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6BF67]">
                  {eyebrow}
                </span>
                <span className="h-px w-8 bg-white/25" />
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-white leading-tight">
                {title} <span className="text-gradient-gold">{highlight}</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#D6D0C4] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button variant="gold" size="lg" to={primaryTo} iconRight={<ArrowRight className="h-4 w-4" />}>
                {primaryLabel}
              </Button>
              {secondaryLabel && secondaryTo && (
                <Button variant="heroOutline" size="lg" to={secondaryTo}>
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
