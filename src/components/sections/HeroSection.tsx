import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { smoothEase } from '@/lib/animations';

const showcaseSlides = [
  {
    id: 'reception',
    label: '01 · Headquarters Reception',
    src: '/hero/reception.webp',
    alt: 'ATOM AI TECH bright daylight corporate lobby and reception desk',
    caption: 'Architecture, design & engineering aligned under one roof.',
  },
  {
    id: 'workspace',
    label: '02 · Engineering Floor',
    src: '/hero/workspace.webp',
    alt: 'ATOM AI TECH sunlit open engineering workspace with dual-monitor desks',
    caption: 'Focused software teams shipping maintainable production systems.',
  },
] as const;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseSlides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  const current = showcaseSlides[activeSlide];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-alabaster-100 via-white to-white pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-alabaster-300"
    >
      {/* Subtle architectural light grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered / Executive Editorial Header */}
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: smoothEase }}
            className="inline-flex items-center gap-2 rounded-full border border-bronze-200 bg-bronze-50 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
              ATOM AI TECH · Software Engineering &amp; AI Systems
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: smoothEase }}
            className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-ink-900 leading-[1.1]"
          >
            We Build Software That{' '}
            <span className="text-gradient-blue">Actually Runs Your Business.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
            className="mx-auto max-w-2xl text-base sm:text-lg text-ink-600 leading-relaxed"
          >
            Custom business software, AI-assisted SaaS platforms, high-performance web &amp; mobile
            applications, and clean UI/UX systems—engineered for clarity, security, and long-term scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: smoothEase }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <Button
              variant="primary"
              size="lg"
              to="/contact"
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Start a Project
            </Button>

            <Button variant="secondary" size="lg" to="/services">
              Explore Services
            </Button>
          </motion.div>

          {/* Direct Trust Anchors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-ink-600"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" />
              Senior-Led Engineering
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-[#1D4ED8]" />
              AI-Native Workflows
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" />
              Security-First Architecture
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#1D4ED8]" />
              Clean Agile Delivery
            </span>
          </motion.div>
        </div>

        {/* Crisp Daylight Corporate Architectural Showcase (Zero Lag — 173 KB Total!) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: smoothEase }}
          className="mt-12 sm:mt-14"
        >
          <div className="overflow-hidden rounded-3xl border border-alabaster-300 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-alabaster-200">
              {showcaseSlides.map((slide, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <img
                    key={slide.id}
                    src={slide.src}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                      isCurrent ? 'opacity-100 animate-ken-burns' : 'opacity-0'
                    }`}
                  />
                );
              })}

              {/* Subtle bottom gradient for clean caption legibility only */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col sm:flex-row sm:items-end justify-between gap-3 p-4 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white drop-shadow-sm">
                  {current.caption}
                </p>

                <div className="flex items-center gap-2">
                  {showcaseSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        idx === activeSlide
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'bg-[#0F172A]/55 text-white/90 hover:bg-[#0F172A]/80 border border-white/20'
                      }`}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
