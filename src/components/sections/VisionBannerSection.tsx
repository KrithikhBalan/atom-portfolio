import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { scrollToSection } from '@/lib/scroll';
import { fadeUp, defaultViewport } from '@/lib/animations';

/**
 * Signature Midnight Navy rounded banner matching the reference screenshot:
 * "Your Vision. Our Expertise. Endless Possibilities." + "Let's Talk" CTA.
 */
export function VisionBannerSection() {
  return (
    <section className="relative bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <SpotlightCard className="rounded-3xl bg-cta-gradient px-7 py-8 sm:px-12 sm:py-10 shadow-glow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Subtle decorative radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-[#3B82F6]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-20 -bottom-10 h-44 w-44 rounded-full bg-[#6D4AFF]/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Crisp Target Bullseye emblem */}
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10 shadow-inner">
              <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
                <circle cx="38" cy="42" r="28" fill="#1E3A8A" />
                <circle cx="38" cy="42" r="22" fill="#E0F2FE" />
                <circle cx="38" cy="42" r="16" fill="#2563EB" />
                <circle cx="38" cy="42" r="10" fill="#FFFFFF" />
                <circle cx="38" cy="42" r="5" fill="#6D4AFF" />
                <path
                  d="M40 40L64 16"
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M58 14L66 14L66 22"
                  stroke="#93C5FD"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Your Vision. Our Expertise.
                <span className="block text-gradient-gold">Endless Possibilities.</span>
              </h2>
              <p className="mt-2 text-sm text-[#CBD5E1]">
                Let&apos;s build something extraordinary together.
              </p>
            </div>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2E6BE6] to-[#6D4AFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(46,107,230,0.35)] hover:from-[#2556C9] hover:to-[#5436E8] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD]"
            >
              <span>Let&apos;s Talk</span>
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
