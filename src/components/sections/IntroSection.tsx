import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function IntroSection() {
  return (
    <section id="intro" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="space-y-6 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-3">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6310]">
              ABOUT ATOM AI TECH
            </span>
            <span className="h-px w-8 bg-gradient-to-r from-[#B5841F] to-transparent" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-ink-900 leading-[1.15]">
            A Focused Technology Partner for{' '}
            <span className="text-gradient-blue">Modern Businesses</span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-3xl">
            ATOM AI TECH turns business challenges into dependable digital products. Without
            unnecessary agency layers, we combine clean engineering discipline and practical AI
            workflows to ship software that earns user trust from day one.
          </p>

          <ul className="space-y-2.5 text-sm text-ink-700 pt-1 text-left max-w-3xl">
            {[
              'Direct collaboration with the engineers building your product',
              'Clear milestone scopes, maintainable codebases, and full documentation',
              'Security-conscious architecture built to scale smoothly as you grow',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#8C6310] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button variant="secondary" to="/about" iconRight={<ArrowRight className="h-4 w-4" />}>
              Learn About Our Company
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
