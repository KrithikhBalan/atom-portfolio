import { motion } from 'framer-motion';
import { ArrowRight, Compass, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { slideLeft, slideRight, defaultViewport } from '@/lib/animations';

export function IntroSection() {
  return (
    <section id="intro" className="relative py-28 sm:py-36 bg-transparent overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Startup Manifesto */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 space-y-6 rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 p-8 sm:p-10 shadow-glass"
          >
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C451]">
                01 · TECHNOLOGY STARTUP
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-[#F5C451] to-transparent" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.12]">
              A Focused Startup Crafting{' '}
              <span className="text-gradient-blue">Intelligent Software</span>
            </h2>

            <p className="text-sm sm:text-base text-silver-200 leading-relaxed">
              Smart Intelligent Solution turns ambitious business ideas into dependable digital
              products. Without bloated agency layers, we unite UI/UX craft, modern full-stack
              engineering, and practical automation to ship software that works effortlessly.
            </p>

            <div className="pt-2">
              <Button variant="secondary" to="/about" iconRight={<ArrowRight className="h-4 w-4" />}>
                Our Story &amp; Process
              </Button>
            </div>
          </motion.div>

          {/* Right: Sleek Mission & Vision Architectural Strips (leaves backdrop visible around them) */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 space-y-5"
          >
            <div className="rounded-3xl border border-[#F5C451]/22 border-l-4 border-l-[#F5C451] bg-[#0A0805]/74 p-7 shadow-glass transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#FDE68A]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                    PURPOSE
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-white">Our Mission</h3>
                  <p className="mt-2 text-sm text-silver-200 leading-relaxed">
                    Deliver clean, scalable software, web, and mobile solutions that solve real
                    operational problems with clarity and craft.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#F5C451]/22 border-l-4 border-l-[#FDE68A] bg-[#0A0805]/74 p-7 shadow-glass transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5C451]/20 border border-[#FDE68A]/40 text-[#FDE68A]">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE68A]">
                    HORIZON
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-white">Our Vision</h3>
                  <p className="mt-2 text-sm text-silver-200 leading-relaxed">
                    Become a trusted engineering and creative technology partner for forward-looking
                    businesses stepping into a connected digital future.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
